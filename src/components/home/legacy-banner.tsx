import Link from "next/link";

export function LegacyBanner() {
  return (
    <section className="px-[6%] pb-20">
      <div className="relative overflow-hidden rounded-sm bg-green px-8 py-16 text-cream sm:px-14">
        <span
          className="watermark select-none text-[280px] sm:text-[420px]"
          style={{ left: "-4%", top: "-30%" }}
          aria-hidden
        >
          45
        </span>
        <div className="relative grid gap-10 lg:grid-cols-[1.4fr_1fr] lg:items-center">
          <div>
            <p className="eyebrow on-dark mb-4">Our legacy</p>
            <h2 className="max-w-xl text-3xl leading-tight sm:text-4xl">
              How five hundred donors helped build a{" "}
              <em className="serif-italic text-gold">generation</em> of graduates.
            </h2>
            <p className="mt-5 max-w-lg leading-7 text-cream/75">
              A quiet look back at the milestones that brought us here — a story of
              community, consistency, and steadfast belief that education is the
              island&rsquo;s surest investment.
            </p>
          </div>
          <div className="border-t border-gold/30 pt-6 lg:border-l lg:border-t-0 lg:pl-10 lg:pt-0">
            <p className="serif-italic text-6xl text-gold sm:text-7xl">45</p>
            <p className="mono mt-2 text-cream/60">Years of impact</p>
            <Link href="/about" className="btn btn-cream mt-6">
              Read our story <span className="arrow">→</span>
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
