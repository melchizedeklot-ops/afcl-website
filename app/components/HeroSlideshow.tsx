"use client";

import { useCallback, useEffect, useRef, useState } from "react";

type Slide = {
  src: string;
  alt: string;
  title: string;
  sub: string;
  position: string; // CSS object-position
  origin: string; // CSS transform-origin for the slow zoom
};

const SLIDES: Slide[] = [
  {
    src: "/images/hero.jpg",
    alt: "A smiling farmer holding a crate of fresh tomatoes, peppers and greens",
    title: "Fresh from local farmers",
    sub: "Buy direct and pay securely",
    position: "center top",
    origin: "30% 30%",
  },
  {
    src: "/images/slide-field.jpg",
    alt: "A farmer kneeling in a green field holding a bunch of fresh leaves",
    title: "Grown with care",
    sub: "Farmers sell straight to buyers",
    position: "center 30%",
    origin: "60% 40%",
  },
  {
    src: "/images/slide-delivery.jpg",
    alt: "A delivery rider in green handing a parcel to a smiling customer at a market",
    title: "Delivered to your door",
    sub: "Registered, checked drivers",
    position: "center center",
    origin: "40% 50%",
  },
  {
    src: "/images/slide-buyer.jpg",
    alt: "A man on a sofa browsing fresh produce in the AFCL app on his phone",
    title: "Order from your phone",
    sub: "Follow your delivery on the map",
    position: "62% center",
    origin: "65% 50%",
  },
  {
    src: "/images/slide-seller.jpg",
    alt: "A market seller using the AFCL app to manage his tomato listings",
    title: "Sell from your phone",
    sub: "List produce and manage orders",
    position: "center center",
    origin: "55% 55%",
  },
];

const DURATION = 5000; // ms each picture stays up

export default function HeroSlideshow() {
  const [index, setIndex] = useState(0);
  const indexRef = useRef(0);
  const elapsed = useRef(0);
  const paused = useRef(false);
  const bars = useRef<(HTMLSpanElement | null)[]>([]);
  const touchX = useRef<number | null>(null);

  const goTo = useCallback((i: number) => {
    const n = SLIDES.length;
    const next = ((i % n) + n) % n;
    indexRef.current = next;
    elapsed.current = 0;
    setIndex(next);
  }, []);

  // one animation loop drives both the 5 second timer and the progress bars
  useEffect(() => {
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = Math.min(now - last, 100);
      last = now;
      if (!paused.current && !document.hidden) {
        elapsed.current += dt;
        if (elapsed.current >= DURATION) goTo(indexRef.current + 1);
      }
      const p = Math.min(elapsed.current / DURATION, 1);
      bars.current.forEach((el, i) => {
        if (!el) return;
        const w = i < indexRef.current ? 100 : i === indexRef.current ? p * 100 : 0;
        el.style.width = `${w}%`;
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [goTo]);

  // warm the browser cache so every change of picture is instant
  useEffect(() => {
    SLIDES.slice(1).forEach((s) => {
      const img = new Image();
      img.src = s.src;
    });
  }, []);

  const hold = (v: boolean) => () => {
    paused.current = v;
  };

  return (
    <div
      className="group relative"
      onMouseEnter={hold(true)}
      onMouseLeave={hold(false)}
      onFocus={hold(true)}
      onBlur={hold(false)}
      onTouchStart={(e) => {
        touchX.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 40) goTo(indexRef.current + (dx < 0 ? 1 : -1));
      }}
      role="region"
      aria-roledescription="carousel"
      aria-label="AFCL photo gallery"
    >
      <style>{`
        @keyframes afcl-rise { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
        .afcl-rise { animation: afcl-rise 0.7s ease both; }
        .afcl-rise-2 { animation: afcl-rise 0.7s ease 0.12s both; }
        @media (prefers-reduced-motion: reduce) {
          .afcl-zoom { transform: none !important; transition: opacity 0.4s ease !important; }
          .afcl-rise, .afcl-rise-2 { animation: none; }
        }
      `}</style>

      {/* soft gold glow behind the pictures */}
      <div
        aria-hidden="true"
        className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-[#d9bd7a]/45 via-[#d9bd7a]/10 to-transparent blur-2xl"
      />

      <div aria-hidden="true" className="absolute inset-0 rounded-3xl shadow-2xl" />

      <div
        className="relative isolate aspect-[4/3] overflow-hidden rounded-3xl bg-[#e9efe3]"
        style={{ WebkitMaskImage: "-webkit-radial-gradient(white, black)", transform: "translateZ(0)" }}
      >
        {SLIDES.map((s, i) => {
          const active = i === index;
          return (
            <img
              key={s.src}
              src={s.src}
              alt={s.alt}
              width={1600}
              height={900}
              loading={i === 0 ? "eager" : "lazy"}
              decoding="async"
              aria-hidden={!active}
              draggable={false}
              className="afcl-zoom absolute inset-0 h-full w-full object-cover"
              style={{
                objectPosition: s.position,
                transformOrigin: s.origin,
                opacity: active ? 1 : 0,
                transform: active ? "scale(1.07)" : "scale(1)",
                transition: "opacity 1200ms ease, transform 7000ms linear",
                zIndex: active ? 1 : 0,
              }}
            />
          );
        })}

        {/* clean edge drawn on top, so zoomed pictures never spill over the border */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-30 rounded-3xl ring-1 ring-inset ring-[#e4ddcc]"
        />

        {/* soft shade so the words always read */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 z-10 h-20 bg-gradient-to-b from-black/35 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 z-10 h-44 bg-gradient-to-t from-black/65 via-black/25 to-transparent"
        />

        {/* story-style progress bars */}
        <div className="absolute inset-x-4 top-4 z-20 flex gap-1.5">
          {SLIDES.map((s, i) => (
            <button
              key={s.src}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Show picture ${i + 1} of ${SLIDES.length}: ${s.title}`}
              aria-current={i === index}
              className="h-5 flex-1 cursor-pointer"
            >
              <span className="block h-1 overflow-hidden rounded-full bg-white/35">
                <span
                  ref={(el) => {
                    bars.current[i] = el;
                  }}
                  className="block h-full rounded-full bg-white"
                  style={{ width: 0 }}
                />
              </span>
            </button>
          ))}
        </div>

        {/* caption that changes with the picture */}
        <div
          key={index}
          className="pointer-events-none absolute bottom-5 right-5 z-20 max-w-[62%] text-right text-white"
          aria-live="polite"
        >
          <p className="afcl-rise font-serif text-2xl leading-tight drop-shadow sm:text-3xl">
            {SLIDES[index].title}
          </p>
          <p className="afcl-rise-2 mt-1 text-sm font-medium text-white/90 drop-shadow sm:text-base">
            {SLIDES[index].sub}
          </p>
        </div>

        {/* arrows, shown when you hover over the pictures */}
        <button
          type="button"
          onClick={() => goTo(indexRef.current - 1)}
          aria-label="Previous picture"
          className="absolute left-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#0f3d2b] opacity-0 shadow transition hover:bg-white group-hover:opacity-100 focus-visible:opacity-100 sm:flex"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M15 5l-7 7 7 7" />
          </svg>
        </button>
        <button
          type="button"
          onClick={() => goTo(indexRef.current + 1)}
          aria-label="Next picture"
          className="absolute right-3 top-1/2 z-20 hidden h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full bg-white/85 text-[#0f3d2b] opacity-0 shadow transition hover:bg-white group-hover:opacity-100 focus-visible:opacity-100 sm:flex"
        >
          <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>

      <div className="absolute -bottom-5 left-6 z-30 rounded-2xl bg-[#0f3d2b] px-5 py-3 text-sm font-medium text-white shadow-xl">
        <span className="text-[#d9bd7a]">Now opening</span> in Kaduna
      </div>
    </div>
  );
}
