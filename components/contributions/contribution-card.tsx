"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Maximize2, X } from "lucide-react";

import { type certInterface } from "@/config/certs";

function viewerUrl(url: string) {
  try {
    const parsed = new URL(url);
    const match = parsed.pathname.match(/\/file\/d\/([^/]+)/);
    return parsed.hostname.includes("drive.google.com") && match ? `https://drive.google.com/file/d/${match[1]}/preview` : url;
  } catch { return url; }
}

export default function ContributionCard({ contributions }: { contributions: certInterface[] }) {
  const reduceMotion = useReducedMotion();
  const [selected, setSelected] = useState<certInterface | null>(null);
  useEffect(() => { if (!selected) return; const close = (event: KeyboardEvent) => event.key === "Escape" && setSelected(null); window.addEventListener("keydown", close); return () => window.removeEventListener("keydown", close); }, [selected]);
  if (!contributions.length) return null;

  return <>
    <div className="credential-list grid gap-4 sm:gap-6">
      {contributions.map((cert, index) => {
        const lines = cert.contibutionDescription.split("\n");
        const issued = lines.find((line) => line.startsWith("Issued"));
        const credentialId = lines.find((line) => line.startsWith("Credential ID"))?.replace(/^Credential ID\s*/, "");
        const skills = lines.find((line) => line.startsWith("Skills:"))?.replace(/^Skills:\s*/, "");
        return <motion.article key={cert.repo} initial={reduceMotion ? false : { opacity: 0, y: 16 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1 }} transition={{ duration: 0.4 }} className="credential-card rounded-2xl border border-border bg-surface p-5 sm:p-8">
          <div className="flex items-center gap-3">
            <div className="grid h-12 w-12 shrink-0 place-items-center rounded-xl border border-border bg-white p-2 sm:h-16 sm:w-16 sm:p-3">{cert.logo && <img src={cert.logo} alt={`${cert.repoOwner} logo`} className="max-h-full max-w-full object-contain" />}</div>
            <div><p className="text-sm font-semibold text-text">{cert.repoOwner}</p><p className="mt-1 text-xs text-accent">{index === 0 ? "Featured credential" : "Certification"}</p></div>
          </div>
          <h2 className="mt-4 max-w-3xl text-[1.25rem] leading-[1.25] text-text sm:text-3xl">{cert.repo}</h2>
          {issued && <p className="mt-3 text-[13px] leading-relaxed text-text-muted sm:text-sm">{issued}</p>}
          {skills && <p className="mt-3 inline-block rounded-lg bg-surface-2 px-2.5 py-1 text-xs text-text-muted sm:text-sm">{skills}</p>}
          {credentialId && <details className="credential-id mt-4 text-xs text-text-muted sm:text-sm"><summary className="w-fit cursor-pointer py-1 underline decoration-border underline-offset-4">Credential ID</summary><p className="mt-2 select-all rounded-lg border border-border bg-bg p-3 font-mono leading-relaxed [overflow-wrap:anywhere]">{credentialId}</p></details>}
          <div className="mt-5 grid grid-cols-2 gap-2 border-t border-border pt-4 sm:flex sm:gap-3">
            <button onClick={() => setSelected(cert)} className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full bg-accent px-4 py-2.5 text-sm font-semibold text-white transition-colors hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Preview <Maximize2 className="h-4 w-4" aria-hidden="true" /></button>
            <a href={cert.link} target="_blank" rel="noreferrer" className="inline-flex min-h-[44px] items-center justify-center gap-2 rounded-full border border-border px-4 py-2.5 text-sm font-semibold text-text transition-colors hover:bg-surface-2 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-accent">Verify <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></a>
          </div>
        </motion.article>;
      })}
    </div>
    <AnimatePresence>{selected && <motion.div role="dialog" aria-modal="true" aria-label={`${selected.repo} preview`} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setSelected(null)} className="fixed inset-0 z-[10000] grid place-items-center bg-black/80 p-4 backdrop-blur-sm"><motion.div initial={{ opacity: 0, scale: 0.97 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.97 }} onClick={(event) => event.stopPropagation()} className="relative h-[88vh] w-full max-w-6xl overflow-hidden rounded-2xl border border-border bg-surface p-3 shadow-2xl"><iframe src={viewerUrl(selected.previewLink || selected.link)} title={selected.repo} className="h-full w-full rounded-xl bg-white" /><button onClick={() => setSelected(null)} className="absolute right-6 top-6 rounded-full border border-border bg-black/65 p-2 text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-accent" aria-label="Close preview"><X className="h-4 w-4" /></button></motion.div></motion.div>}</AnimatePresence>
  </>;
}
