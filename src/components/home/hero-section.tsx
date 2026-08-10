import Link from "next/link";

const stats = [
  { value: "850+", label: "Students supported" },
  { value: "500+", label: "Active donors" },
  { value: "45", label: "Years of impact" },
];

export function HeroSection() {
  return (
    <section className="px-[6%] py-20 lg:py-28">
      <div className="mx-auto max-w-4xl">
        <div className="mb-6 flex items-center justify-between text-xs text-ink-3">
          <span className="mono">№ 01 — Home</span>
          <span className="mono">Volume XLV · Spring 2026</span>
        </div>
        <h2 className="text-4xl leading-[1.1] text-ink sm:text-5xl">
          Turning <em className="serif-italic text-gold-deep">potential</em> into purpose.
        </h2>
        <p className="serif-italic mt-3 text-lg text-ink-2">
          A scholarship fund for Sri Lanka&rsquo;s A/L-qualified students — since 1979.
        </p>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-ink-2">
          For forty-five years, PPSF has quietly connected generous benefactors with
          deserving students — funding the island&rsquo;s brightest minds through
          university, mentoring them into their first careers, and shaping a
          generation of quiet leaders.
        </p>
        <div className="mt-8 flex flex-wrap gap-4">
          <Link href="/apply" className="btn btn-primary">
            Apply for a scholarship <span className="arrow">→</span>
          </Link>
          <Link href="/articles" className="btn btn-outline">
            Read articles
          </Link>
        </div>

        <div className="mt-14 grid grid-cols-1 gap-6 border-t border-hair pt-10 sm:grid-cols-3">
          {stats.map((stat) => (
            <div key={stat.label}>
              <p className="font-serif text-4xl text-green">{stat.value}</p>
              <p className="mono mt-2 text-ink-3">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
