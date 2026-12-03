"use client";

import React, { useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { skills } from "@/config/skills";
import { ClaySkillIcon } from "@/components/skills/clay-skill-icon";

export function HomeSkillsMarquee() {
  const [isPaused, setIsPaused] = useState(false);

  // Grouped for seamless continuous stream
  const doubledSkills = [...skills, ...skills];

  return (
    <section
      className="relative py-12 sm:py-16 overflow-hidden select-none"
      aria-label="Skills & Technologies Marquee"
    >
      <div className="mx-auto w-full site-gutter mb-8 sm:mb-10">
        <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4 border-b border-border/80 pb-5">
          <div className="space-y-1.5">
            <h2 className="font-heading text-2xl sm:text-3xl font-bold tracking-tight text-text">
              Tech I Work With
            </h2>
            <p className="text-xs sm:text-sm text-text-muted max-w-xl">
              Languages, distributed systems, modern web frameworks, and AI inference engines.
            </p>
          </div>

          <Link
            href="/skills"
            className="group inline-flex items-center gap-1.5 font-mono text-xs font-semibold text-accent hover:underline w-fit"
          >
            <span>View Full Matrix</span>
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
      </div>

      {/* Marquee Track with Feathered Fades */}
      <div
        className="relative w-full overflow-hidden"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        onTouchCancel={() => setIsPaused(false)}
      >
        {/* Soft edge gradient masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 z-20 w-20 sm:w-32 md:w-48 bg-gradient-to-r from-background via-background/90 to-transparent" />
        <div className="pointer-events-none absolute inset-y-0 right-0 z-20 w-20 sm:w-32 md:w-48 bg-gradient-to-l from-background via-background/90 to-transparent" />

        {/* Continuous Floating Ribbon */}
        <div
          className="flex w-max items-center gap-8 sm:gap-12 md:gap-16 py-4 animate-scroll"
          style={{
            "--animation-duration": "45s",
            "--animation-direction": "forwards",
            animationPlayState: isPaused ? "paused" : "running",
          } as React.CSSProperties}
        >
          {doubledSkills.map((skill, idx) => {

            return (
              <div
                key={`${skill.name}-${idx}`}
                className="group relative flex flex-col items-center gap-2.5 shrink-0 transition-all duration-300"
              >
                <ClaySkillIcon skill={skill} />

                {/* Crisp Typography Label */}
                <span className="font-heading text-xs font-semibold tracking-tight text-text-muted transition-colors duration-200 group-hover:text-text">
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
