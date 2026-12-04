"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Github, RotateCcw } from "lucide-react";
import { siteConfig } from "@/config/site";
import styles from "./github-contribution-tapestry.module.css";

type Day = { date: string; weekday: number; contributionCount: number };
type Calendar = { year: number; totalContributions: number; activeDays: number; longestStreak: number; source: "live"; weeks: { contributionDays: Day[] }[] };
const formatDate = (date: string) => new Date(`${date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" });

export function GitHubContributionTapestry() {
  const section = useRef<HTMLElement>(null);
  const visible = useInView(section, { margin: "120px 0px" });
  const reduced = useReducedMotion();
  const [year, setYear] = useState(new Date().getFullYear());
  const [calendar, setCalendar] = useState<Calendar | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [retry, setRetry] = useState(0);
  const [pageVisible, setPageVisible] = useState(true);
  const [selected, setSelected] = useState<string | null>(null);
  const [focusDay, setFocusDay] = useState<string | null>(null);
  const manualUntil = useRef(0);
  const cycle = useRef(0);
  const buttons = useRef(new Map<string, HTMLButtonElement>());
  const currentYear = new Date().getFullYear();

  useEffect(() => {
    const visibility = () => setPageVisible(!document.hidden);
    visibility();
    document.addEventListener("visibilitychange", visibility);
    return () => { document.removeEventListener("visibilitychange", visibility); };
  }, []);

  useEffect(() => {
    const controller = new AbortController();
    let mounted = true;
    const timeout = window.setTimeout(() => controller.abort(), 15000);
    setLoading(true); setError(false);
    fetch(`/api/github/contributions?username=${siteConfig.username}&year=${year}`, { signal: controller.signal })
      .then(async response => { if (!response.ok) throw new Error("Unavailable"); return response.json(); })
      .then((data: Calendar) => {
        if (data.source !== "live" || !Array.isArray(data.weeks)) throw new Error("Invalid calendar");
        setCalendar(data);
        const days = data.weeks.flatMap(week => week.contributionDays);
        const initial = [...days].reverse().find(day => day.contributionCount > 0) || days[0];
        setSelected(initial?.date || null); setFocusDay(initial?.date || null); cycle.current = 0;
      })
      .catch(() => { if (mounted) { setCalendar(null); setError(true); } })
      .finally(() => { window.clearTimeout(timeout); if (mounted) setLoading(false); });
    return () => { mounted = false; window.clearTimeout(timeout); controller.abort(); };
  }, [year, retry]);

  const days = useMemo(() => calendar?.year === year ? calendar.weeks.flatMap(week => week.contributionDays) : [], [calendar, year]);
  const activeDays = useMemo(() => days.filter(day => day.contributionCount > 0), [days]);
  const running = !reduced && visible && pageVisible;
  useEffect(() => {
    if (!running || activeDays.length < 2) return;
    const timer = window.setInterval(() => {
      if (Date.now() < manualUntil.current) return;
      // Walk backward through real active days; never change contribution counts.
      const index = (activeDays.length - 1 - (++cycle.current % activeDays.length));
      setSelected(activeDays[index].date);
    }, 4300);
    return () => window.clearInterval(timer);
  }, [running, activeDays]);

  const columns = calendar?.weeks.length || 53;
  const bands = useMemo(() => {
    if (!calendar || calendar.year !== year) return [];
    return Array.from({ length: Math.ceil(calendar.weeks.length / columns) }, (_, index) => calendar.weeks.slice(index * columns, (index + 1) * columns));
  }, [calendar, year, columns]);
  const chosen = days.find(day => day.date === selected);
  const selectedWeek = calendar?.weeks.findIndex(week => week.contributionDays.some(day => day.date === selected)) ?? -1;
  function inspect(day: Day) { manualUntil.current = Date.now() + 9000; setSelected(day.date); }
  function move(date: string, key: string) {
    const index = days.findIndex(day => day.date === date);
    const step = key === "ArrowRight" ? 7 : key === "ArrowLeft" ? -7 : key === "ArrowDown" ? 1 : key === "ArrowUp" ? -1 : 0;
    if (!step) return;
    const next = days[Math.max(0, Math.min(days.length - 1, index + step))];
    if (next) { setFocusDay(next.date); inspect(next); buttons.current.get(next.date)?.focus(); }
  }

  return <section ref={section} id="github-tapestry" className={`site-gutter py-16 sm:py-24 ${styles.section}`} aria-labelledby="github-tapestry-heading">
    <motion.div className={`mx-auto max-w-[1400px] ${styles.surface}`} data-motion={running ? "on" : "off"} initial={reduced ? false : { opacity: 0, y: 28 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.12 }} transition={{ duration: 0.8, ease: [0.22, 1, 0.36, 1] }}>
      <div className={styles.eyebrow}><span><span className={styles.signal} />The practice / sg.</span><a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer"><Github size={14} /> GitHub <ArrowUpRight size={14} /></a></div>
      <div className={styles.header}>
        <div><h2 id="github-tapestry-heading">Small commits.<br /><em>Lasting momentum.</em></h2><p>A year of showing up. Every contribution leaves a little ripple.</p></div>
        <label className={styles.year}>Activity in<select value={year} onChange={event => { setYear(Number(event.target.value)); setCalendar(null); setSelected(null); manualUntil.current = 0; }} aria-label="Contribution year">{[currentYear, currentYear - 1, currentYear - 2].map(value => <option key={value}>{value}</option>)}</select></label>
      </div>

      {loading ? <div className={styles.skeleton} role="status"><div className={styles.skeletonTiles} aria-hidden="true">{Array.from({ length: 126 }, (_, i) => <i key={i} />)}</div><p>Gathering the little details from GitHub…</p></div>
      : error ? <div className={styles.unavailable} role="status"><p>GitHub activity is taking a little longer to arrive.</p><button type="button" onClick={() => setRetry(value => value + 1)}>Try again <RotateCcw size={14} /></button><a href={siteConfig.links.github} target="_blank" rel="noopener noreferrer">See activity on GitHub <ArrowUpRight size={14} /></a></div>
      : <>
        <div className={styles.calendar} aria-label={`${year} contribution calendar. Swipe horizontally or use arrow keys to explore days.`}>
          {bands.map((weeks, band) => {
            const labels: { name: string; column: number }[] = [];
            weeks.forEach((week, column) => {
              const day = week.contributionDays.find(day => day.date.endsWith("-01")) || week.contributionDays[0];
              const previous = weeks[column - 1]?.contributionDays.find(day => day.date.endsWith("-01")) || weeks[column - 1]?.contributionDays[0];
              if (day && (!previous || day.date.slice(5, 7) !== previous.date.slice(5, 7))) labels.push({ name: new Date(`${day.date}T12:00:00Z`).toLocaleDateString("en-US", { month: "short", timeZone: "UTC" }), column });
            });
            return <div className={styles.band} key={band}>
              <div className={styles.months} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }} aria-hidden="true">{labels.map(label => <span key={`${label.name}-${label.column}`} style={{ gridColumn: `${label.column + 1}`, gridRow: 1 }}>{label.name}</span>)}</div>
              <div className={styles.grid} style={{ gridTemplateColumns: `repeat(${columns}, minmax(0, 1fr))` }}>
                {weeks.map((week, column) => <div className={styles.week} key={week.contributionDays[0]?.date || column}>{Array.from({ length: 7 }, (_, weekday) => {
                  const day = week.contributionDays.find(day => day.weekday === weekday);
                  if (!day) return <span className={styles.blank} key={weekday} />;
                  const level = day.contributionCount === 0 ? 0 : day.contributionCount < 3 ? 1 : day.contributionCount < 6 ? 2 : day.contributionCount < 10 ? 3 : 4;
                  const selectedBand = Math.floor(selectedWeek / columns);
                  const distance = chosen && band === selectedBand ? Math.hypot(column - selectedWeek % columns, weekday - chosen.weekday) : Infinity;
                  const echo = distance < 8 && running;
                  return <div className={styles.tileWrap} key={day.date} style={{ animationDelay: `${column * .016 + weekday * .025}s` }}>
                    <button ref={element => { if (element) buttons.current.set(day.date, element); else buttons.current.delete(day.date); }} type="button" className={styles.tile} data-level={level} data-selected={day.date === selected} tabIndex={day.date === focusDay ? 0 : -1} aria-label={`${formatDate(day.date)}: ${day.contributionCount} contributions`} aria-pressed={day.date === selected} onFocus={() => { setFocusDay(day.date); inspect(day); }} onPointerEnter={() => inspect(day)} onClick={() => inspect(day)} onKeyDown={event => { if (event.key.startsWith("Arrow")) { event.preventDefault(); move(day.date, event.key); } }} />
                    {echo && <span key={`${selected}-${day.date}`} className={styles.echo} style={{ animationDelay: `${distance * .08}s` }} aria-hidden="true" />}
                    {day.date === selected && running && <span key={selected} className={styles.bloom} aria-hidden="true" />}
                  </div>;
                })}</div>)}
              </div>
            </div>;
          })}
        </div>
        <div className={styles.detail}><p key={selected}>{chosen ? <><strong>{chosen.contributionCount.toLocaleString()} contribution{chosen.contributionCount === 1 ? "" : "s"}</strong><span> / {formatDate(chosen.date)}</span></> : "A quiet year. A fresh start."}</p><div className={styles.legend} aria-label="Color intensity: fewer to more contributions"><span>Less</span>{[0, 1, 2, 3, 4].map(level => <i key={level} data-level={level} />)}<span>More</span></div></div>
      </>}
      <div className={styles.footer}><p>{calendar?.year === year && !loading && !error ? <><strong>{calendar.totalContributions.toLocaleString()}</strong> contributions <span>·</span> <strong>{calendar.activeDays}</strong> active days</> : "Built one thoughtful detail at a time."}</p></div>
    </motion.div>
  </section>;
}
