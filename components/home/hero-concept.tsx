"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";

export function HeroConcept() {
  const reduceMotion = useReducedMotion();
  return (
    <section className="hero-concept site-gutter relative isolate overflow-hidden">
      <div className="pointer-events-none absolute inset-0 -z-10" aria-hidden="true">
        <video autoPlay muted loop playsInline poster="/bg-portfolio-poster.webp" className="hero-video h-full w-full object-cover object-[60%_center]"><source src="/bg-portfolio.mp4" type="video/mp4" /><source src="/bg-portfolio.webm" type="video/webm" /></video>
        <div className="hero-theme-wash absolute inset-0" />
        <div className="hero-bottom-wash absolute inset-x-0 bottom-0 h-48" />
      </div>

      <div className="hero-content mx-auto w-full max-w-[1440px]">
        <motion.div initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="hero-eyebrow flex flex-wrap items-center justify-between gap-3 font-mono text-xs uppercase tracking-[0.13em] text-[var(--hero-muted)] sm:text-sm">
          <p>Software engineer <span className="mx-2 text-[#f25c2a]">/</span> Product-minded builder</p>
          <span className="hidden sm:block">Full stack · Applied AI · Systems</span>
        </motion.div>

        <div className="hero-layout grid items-center lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}>
            <h1 className="hero-concept-name font-oswald font-semibold uppercase"><span className="block">Shiven</span><span className="block text-[var(--hero-ink)]">Goomer<span className="text-[#f25c2a]">.</span></span></h1>
            <div className="mt-7 flex items-center gap-4"><span className="h-px w-10 bg-[#f25c2a]" /><p className="font-mono text-xs uppercase tracking-[0.15em] text-[var(--hero-muted)] sm:text-sm">Complex ideas. Working products.</p></div>
          </motion.div>

          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="hero-summary min-w-0 max-w-md">
            <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[var(--hero-label)]">Built from zero. Ready for what&apos;s next.</p>
            <h2 className="hero-pitch font-oswald font-medium leading-[1.06] tracking-[-0.025em]">I build the product.<br />And the system<br className="hidden lg:block" /> behind it.</h2>
            <p className="hero-description max-w-[36ch] text-base leading-relaxed text-[var(--hero-muted)]">From AI retrieval to financial platforms, I turn difficult problems into software people can actually use.</p>
            <div className="hero-actions flex flex-wrap gap-3">
              <Link href="/#projects" className="hero-concept-button inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#f25c2a] px-7 text-sm font-semibold text-white">Explore my work</Link>
              <Link href="/resume" className="hero-concept-button inline-flex min-h-[50px] items-center justify-center rounded-full border border-[var(--hero-edge)] bg-[var(--hero-button)] px-6 text-sm font-semibold text-[var(--hero-ink)] backdrop-blur-sm">View resume</Link>
            </div>
            <Link href="/contact" className="mt-5 inline-block py-2 text-sm text-[var(--hero-muted)] underline decoration-[#f25c2a]/60 underline-offset-4 hover:text-[var(--hero-ink)]">Have something worth building?</Link>
          </motion.div>
        </div>

        <motion.div initial={reduceMotion ? false : { opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 0.7, delay: 0.4 }} className="hero-proof border-t border-[var(--hero-edge)]">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.14em] text-[var(--hero-muted)]">Previously shipped with</p>
          <div className="flex flex-wrap gap-x-7 gap-y-3 text-sm text-[var(--hero-ink)] sm:gap-x-12 sm:text-base"><span>PanScience Innovations</span><span>House of Couton</span><span>GNCIPL</span><span>Geek Room</span></div>
        </motion.div>
      </div>
    </section>
  );
}
