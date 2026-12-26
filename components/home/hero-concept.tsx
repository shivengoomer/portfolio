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
      </div>

      <div className="hero-content mx-auto w-full max-w-[1400px]">
        <motion.p initial={reduceMotion ? false : { opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.7 }} className="hero-eyebrow font-mono text-xs uppercase tracking-[0.13em] text-[var(--hero-muted)] sm:text-sm">
          Software engineer <span className="mx-2 text-[#f25c2a]">/</span> Product-minded builder
        </motion.p>

        <div className="hero-layout grid items-center lg:grid-cols-[1.15fr_0.85fr]">
          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 32 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.05, ease: [0.22, 1, 0.36, 1] }}>
            <h1 className="hero-concept-name font-oswald font-semibold uppercase"><span className="block">Shiven</span><span className="block text-[var(--hero-ink)]">Goomer<span className="text-[#f25c2a]">.</span></span></h1>
          </motion.div>

          <motion.div initial={reduceMotion ? false : { opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.75, delay: 0.2, ease: [0.22, 1, 0.36, 1] }} className="min-w-0 max-w-md">
            <h2 className="hero-pitch font-oswald font-medium leading-[1.06] tracking-[-0.025em]">I build the product.<br />And the system<br className="hidden lg:block" /> behind it.</h2>
            <p className="hero-description max-w-[36ch] text-base leading-relaxed text-[var(--hero-muted)]">From AI retrieval to financial platforms, I turn difficult problems into software people can actually use.</p>
            <div className="hero-actions flex flex-wrap gap-3">
              <Link href="/#projects" className="hero-concept-button inline-flex min-h-[50px] items-center justify-center rounded-full bg-[#f25c2a] px-7 text-sm font-semibold text-white">Explore my work</Link>
              <Link href="/resume" className="hero-concept-button inline-flex min-h-[50px] items-center justify-center rounded-full border border-[var(--hero-edge)] bg-[var(--hero-button)] px-6 text-sm font-semibold text-[var(--hero-ink)] backdrop-blur-sm">View resume</Link>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
