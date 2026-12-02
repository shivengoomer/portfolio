"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { FloatingProjectPreview, type EditorialProjectItem } from "./floating-project-preview";

interface ProjectListProps {
  projects: EditorialProjectItem[];
  className?: string;
}

export function ProjectList({ projects, className }: ProjectListProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [activeProject, setActiveProject] = useState<EditorialProjectItem | null>(null);
  const [pointerPos, setPointerPos] = useState({ x: 0, y: 0 });
  const [containerBounds, setContainerBounds] = useState({ width: 0, height: 0 });
  const rafRef = useRef(0);

  const updateBounds = useCallback(() => {
    if (!containerRef.current) return;
    const { width, height } = containerRef.current.getBoundingClientRect();
    setContainerBounds({ width, height });
  }, []);

  useEffect(() => {
    updateBounds();
    window.addEventListener("resize", updateBounds);
    return () => {
      window.removeEventListener("resize", updateBounds);
      cancelAnimationFrame(rafRef.current);
    };
  }, [updateBounds]);

  return (
    <div className={cn("relative w-full min-w-0", className)}>
      {/* Touch screens get the actual preview immediately, with a single tap to open. */}
      <div className="grid gap-5 md:hidden">
        {projects.map((project) => (
          <Link key={project.id} href={project.href} className="mobile-project-card group min-w-0 overflow-hidden rounded-2xl border border-border bg-surface focus:outline-none focus-visible:ring-2 focus-visible:ring-accent">
            <div className="relative aspect-[16/10] overflow-hidden border-b border-border bg-surface-2">
              <Image src={project.image} alt={`${project.name} interface`} fill sizes="(max-width: 767px) 88vw, 0px" className="object-cover object-top" />
            </div>
            <div className="p-5">
              <div className="flex flex-wrap items-center justify-between gap-2 font-mono text-xs text-text-muted"><span>{project.category || "Engineering"}</span><span>{project.year}</span></div>
              <h3 className="mt-3 break-words font-heading text-2xl font-semibold leading-tight tracking-tight text-text">{project.name}</h3>
              <p className="mt-2 text-sm leading-relaxed text-text-muted">{project.description}</p>
              <span className="mt-5 inline-flex min-h-[44px] items-center rounded-full border border-border bg-surface-2 px-4 text-sm font-semibold text-accent">View project</span>
            </div>
          </Link>
        ))}
      </div>

      <div ref={containerRef} className="relative hidden md:block" onPointerLeave={() => setActiveProject(null)} onPointerMove={(event) => {
        if (event.pointerType === "touch" || rafRef.current) return;
        const { clientX, clientY } = event;
        rafRef.current = requestAnimationFrame(() => {
          rafRef.current = 0;
          if (!containerRef.current) return;
          const rect = containerRef.current.getBoundingClientRect();
          setPointerPos({ x: clientX - rect.left, y: clientY - rect.top });
        });
      }}>
        <FloatingProjectPreview activeProject={activeProject} pointerPos={pointerPos} containerBounds={containerBounds} />
        <div className="relative z-10 divide-y divide-border/60 border-y border-border/60">
          {projects.map((project) => {
            const hovered = activeProject?.id === project.id;
            return <Link key={project.id} href={project.href}
              onPointerEnter={(event) => { if (event.pointerType !== "touch") setActiveProject(project); }}
              onFocus={(event) => {
                setActiveProject(project);
                const row = event.currentTarget.getBoundingClientRect();
                const container = containerRef.current?.getBoundingClientRect();
                if (container) setPointerPos({ x: container.width * 0.75, y: row.top - container.top + row.height / 2 });
              }}
              onBlur={() => setActiveProject(null)}
              className={cn("group flex min-w-0 items-center justify-between gap-6 rounded-2xl px-6 py-8 outline-none transition-colors focus-visible:ring-2 focus-visible:ring-accent", hovered ? "bg-[#251221]/80" : "hover:bg-[#251221]/40")}>
              <div className="min-w-0 max-w-xl space-y-2">
                <h3 className={cn("font-heading text-3xl font-bold leading-tight tracking-tight lg:text-4xl", hovered ? "text-white" : "text-text group-hover:text-white")}>{project.name}</h3>
                <p className="text-base leading-relaxed text-text-muted">{project.description}</p>
              </div>
              <span className={cn("shrink-0 font-mono text-sm", hovered ? "text-accent" : "text-text-muted")}>{project.year}</span>
            </Link>;
          })}
        </div>
      </div>
    </div>
  );
}
