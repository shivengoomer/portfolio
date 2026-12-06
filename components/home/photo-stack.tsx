"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Camera, Shuffle } from "lucide-react";

const photos = [
  { src: "/profile-img.webp", alt: "Shiven sitting beside a trophy", title: "The person behind the pixels.", label: "In real life", position: "50% 55%" },
  { src: "/shiven-avatar.webp", alt: "Pixel art portrait of Shiven against a blue sky", title: "Same me. Different resolution.", label: "Pixel alter ego", position: "50% 40%" },
  { src: "/events/lean-in-hacks-mentor.jpg", alt: "Shiven’s Lean In Hacks mentor announcement", title: "Building with the community.", label: "Lean In Hacks", position: "50% 50%" },
  { src: "/beyond/solo-trophy.jpg", alt: "Shiven holding a hackathon trophy with a thumbs up", title: "Hardware, late nights, and a win.", label: "Trophy moment", position: "50% 25%" },
  { src: "/beyond/squad-trophy-selfie.jpg", alt: "Shiven and teammates smiling with their hackathon trophy", title: "Always better with the right crew.", label: "The squad", position: "50% 35%" },
  { src: "/beyond/hackathon-sprint.jpg", alt: "Team coding together at a hackathon table", title: "Heads down in build mode.", label: "Hackathon sprint", position: "50% 45%" },
  { src: "/beyond/stage-trophy.jpg", alt: "Team receiving an award on stage", title: "From demo day to the stage.", label: "Award stage", position: "50% 30%" },
  { src: "/beyond/classroom-session.jpg", alt: "Mentoring and discussing ideas in a classroom session", title: "Workshops, reviews, and whiteboarding.", label: "Mentoring", position: "50% 35%" },
  { src: "/beyond/campus-avensis.jpg", alt: "Friends together at the Avensis campus fest", title: "Campus fest energy between builds.", label: "Avensis fest", position: "50% 30%" },
  { src: "/beyond/kurta-selfie.jpg", alt: "Shiven in an orange kurta with sunglasses on campus", title: "Offline mode, festive edition.", label: "Campus days", position: "50% 30%" },
];

export function PhotoStack() {
  const [order, setOrder] = useState(() => photos.map((_, i) => i));
  const [throwing, setThrowing] = useState<{ id: number; direction: number } | null>(null);
  const [paused, setPaused] = useState(false);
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

  useEffect(() => {
    if (paused || throwing) return;
    const timer = window.setTimeout(() => {
      shuffle(1);
    }, 2000);
    return () => window.clearTimeout(timer);
  }, [order, paused, throwing, reducedMotion]);

  return <section id="beyond-the-code" aria-labelledby="photo-stack-title" className="photo-stack-section site-gutter py-16 sm:py-24">
    <div className="photo-stack-layout mx-auto max-w-[1400px]">
      <div className="photo-stack-copy">
        <p className="mb-4 flex items-center gap-2 text-sm font-semibold text-accent"><Camera className="h-4 w-4" aria-hidden="true" /> Beyond the code</p>
        <h2 id="photo-stack-title" className="text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">A few sides<br />of me<span className="text-accent">.</span></h2>
        <p className="mt-5 max-w-[30ch] text-base leading-relaxed text-text-muted">The face, the pixels, and the people behind the work. A little less formal. A little more me.</p>
        <button type="button" onClick={() => shuffle()} disabled={!!throwing} className="photo-shuffle-button mt-7 inline-flex min-h-[48px] items-center justify-center gap-3 rounded-full border border-border bg-surface px-6 text-sm font-semibold text-text transition-colors hover:bg-surface-2 disabled:cursor-wait"><Shuffle className="h-4 w-4" aria-hidden="true" /> Shuffle the stack</button>
      </div>
      <div
        className="photo-stack-gallery"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onFocusCapture={() => setPaused(true)}
        onBlurCapture={() => setPaused(false)}
      >
        <div className="photo-stack-stage" role="group" aria-label="Shuffleable photo stack">
          <div className="photo-stack-orbit" aria-hidden="true" />
          <span className="photo-stack-sticker" aria-hidden="true">a little<br />more me.</span>
          {order.map((id, index) => {
            const photo = photos[id];
            const isTop = index === 0;
            const isVisible = index < 4;
            const flying = throwing?.id === id;
            const stackX = index === 1 ? -14 : index === 2 ? 13 : index === 3 ? -6 : 0;
            const stackY = Math.min(index, 3) * -8;
            const stackRotate = index === 1 ? -8 : index === 2 ? 7 : index === 3 ? 3 : -2;
            return <motion.button type="button" key={id} className="photo-stack-card" aria-label={`Next photo. Currently showing ${photo.label}`} aria-hidden={!isTop} tabIndex={isTop ? 0 : -1} disabled={!isTop}
              style={{ zIndex: flying ? photos.length + 2 : photos.length - index, touchAction: "pan-y", pointerEvents: isTop ? "auto" : "none" }}
              initial={false}
              animate={{
                x: flying ? throwing.direction * 190 : stackX,
                y: flying ? -42 : stackY,
                rotate: flying ? throwing.direction * 22 : stackRotate,
                scale: flying ? 1.02 : 1 - Math.min(index, 3) * 0.035,
                opacity: flying || isVisible ? 1 : 0,
              }}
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
