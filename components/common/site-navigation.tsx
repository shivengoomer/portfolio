"use client";

import * as Dialog from "@radix-ui/react-dialog";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { X } from "lucide-react";
import { useEffect, useState, type CSSProperties, type MouseEvent } from "react";
import { DarkModeToggle } from "./dark-mode-toggle";

const LINKS = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Credentials", href: "/cert" },
  { label: "Contact", href: "/contact" },
];

const FEATURED = [
  { title: "Digital Heroes", category: "Print commerce", description: "From live pricing to print-ready production.", image: "/projects/digital-heroes/01-storefront.webp", href: "/projects/digital-heroes" },
  { title: "India IR Intelligence", category: "Financial intelligence", description: "Evidence-first research for Indian equities.", image: "/projects/indiair-intelligence/01-home.webp", href: "/projects/indiair-intelligence" },
  { title: "Recon Desk", category: "Financial operations", description: "Reconciliation with every detail accounted for.", image: "/projects/recon-desk/dashboard.webp", href: "/projects/recon-desk" },
];

export function SiteNavigation() {
  const [open, setOpen] = useState(false);
  const pathname = usePathname();
  const [selectedHref, setSelectedHref] = useState<string | null>(null);

  useEffect(() => {
    const closeForNavigation = (event: Event) => {
      setSelectedHref((event as CustomEvent<{ href: string }>).detail.href);
      setOpen(false);
    };
    window.addEventListener("portfolio:navigate", closeForNavigation);
    return () => window.removeEventListener("portfolio:navigate", closeForNavigation);
  }, []);

  const handleOpenChange = (nextOpen: boolean) => {
    if (nextOpen) setSelectedHref(null);
    setOpen(nextOpen);
  };

  const handleNavigation = (event: MouseEvent<HTMLAnchorElement>, href: string) => {
    if (event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    const rect = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--click-x", `${event.detail === 0 ? rect.width / 2 : event.clientX - rect.left}px`);
    event.currentTarget.style.setProperty("--click-y", `${event.detail === 0 ? rect.height / 2 : event.clientY - rect.top}px`);
    setSelectedHref(href);
    setOpen(false);
  };
  return (
    <Dialog.Root open={open} onOpenChange={handleOpenChange}>
      <header className="portfolio-header pointer-events-none fixed top-5 z-[5000] flex items-center justify-between gap-4 sm:top-7">
        <Link href="/" aria-label="Shiven Goomer home" className="nav-brand pointer-events-auto relative inline-flex h-14 shrink-0 items-center gap-2.5 overflow-hidden rounded-full border-2 border-accent/40 bg-surface shadow-lg transition-colors hover:border-accent">
          <span className="pl-0.5 font-mono text-2xl leading-none tracking-[-0.1em] text-accent" aria-hidden="true">sg.</span>
          <Image src="/shiven-avatar.webp" alt="" width={88} height={88} sizes="44px" priority className="h-11 w-11 shrink-0 rounded-full object-cover object-center" />
        </Link>
        <div className="nav-actions pointer-events-auto flex items-center gap-3">
          <DarkModeToggle />
          <Dialog.Trigger className="nav-menu-trigger inline-flex min-h-[46px] items-center gap-4 rounded-lg border border-border bg-surface px-5 font-mono text-sm text-text shadow-lg backdrop-blur-xl transition-colors hover:border-[#f25c2a]">
            <span className="nav-trigger-label">Menu</span>
            <span className="nav-trigger-icon" aria-hidden="true"><span /><span /></span>
          </Dialog.Trigger>
        </div>
      </header>

      <Dialog.Portal>
        <Dialog.Overlay className="portfolio-menu-overlay fixed inset-0 z-[6000] bg-[#0c0509]/60 backdrop-blur-md" />
        <Dialog.Content className="portfolio-menu fixed z-[6001] grid overflow-y-auto text-text outline-none lg:grid-cols-[1.05fr_1fr]" aria-describedby="portfolio-menu-description">
          <Dialog.Title className="sr-only">Explore Shiven Goomer&apos;s portfolio</Dialog.Title>
          <Dialog.Description id="portfolio-menu-description" className="sr-only">Navigate the portfolio, explore selected projects, or find Shiven on GitHub and LinkedIn.</Dialog.Description>

          <aside className="menu-featured hidden min-h-0 flex-col gap-3 lg:flex" aria-label="Selected projects">
            <p className="px-1 pb-1 font-mono text-xs uppercase tracking-[0.15em] text-text-muted">A few things I&apos;ve built</p>
            {FEATURED.map((project, index) => (
                <Link key={project.href} href={project.href} onClick={(event) => handleNavigation(event, project.href)} data-selected={selectedHref === project.href || undefined} style={{ "--menu-index": index } as CSSProperties} className="menu-project group relative flex flex-1 items-center justify-between gap-5 rounded-sm border border-border bg-surface p-5 transition-colors hover:border-[#f25c2a]/60 hover:bg-surface-2">
                  <div className="relative z-10 flex h-full flex-col items-start justify-between gap-6">
                    <div><h2 className="text-lg font-medium tracking-tight">{project.title}</h2><p className="mt-2 max-w-[25ch] text-sm leading-relaxed text-text-muted">{project.description}</p></div>
                    <p className="font-mono text-xs text-accent">{project.category}</p>
                  </div>
                  <div className="h-28 w-28 shrink-0 overflow-hidden rounded-lg border border-border bg-surface-2 xl:h-32 xl:w-32"><img src={project.image} alt="" className="h-full w-full object-cover object-left transition-transform duration-500 group-hover:scale-105" /></div>
                </Link>
            ))}
            <Link href="/projects" onClick={(event) => handleNavigation(event, "/projects")} className="menu-all-projects rounded-sm bg-[#f25c2a] px-5 py-4 font-mono text-sm text-[#170a10] transition-colors hover:bg-[#ff794c]">Explore all projects</Link>
          </aside>

          <div className="menu-panel relative flex min-h-0 flex-col rounded-sm border border-border bg-surface p-6 shadow-2xl sm:p-9">
            <div className="mb-6 flex items-center justify-between gap-4">
              <span className="font-mono text-xs uppercase tracking-[0.16em] text-text-muted">Take a look around</span>
              <Dialog.Close aria-label="Close menu" className="menu-close -mr-2 inline-flex h-11 w-11 items-center justify-center rounded-full text-text transition-colors hover:bg-[#f25c2a]/10 hover:text-[#f25c2a]"><X size={24} aria-hidden="true" /></Dialog.Close>
            </div>
            <nav aria-label="Main navigation">
              {LINKS.map((link, index) => {
                const active = link.href === "/" ? pathname === "/" : pathname === link.href || pathname.startsWith(`${link.href}/`);
                return <Link key={link.href} href={link.href} onClick={(event) => handleNavigation(event, link.href)} data-selected={selectedHref === link.href || undefined} style={{ "--menu-index": index } as CSSProperties} aria-current={active ? "page" : undefined} className="menu-nav-link group flex items-center justify-between gap-5 border-b border-border py-3 text-[clamp(1.9rem,3.4vw,3.5rem)] leading-[1.1] tracking-[-0.045em] text-text-muted transition-colors hover:text-text sm:py-4"><span className="menu-link-label">{link.label}</span><span aria-hidden="true" className={active ? "h-2 w-2 shrink-0 rounded-full bg-[#f25c2a]" : "h-2 w-2 shrink-0 rounded-full border border-[#b5a3ab]/40 transition-colors group-hover:border-[#f25c2a] group-hover:bg-[#f25c2a]"} /></Link>;
              })}
            </nav>
            <div className="menu-elsewhere mt-auto pt-10">
              <p className="mb-4 font-mono text-xs uppercase tracking-[0.15em] text-text-muted">Elsewhere</p>
              <div className="flex flex-wrap gap-x-6 gap-y-3 text-sm">
                <a className="menu-social" href="https://github.com/shivengoomer" target="_blank" rel="noreferrer">GitHub</a>
                <a className="menu-social" href="https://www.linkedin.com/in/shiven-goomer/" target="_blank" rel="noreferrer">LinkedIn</a>
                <Link className="menu-social" href="/resume" onClick={(event) => handleNavigation(event, "/resume")}>Resume</Link>
              </div>
            </div>
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
