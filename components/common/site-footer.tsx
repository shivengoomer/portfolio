"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Check, Copy } from "lucide-react";
import { FooterArtwork } from "./footer-artwork";
import { cn } from "@/lib/utils";

const EMAIL = "shivengoomer@gmail.com";
const EXPLORE = [
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
  { label: "Credentials", href: "/cert" },
];
const CONNECT = [
  { label: "GitHub", href: "https://github.com/shivengoomer" },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/shiven-goomer/" },
  { label: "Resume", href: "/resume" },
];

export function SiteFooter({ className, ...props }: React.HTMLAttributes<HTMLElement>) {
  const reduceMotion = useReducedMotion();
  const [copyStatus, setCopyStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (copyStatus === "idle") return;
    const timer = window.setTimeout(() => setCopyStatus("idle"), 2500);
    return () => window.clearTimeout(timer);
  }, [copyStatus]);

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(EMAIL);
      setCopyStatus("copied");
    } catch {
      setCopyStatus("failed");
    }
  };

  return (
    <footer {...props} id="site-footer" className={cn("portfolio-footer relative z-[60] isolate overflow-hidden", className)}>
      <FooterArtwork />
      <div className="site-gutter mx-auto max-w-[1600px]">
        <div className="footer-main grid gap-14 pb-16 pt-14 sm:pb-24 sm:pt-20 lg:grid-cols-[1.7fr_0.7fr_0.7fr] lg:gap-16 lg:pb-28">
          <div>
            <Link href="/" className="footer-link inline-flex items-center gap-4" aria-label="Shiven Goomer home">
              <span className="footer-monogram flex h-14 w-14 shrink-0 items-center justify-center font-mono text-xl" aria-hidden="true">sg.</span>
              <span className="font-mono text-2xl uppercase leading-[1.12] tracking-[-0.06em] sm:text-3xl">Shiven<br />Goomer</span>
            </Link>
            <p className="mt-7 max-w-sm text-base leading-relaxed text-[#7a6670]">Thoughtful code. Useful products.<br />Something worth building together.</p>
            <div className="mt-7 flex flex-wrap items-center gap-3">
              <a href={`mailto:${EMAIL}`} className="footer-contact inline-flex min-h-[48px] items-center justify-center rounded-lg px-6 py-3 font-mono text-sm uppercase tracking-wide">Let&apos;s talk</a>
              <button type="button" onClick={copyEmail} className="footer-link inline-flex min-h-[48px] items-center gap-2 px-2 py-3 font-mono text-sm">
                {copyStatus === "copied" ? <Check size={16} /> : <Copy size={16} />}
                <span aria-live="polite">{copyStatus === "copied" ? "Email copied" : copyStatus === "failed" ? "Try email link" : "Copy email"}</span>
              </button>
            </div>
            <a href={`mailto:${EMAIL}`} className="footer-link mt-3 inline-block break-all font-mono text-sm text-[#7a6670]">{EMAIL}</a>
          </div>
          <nav aria-label="Footer navigation">
            <h2 className="mb-5 font-mono text-sm text-[#7a6670]">Explore</h2>
            <ul className="space-y-1">{EXPLORE.map((link) => <li key={link.href}><Link className="footer-link inline-block py-1.5 font-mono text-base uppercase" href={link.href}>{link.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Footer connections">
            <h2 className="mb-5 font-mono text-sm text-[#7a6670]">Elsewhere</h2>
            <ul className="space-y-1">{CONNECT.map((link) => <li key={link.href}><Link className="footer-link inline-block py-1.5 font-mono text-base uppercase" href={link.href} {...(link.href.startsWith("https") ? { target: "_blank", rel: "noreferrer" } : {})}>{link.label}</Link></li>)}</ul>
          </nav>
        </div>
        <div className="flex flex-col gap-5 border-t border-[#3a0a1e]/15 py-7 font-mono text-sm uppercase sm:flex-row sm:items-center sm:justify-between sm:py-9">
          <span>© {new Date().getFullYear()} Shiven Goomer</span>
          <button type="button" className="footer-link w-fit py-2 text-[#7a6670]" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}>Back to top</button>
        </div>
      </div>
    </footer>
  );
}
