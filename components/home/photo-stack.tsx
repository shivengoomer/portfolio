"use client";

import Image from "next/image";
import { useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, Shuffle } from "lucide-react";

const photos = [
  { src: "/profile-img.webp", alt: "Shiven sitting beside a trophy", title: "The person behind the pixels.", label: "In real life", position: "50% 55%" },
  { src: "/shiven-avatar.webp", alt: "Pixel art portrait of Shiven against a blue sky", title: "Same me. Different resolution.", label: "Pixel alter ego", position: "50% 40%" },
  { src: "/events/lean-in-hacks-mentor.jpg", alt: "Shiven’s Lean In Hacks mentor announcement", title: "Building with the community.", label: "Lean In Hacks", position: "50% 50%" },
];

export function PhotoStack() {
  const [order, setOrder] = useState([0, 1, 2]);
  const [throwing, setThrowing] = useState<{ id: number; direction: number } | null>(null);
  const busy = useRef(false);
  const dragged = useRef(false);
  const reducedMotion = useReducedMotion();
  const current = photos[order[0]];

  function shuffle(direction = 1) {
    if (busy.current) return;
    if (reducedMotion) { setOrder((cards) => [...cards.slice(1), cards[0]]); return; }
    busy.current = true;
    setThrowing({ id: order[0], direction });
  }

  function finishThrow(id: number) {
    if (throwing?.id !== id) return;
    setOrder((cards) => [...cards.slice(1), cards[0]]);
    setThrowing(null);
    busy.current = false;
  }

  return <section id="beyond-the-code" aria-labelledby="photo-stack-title" className="photo-stack-section site-gutter py-16 sm:py-24">
    <div className="photo-stack-layout mx-auto max-w-[1400px]">
      <div className="photo-stack-copy">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-accent"><Camera className="h-4 w-4" aria-hidden="true" /> Beyond the code</p>
        <h2 id="photo-stack-title" className="text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">A few sides<br />of me<span className="text-accent">.</span></h2>
        <p className="mt-5 max-w-[30ch] text-base leading-relaxed text-text-muted">The face, the pixels, and the people behind the work. A little less formal. A little more me.</p>
        <button type="button" onClick={() => shuffle()} disabled={!!throwing} className="photo-shuffle-button mt-7 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full border border-border bg-surface px-6 text-sm font-semibold text-text transition-colors hover:bg-surface-2 disabled:cursor-wait"><Shuffle className="h-4 w-4" aria-hidden="true" /> Shuffle the stack</button>
      </div>
      <div className="photo-stack-gallery">
        <div className="photo-stack-stage" role="group" aria-label="Shuffleable photo stack">
          <div className="photo-stack-orbit" aria-hidden="true" />
          <span className="photo-stack-sticker" aria-hidden="true">a little<br />more me.</span>
          {order.map((id, index) => {
            const photo = photos[id];
            const isTop = index === 0;
            const flying = throwing?.id === id;
            return <motion.button type="button" key={id} className="photo-stack-card" aria-label={`Next photo. Currently showing ${photo.label}`} aria-hidden={!isTop} tabIndex={isTop ? 0 : -1} disabled={!isTop}
              style={{ zIndex: flying ? 8 : 4 - index, touchAction: "pan-y", pointerEvents: isTop ? "auto" : "none" }}
              initial={false}
              animate={{ x: flying ? throwing.direction * 190 : index === 1 ? -14 : index === 2 ? 13 : 0, y: flying ? -42 : index * -8, rotate: flying ? throwing.direction * 22 : index === 1 ? -8 : index === 2 ? 7 : -2, scale: flying ? 1.02 : 1 - index * 0.035, opacity: 1 }}
              transition={reducedMotion ? { duration: 0 } : { type: "spring", stiffness: 240, damping: 24, mass: 0.8 }}
              onAnimationComplete={() => flying && finishThrow(id)}
              drag={isTop && !throwing && !reducedMotion ? "x" : false} dragConstraints={{ left: 0, right: 0 }} dragElastic={0.65}
              onDragStart={() => { dragged.current = true; }}
              onDragEnd={(_, info) => { if (Math.abs(info.offset.x) > 45 || Math.abs(info.velocity.x) > 400) shuffle(info.offset.x < 0 ? -1 : 1); }}
              onPointerDown={() => { dragged.current = false; }}
              onClick={() => { if (!dragged.current) shuffle(); }}
              whileTap={reducedMotion ? undefined : { scale: 0.98 }}>
              <div className="photo-stack-image"><Image src={photo.src} alt={photo.alt} fill sizes="(max-width: 639px) 75vw, 360px" className="pointer-events-none select-none object-cover" style={{ objectPosition: photo.position }} draggable={false} /></div>
              <div className="photo-stack-caption"><span>{photo.label}</span><span aria-hidden="true">sg.</span></div>
            </motion.button>;
          })}
        </div>
        <div className="photo-stack-meta"><p aria-live="polite" aria-atomic="true">{current.title}</p><span className="photo-stack-count">{order[0] + 1} / {photos.length}</span></div>
        <p className="mt-2 text-center text-xs text-text-muted">Tap the photo or swipe to shuffle</p>
      </div>
    </div>
  </section>;
}
