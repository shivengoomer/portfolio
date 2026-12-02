"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { useReducedMotion } from "framer-motion";
import { Check, Copy, Github, Linkedin } from "lucide-react";
import { cn } from "@/lib/utils";

const EMAIL = "shivengoomer@gmail.com";
const EXPLORE = [
  { label: "Home", href: "/" },
  { label: "Projects", href: "/projects" },
  { label: "Experience", href: "/experience" },
  { label: "Skills", href: "/skills" },
];
const CONNECT = [
  { label: "Contact", href: "/contact" },
  { label: "Resume", href: "/resume" },
  { label: "Credentials", href: "/cert" },
  { label: "Send an email", href: `mailto:${EMAIL}` },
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
    <footer {...props} id="site-footer" className={cn("portfolio-footer relative z-[60] isolate", className)}>
      <div className="footer-sculpture">
        <div className="footer-top">


          <nav aria-label="Footer navigation">
            <h3 className="footer-label">Navigation</h3>
            <ul className="mt-4 space-y-1">{EXPLORE.map((link) => <li key={link.href}><Link className="footer-link inline-block py-1.5 text-base" href={link.href}>{link.label}</Link></li>)}</ul>
          </nav>
          <nav aria-label="Footer connections">
            <h3 className="footer-label">Connect</h3>
            <ul className="mt-4 space-y-1">{CONNECT.map((link) => <li key={link.href}><Link className="footer-link inline-block py-1.5 text-base" href={link.href}>{link.label}</Link></li>)}</ul>
          </nav>

          <div className="footer-contact-block">
            <h3 className="footer-label">Have something in mind?</h3>
            <div className="footer-contact-row mt-4 flex items-center rounded-full border border-[#fdf9e7]/65 p-1 pl-4">
              <span className="min-w-0 flex-1 text-sm">Let&apos;s build it.</span>
              <a href={`mailto:${EMAIL}`} className="footer-contact shrink-0 rounded-full px-5 py-3 text-sm font-semibold">Say hello</a>
            </div>
            <button type="button" onClick={copyEmail} className="footer-link mt-3 inline-flex min-h-[44px] max-w-full items-center gap-2 text-sm">
              {copyStatus === "copied" ? <Check size={14} className="shrink-0" /> : <Copy size={14} className="shrink-0" />}
              <span className="break-all text-left" aria-live="polite">{copyStatus === "copied" ? "Email copied" : copyStatus === "failed" ? "Use Say hello to email me" : EMAIL}</span>
            </button>
            <h3 className="footer-label mt-6">Find me elsewhere</h3>
            <div className="mt-3 flex items-center gap-3">
              <a href="https://github.com/shivengoomer" target="_blank" rel="noreferrer" className="footer-social" aria-label="Shiven on GitHub"><Github size={21} aria-hidden="true" /></a>
              <a href="https://www.linkedin.com/in/shiven-goomer/" target="_blank" rel="noreferrer" className="footer-social" aria-label="Shiven on LinkedIn"><Linkedin size={20} aria-hidden="true" /></a>
              <button type="button" className="footer-link ml-auto min-h-[44px] text-sm" onClick={() => window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" })}>Back to top</button>
            </div>
          </div>
        </div>

          <div className="footer-intro flex min-w-0 flex-col items-center justify-center text-center">
            <h2 className="max-w-[19ch] text-2xl font-bold leading-[1.15] tracking-[-0.035em] sm:text-[1.75rem]">Good ideas deserve<br />great engineering.</h2>
            <span aria-hidden="true" className="mt-5 h-px w-20 bg-[#fdf9e7]/50" />
            <p className="mt-4 max-w-[44ch] text-base leading-relaxed text-[#fdf9e7]/85">Shiven Goomer. Building useful things, one thoughtful detail at a time.</p>
            <p className="mt-5 text-sm text-[#fdf9e7]/75">© {new Date().getFullYear()} Shiven Goomer</p>
          </div>

        <Link href="/" aria-label="Shiven Goomer home" className="footer-wordmark">shiven.</Link>
      </div>
    </footer>
  );
}
