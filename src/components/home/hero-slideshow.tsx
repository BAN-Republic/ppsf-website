"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type Slide = {
  eyebrow: string;
  title: React.ReactNode;
  sub: string;
  cap: string;
  capBy: string;
  readLabel: string;
  readHref: string;
};

const slides: Slide[] = [
  {
    eyebrow: "Story № 142 · Impact",
    title: (
      <>A <em className="serif-italic text-gold">quiet</em> investment in the island&rsquo;s brightest minds.</>
    ),
    sub: "Forty-five years on, PPSF still believes the same thing it did in 1979 — that no A/L scholar should be lost to circumstance.",
    cap: "Education was the ladder that lifted my family. I give so others may climb it too.",
    capBy: "Mr. K. Perera, donor since 1979",
    readLabel: "Read articles",
    readHref: "/articles",
  },
  {
    eyebrow: "Story № 141 · Scholars",
    title: (
      <>Where <em className="serif-italic text-gold">study</em> becomes a quiet daily ritual.</>
    ),
    sub: "Meet the 45 students of the 2026 intake — drawn from every district, studying everything from medicine to literature.",
    cap: "The library at 6 a.m. is where I found out who I really wanted to become.",
    capBy: "Sahani, scholar · Faculty of Science",
    readLabel: "Read articles",
    readHref: "/articles",
  },
  {
    eyebrow: "Story № 140 · Graduations",
    title: <>And then, four years later — they walk.</>,
    sub: "In 2025, 38 PPSF scholars graduated. The Fund quietly attended each ceremony, as it has done for forty-five years.",
    cap: "My family had never been to a graduation. Now they have been to mine.",
    capBy: "Tharindu, scholar · batch of &lsquo;21",
    readLabel: "Read articles",
    readHref: "/articles",
  },
  {
    eyebrow: "Story № 139 · Mentoring",
    title: (
      <>A second voice in the <em className="serif-italic text-gold">room.</em></>
    ),
    sub: "Every PPSF scholar is paired with a mentor. Someone who answers the phone — for four years, and often for many more.",
    cap: "I still call my mentor before any big decision. It has been twelve years.",
    capBy: "Dr. P. Weerasinghe, alumna & donor",
    readLabel: "Read articles",
    readHref: "/articles",
  },
  {
    eyebrow: "From the Journal · Wellbeing",
    title: (
      <>What the world&rsquo;s longest study of <em className="serif-italic text-gold">happiness</em> teaches us.</>
    ),
    sub: "Eight decades of Harvard research point to one quiet truth — the quality of your relationships shapes the quality of your life.",
    cap: "Your time at university isn't just about what you learn — it's about who you grow with.",
    capBy: "From the article",
    readLabel: "Read the article",
    readHref: "/articles#article-happiness",
  },
  {
    eyebrow: "From the Journal · The founders",
    title: (
      <>A vision inspired by <em className="serif-italic text-gold">love.</em></>
    ),
    sub: "How the Fund began — in the words of one of its founders, who studied under Fr. Pillai and gave back, in gratitude, to the next generation.",
    cap: "We must have been morally stirred to give back something meaningful to the future generations.",
    capBy: "From a founder's note",
    readLabel: "Read the story",
    readHref: "/about",
  },
];

const SLIDE_MS = 6000;

export function HeroSlideshow() {
  const [active, setActive] = useState(2);
  const [tick, setTick] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setActive((a) => (a + 1) % slides.length);
      setTick((t) => t + 1);
    }, SLIDE_MS);
    return () => clearInterval(id);
  }, []);

  const slide = slides[active];

  return (
    <section className="relative isolate flex min-h-[70vh] flex-col justify-end overflow-hidden bg-green text-cream sm:min-h-[86vh]">
      {slides.map((s, i) => (
        <div
          key={i}
          className="absolute inset-0 transition-opacity duration-[1400ms] ease-in-out"
          style={{
            opacity: i === active ? 1 : 0,
            background:
              i % 2 === 0
                ? "radial-gradient(circle at 30% 20%, rgba(200,168,75,0.25), transparent 55%), radial-gradient(circle at 80% 80%, rgba(74,124,95,0.4), transparent 60%), #1a3c2e"
                : "radial-gradient(circle at 70% 30%, rgba(217,190,107,0.22), transparent 55%), radial-gradient(circle at 20% 85%, rgba(45,90,66,0.5), transparent 60%), #1a3c2e",
          }}
        >
          <div
            key={`${i}-${i === active ? tick : "static"}`}
            className="absolute inset-0"
            style={{
              transform: i === active ? "scale(1.12)" : "scale(1)",
              transition: "transform 12s ease-out",
            }}
          />
        </div>
      ))}

      <div className="relative flex items-center justify-between px-[6%] pt-6 text-xs">
        <span className="eyebrow on-dark no-rule">— Featured · Stories &amp; articles —</span>
        <div className="hidden items-center gap-3 sm:flex">
          <span className="mono text-cream/60">
            {String(active + 1).padStart(2, "0")} / {String(slides.length).padStart(2, "0")}
          </span>
          <span className="relative h-px w-16 overflow-hidden bg-cream/20">
            <span
              key={`${active}-${tick}`}
              className="absolute inset-y-0 left-0 bg-gold"
              style={{ width: "100%", animation: `fillbar ${SLIDE_MS}ms linear forwards` }}
            />
          </span>
        </div>
      </div>

      <div className="relative grid gap-10 px-[6%] pb-16 pt-10 lg:grid-cols-[1.4fr_1fr] lg:items-end">
        <div className="max-w-2xl space-y-6">
          <p className="mono text-gold">{slide.eyebrow}</p>
          <h1 className="text-4xl leading-[1.08] sm:text-5xl lg:text-6xl">{slide.title}</h1>
          <p className="max-w-xl text-lg leading-8 text-cream/80">{slide.sub}</p>
          <div className="flex flex-wrap gap-4 pt-2">
            <Link href="/apply" className="btn btn-cream">
              Apply for a scholarship <span className="arrow">→</span>
            </Link>
            <Link href={slide.readHref} className="btn btn-outline-light">
              {slide.readLabel}
            </Link>
          </div>
        </div>

        <div className="border-t border-gold/40 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
          <p className="serif-italic text-xl leading-8 text-cream/90">&ldquo;{slide.cap}&rdquo;</p>
          <p className="mono mt-4 text-cream/50">{slide.capBy}</p>
        </div>
      </div>

      <div className="relative hidden items-center gap-3 px-[6%] pb-8 sm:flex">
        <span className="scroll-cue-line block h-8 w-px bg-gold" />
        <span className="mono text-cream/50">Scroll</span>
      </div>

      <style>{`
        @keyframes fillbar {
          from { transform: translateX(-100%); }
          to { transform: translateX(0); }
        }
      `}</style>
    </section>
  );
}
