"use client";

import Image from "next/image";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useEffect, useRef, useState } from "react";

type Phase = "idle" | "covering" | "covered" | "revealing";

function destinationName(path: string) {
  const section = path.split("/").filter(Boolean);
  if (section.length > 1) return section[0] === "projects" ? "The project" : "The story";
  return ({ skills: "The stack", projects: "Selected work", experience: "Experience", cert: "Credentials", contact: "Let’s talk", leetcode: "Problem solving" } as Record<string, string>)[section[0]] || "Shiven Goomer";
}

export function PageTransition() {
  const pathname = usePathname();
  const router = useRouter();
  const [phase, setPhase] = useState<Phase>("idle");
  const [title, setTitle] = useState("");
  const busy = useRef(false);
  const pending = useRef<string | null>(null);
  const previous = useRef(pathname);
  const timers = useRef<number[]>([]);

  const clearTimers = useCallback(() => {
    timers.current.forEach(window.clearTimeout);
    timers.current = [];
  }, []);

  const reset = useCallback(() => {
    clearTimers();
    pending.current = null;
    busy.current = false;
    setPhase("idle");
  }, [clearTimers]);

  useEffect(() => {
    const intercept = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      const anchor = event.target instanceof Element ? event.target.closest<HTMLAnchorElement>("a[href]") : null;
      if (!anchor || anchor.hasAttribute("download") || (anchor.target && anchor.target !== "_self") || anchor.dataset.noTransition !== undefined) return;
      const url = new URL(anchor.href, window.location.href);
      if (url.origin !== window.location.origin || url.pathname === window.location.pathname || url.pathname.startsWith("/api/") || url.pathname === "/resume") return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
      event.preventDefault();
      if (busy.current) return;
      busy.current = true;
      pending.current = url.pathname;
      setTitle(destinationName(url.pathname));
      setPhase("covering");
      window.dispatchEvent(new CustomEvent("portfolio:navigate", { detail: { href: url.pathname } }));
      const href = `${url.pathname}${url.search}${url.hash}`;
      router.prefetch(href);
      timers.current.push(window.setTimeout(() => {
        setPhase("covered");
        try { router.push(href); } catch { reset(); }
      }, 320));
      // If loading is interrupted, always return control to the current page.
      timers.current.push(window.setTimeout(reset, 12000));
    };
    document.addEventListener("click", intercept, true);
    return () => {
      document.removeEventListener("click", intercept, true);
      clearTimers();
    };
  }, [router, reset, clearTimers]);

  useEffect(() => {
    if (previous.current === pathname) return;
    previous.current = pathname;
    if (!pending.current) return;
    clearTimers();
    setPhase("revealing");
    timers.current.push(window.setTimeout(reset, 460));
  }, [pathname, clearTimers, reset]);

  return <>
    <span className="sr-only" role="status" aria-live="polite">{phase === "idle" ? "" : `Opening ${title}`}</span>
    {phase !== "idle" && <div className="page-route-loader" data-phase={phase} aria-hidden="true">
      <div className="route-loader-grid" />
      <div className="route-loader-content">
        <div className="route-loader-emblem">
          <span className="route-loader-halo" />
          <svg className="route-loader-orbit" viewBox="0 0 160 160" fill="none">
            <circle cx="80" cy="80" r="74" stroke="currentColor" strokeOpacity="0.15" />
            <circle cx="80" cy="80" r="74" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeDasharray="120 345" />
            <circle cx="80" cy="6" r="4" fill="currentColor" />
          </svg>
          <div className="route-loader-portrait"><Image src="/shiven-avatar.webp" alt="" width={160} height={160} sizes="96px" priority /></div>
          <span className="route-loader-signature">sg.</span>
        </div>
        <span className="route-loader-kicker">A little craft. A new perspective.</span>
        <span className="route-loader-title">{title}</span>
        <span className="route-loader-track"><span /></span>
        <span className="route-loader-note">{phase === "revealing" ? "Ready to explore" : "Bringing it into view"}</span>
      </div>
      <span className="route-loader-footer">Shiven Goomer / Built with intent</span>
    </div>}
  </>;
}
