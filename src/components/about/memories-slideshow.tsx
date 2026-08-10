"use client";

import Image from "next/image";
import { useCallback, useEffect, useState } from "react";

type Frame = {
  src: string;
  caption: string;
};

const frames: Frame[] = [
  { src: "/assets/memory-1.jpg", caption: "From the PPSF archives." },
  { src: "/assets/memory-5.jpg", caption: "New scholars at their welcome ceremony." },
  { src: "/assets/memory-8.jpg", caption: "Scholars and mentors together." },
  { src: "/assets/memory-9.jpg", caption: "Award day, captured candidly." },
  { src: "/assets/memory-12.jpg", caption: "Scholars receiving their certificates." },
  { src: "/assets/memory-14.jpg", caption: "Trustees at work behind the scenes." },
  { src: "/assets/memory-18.jpg", caption: "The community that keeps the work going." },
  { src: "/assets/memory-19.jpg", caption: "A photograph from the PPSF archives." },
  { src: "/assets/memory-20.jpg", caption: "A quiet moment, beautifully kept." },
  { src: "/assets/memory-21.jpg", caption: "The Hon. Secretary at an annual event." },
  { src: "/assets/memory-22.jpg", caption: "New scholars and their families." },
  { src: "/assets/memory-23.jpg", caption: "A committee photograph, year unknown." },
  { src: "/assets/memory-28.jpg", caption: "And, quietly, the work continues." },
];

const FRAME_MS = 6000;

export function MemoriesSlideshow() {
  const [active, setActive] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [hovering, setHovering] = useState(false);
  const [tick, setTick] = useState(0);

  const advance = useCallback(() => {
    setActive((a) => (a + 1) % frames.length);
    setTick((t) => t + 1);
  }, []);

  const goPrev = () => {
    setActive((a) => (a - 1 + frames.length) % frames.length);
    setTick((t) => t + 1);
  };

  const goNext = () => {
    advance();
  };

  const isRunning = playing && !hovering;

  useEffect(() => {
    if (!isRunning) return;
    const id = setInterval(advance, FRAME_MS);
    return () => clearInterval(id);
  }, [isRunning, advance]);

  const frame = frames[active];

  return (
    <section className="relative overflow-hidden bg-green px-[6%] py-20 text-cream lg:py-28">
      <span className="watermark select-none text-[280px] sm:text-[420px]" style={{ right: "-2%", bottom: "-24%" }} aria-hidden>
        &#10022;
      </span>

      <div className="relative mx-auto max-w-3xl">
        <p className="eyebrow on-dark mb-4">Forty-five years in pictures</p>
        <h2 className="text-3xl leading-tight sm:text-4xl">
          Memories of <em className="serif-italic text-gold">the Fund.</em>
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-cream/75">
          From annual scholarship ceremonies and committee meetings to the quiet small gatherings
          in between &mdash; a hand-curated archive of moments from across the years. Let the
          slideshow run on its own, or step through it at your own pace.
        </p>
      </div>

      <div
        className="relative mx-auto mt-12 max-w-5xl"
        onMouseEnter={() => setHovering(true)}
        onMouseLeave={() => setHovering(false)}
      >
        <div className="relative aspect-video w-full overflow-hidden bg-green-mid">
          {frames.map((f, i) => (
            <Image
              key={f.src}
              src={f.src}
              alt={f.caption}
              fill
              className="object-cover transition-all ease-out"
              style={{
                opacity: i === active ? 1 : 0,
                transform: i === active ? "scale(1)" : "scale(1.06)",
                transitionDuration: i === active ? "8000ms, 700ms" : "0ms, 700ms",
                transitionProperty: "transform, opacity",
              }}
              priority={i === 0}
            />
          ))}

          <div className="absolute inset-x-0 bottom-0 flex items-end justify-between gap-4 bg-linear-to-t from-ink/70 to-transparent p-5">
            <p className="serif-italic text-lg text-cream sm:text-xl">{frame.caption}</p>
            <span className="mono shrink-0 text-cream/60">
              {String(active + 1).padStart(2, "0")} / {String(frames.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        <div className="mt-4 flex items-center gap-4">
          <button
            type="button"
            onClick={goPrev}
            aria-label="Previous memory"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-cream/30 text-cream transition-colors hover:border-gold hover:text-gold"
          >
            &#8249;
          </button>
          <button
            type="button"
            onClick={goNext}
            aria-label="Next memory"
            className="flex h-10 w-10 shrink-0 items-center justify-center border border-cream/30 text-cream transition-colors hover:border-gold hover:text-gold"
          >
            &#8250;
          </button>

          <span className="relative h-px flex-1 overflow-hidden bg-cream/20">
            <span
              key={`${active}-${tick}-${isRunning}`}
              className="absolute inset-y-0 left-0 bg-gold"
              style={
                isRunning
                  ? { width: "100%", animation: `memoryfill ${FRAME_MS}ms linear forwards` }
                  : { width: "0%" }
              }
            />
          </span>

          <button
            type="button"
            onClick={() => setPlaying((p) => !p)}
            className="mono flex shrink-0 items-center gap-2.5 border border-cream/30 px-4 py-2.5 text-cream transition-colors hover:border-gold hover:text-gold"
          >
            <span aria-hidden>{playing ? "●" : "▶"}</span>
            {playing ? "Playing" : "Paused"}
          </button>
        </div>
      </div>

      <style>{`
        @keyframes memoryfill {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
