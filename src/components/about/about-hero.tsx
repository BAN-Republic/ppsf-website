export function AboutHero() {
  return (
    <section className="relative overflow-hidden bg-green px-[6%] py-20 text-cream sm:py-28">
      <span
        className="watermark select-none text-[240px] sm:text-[440px]"
        style={{ right: "-6%", top: "-16%" }}
        aria-hidden
      >
        1979
      </span>
      <div className="relative mx-auto max-w-3xl">
        <p className="eyebrow on-dark mb-6">About the Peter Pillai Memorial Scholarship Fund</p>
        <h1 className="text-4xl leading-[1.1] sm:text-5xl lg:text-6xl">
          A <em className="serif-italic text-gold">quiet investment</em> in the island&rsquo;s
          brightest minds.
        </h1>
        <p className="serif-italic mt-5 text-lg text-cream/80">Forty years on &hellip;</p>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-cream/75">
          What is the work and purpose that draws together a group of people committed to
          reaching out to deserving young people pursuing higher studies? Here &mdash; in our own
          words &mdash; is the why, what, who, how, and where of the Peter Pillai Memorial
          Scholarship Fund.
        </p>
      </div>
    </section>
  );
}
