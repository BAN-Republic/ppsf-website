const facts: { label: string; value: string }[] = [
  { label: "In memory of", value: "Fr. Peter A. Pillai, OMI" },
  { label: "Founded by", value: "Fr. T. C. Kuriacose, SJ" },
  { label: "Constitution", value: "15 November 1979" },
  { label: "Scholars to date", value: "~300 students" },
  { label: "Currently active", value: "~70 ongoing scholars" },
  { label: "Monthly stipend", value: "Rs. 2,500" },
  { label: "Disciplines", value: "Science, Medicine, Management" },
  { label: "Status", value: "Approved charity" },
];

export function FoundingStory() {
  return (
    <section className="px-[6%] py-20 lg:py-28">
      <div className="mx-auto grid max-w-6xl gap-14 lg:grid-cols-[320px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <p className="eyebrow mb-4">Fund at a glance</p>
          <dl className="divide-y divide-hair border-y border-hair">
            {facts.map((fact) => (
              <div key={fact.label} className="flex items-baseline justify-between gap-4 py-3.5">
                <dt className="mono text-ink-3">{fact.label}</dt>
                <dd className="text-right font-serif text-ink">{fact.value}</dd>
              </div>
            ))}
          </dl>
        </aside>

        <div className="max-w-2xl">
          <p className="eyebrow mb-4">The founding</p>
          <h2 className="text-3xl leading-tight text-ink sm:text-4xl">
            A vision inspired by <em className="serif-italic text-gold-deep">love.</em>
          </h2>
          <p className="serif-italic mt-4 text-lg leading-8 text-ink-2">
            How the Fund began, in the words of one of its founders.
          </p>

          <div className="drop-cap mt-8 space-y-6 text-lg leading-8 text-ink-2">
            <p>
              The great man, Fr. Peter Pillai, was appointed Rector of St. Joseph&rsquo;s College
              only a few years before I was admitted in 1948. A man held in awe, and respected for
              his very Christian ways of concern and love for his students and staff, he guided
              St. Joseph&rsquo;s with a passion only a few possessed. Under his rectorship, the
              whole of SJC &mdash; <em className="serif-italic text-gold-deep">in scientia et
              virtute</em>, in knowledge and virtue &mdash; came alive.
            </p>
            <p>
              My entire schooling was under his rectorship, and when he left to be Rector of
              Aquinas University, I seemed to follow him there &mdash; to the institution he
              founded. Most of the founders of the PPMSF had the good fortune of studying and
              qualifying under his guiding hand.
            </p>

            <blockquote className="border-y border-gold/40 py-6">
              <p className="serif-italic text-xl leading-8 text-ink">
                &ldquo;Aquinas is where we all encountered Fr. Pillai&rsquo;s prot&eacute;g&eacute;
                &mdash; that one-in-a-million man, Fr. T. C. Kuriacose. Kuri was our
                guru.&rdquo;
              </p>
              <p className="mono mt-4 text-ink-3">From a founding member&rsquo;s note</p>
            </blockquote>

            <p>
              Kuri was the driving force behind the scholarship concept. His vision for training
              us for life&rsquo;s journey was invaluable. Thanks be to Fr. Peter Pillai and Fr.
              Kuri, we all qualified &mdash; and I can&rsquo;t think of any of us who didn&rsquo;t
              go on to find reasonable employment.
            </p>
            <p>
              Fr. Pillai&rsquo;s words, under the auspices of the Catholic Students Society &mdash;
              the work camps in particular &mdash; moulded us into socially conscious citizens. We
              would go into an underdeveloped village and live with its people, two weeks at a
              time, eating the same food and doing the work necessary to develop the village road
              and such other things.
            </p>
            <p>
              We must have been morally stirred to give back, in gratitude, something meaningful
              to the future generations &mdash; and thus the Scholarship Fund saw its beginnings.
            </p>

            <h3 className="pt-4 text-2xl text-ink">From Uru-Udiandaluwa to a scholarship.</h3>

            <p>
              For six or seven years, through the long vacation, we ran camps in
              Uru-Udiandaluwa &mdash; a village four miles off the Chilaw&ndash;Kurunegala road,
              flood-hit in 1958. We slept on the floor of the school hall. We cleared roads,
              helped lay out a cemetery, played with the kids, and walked two miles to the Dedura
              oya for a bath each afternoon. After dinner came the rosary, the gospel discussion,
              the meeting &mdash; sometimes well past midnight.
            </p>
            <p>
              About fifteen years after we had finished university, a few of us went back. The
              villagers garlanded Fr. Kuri at the school gate and led him in procession to the
              hall. We promised to send a sewing machine; we wrote letters that went unanswered.
              Fr. Kuri then channelled our energy elsewhere: he had been quietly helping a few
              bright, poor students through university and suggested we set up a Fund in memory
              of Fr. Pillai. At a meeting held on the{" "}
              <strong className="font-semibold text-ink">15th of November 1979</strong>, a
              constitution was drawn up. The first committee was Fr. Kuri as President, Devane as
              Secretary, Derek as Treasurer, and Quintus, Nihal, Carl and Rohan.
            </p>

            <blockquote className="border-y border-gold/40 py-6">
              <p className="serif-italic text-xl leading-8 text-ink">
                &ldquo;You know Derek how precious this &lsquo;project&rsquo; is to me. I have
                always wanted to do something to perpetuate the memory of one who has done so much
                &mdash; not only to me personally, but to hundreds of young men and women who have
                gone through SJC and Aquinas.&rdquo;
              </p>
              <p className="mono mt-4 text-ink-3">
                Fr. Kuri, in a letter from Denver, Colorado &middot; 1980
              </p>
            </blockquote>

            <p>
              Applications were called for in 1981. Mr. D. M. Wilathgamuwa of Colombo, reading
              engineering at Peradeniya, and Mr. W. W. L. Keerthipala of Mathugama, reading
              engineering at Katubedda, became our first two scholars. Each received Rs. 300 a
              month for four years. Both went on to brilliant university careers; both later
              completed PhDs abroad.
            </p>
            <p>
              The work has evolved since. In 1986 we tried A/L scholarships when the Mahapola
              scheme covered university students; in 1992 we reverted to undergraduate awards
              after finding many A/L scholars never reached university. We established a textbook
              library that lent volumes to scholars long-term, and provided medical students with
              stethoscopes through generous donors. Fr. Kuri eventually stepped down as President
              to become the Fund&rsquo;s Patron &mdash; a role he held until his passing in 2013.
              To date we have given scholarships to around 300 students; about 70 ongoing scholars
              receive a monthly allowance of Rs. 2,500.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
