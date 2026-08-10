"use client";

import Image from "next/image";
import { useState } from "react";

type LangCode = "en" | "si" | "ta";

const LANGS: { code: LangCode; label: string; name: string }[] = [
  { code: "en", label: "English", name: "English" },
  { code: "si", label: "සිංහල (Sinhala)", name: "Sinhala" },
  { code: "ta", label: "தமிழ் (Tamil)", name: "Tamil" },
];

export function EligibilityPoster() {
  const [lang, setLang] = useState<LangCode>("en");
  const current = LANGS.find((l) => l.code === lang) ?? LANGS[0];

  return (
    <section className="px-[6%] pb-16 pt-16 sm:pt-20">
      <div className="mx-auto max-w-5xl">
        <p className="eyebrow mb-4">Before you apply</p>
        <h2 className="max-w-2xl text-3xl text-ink sm:text-4xl">
          The 2025 <em className="serif-italic text-gold-deep">scholarship awards.</em>
        </h2>
        <p className="mt-5 max-w-2xl text-lg leading-8 text-ink-2">
          Everything you need to know about who the scholarships are for, the
          qualifications required, and how to apply — set out in our official
          notice below. Available in English, Sinhala and Tamil.
        </p>

        <div className="mt-8 flex flex-wrap gap-3">
          {LANGS.map((l) => (
            <button
              key={l.code}
              type="button"
              onClick={() => setLang(l.code)}
              aria-pressed={lang === l.code}
              className={`pill ${lang === l.code ? "active" : ""}`}
            >
              {l.label}
            </button>
          ))}
        </div>

        <div className="relative mt-10 overflow-hidden rounded-sm border border-hair bg-cream-2 shadow-[0_16px_48px_rgba(26,60,46,0.12)]">
          <Image
            src="/assets/selection-process-en.jpg"
            alt="Father Peter Pillai Memorial Scholarship Awards 2025 — for university students"
            width={1414}
            height={2000}
            className="mx-auto h-auto w-full max-w-2xl"
            priority
          />
          {lang !== "en" && (
            <div className="absolute inset-0 flex flex-col items-center justify-center gap-3 bg-green/95 px-8 text-center text-cream">
              <p className="eyebrow on-dark">{current.name} translation</p>
              <p className="max-w-md text-base leading-7 text-cream/85">
                This translation is being prepared and will be available
                shortly. Please refer to the English notice above in the
                meantime.
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
