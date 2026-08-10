type Milestone = {
  year: string;
  title: string;
  body: string;
};

const milestones: Milestone[] = [
  {
    year: "1920",
    title: "Fr. Kuri is born",
    body: "Thomas Chingamparampil Kuriacose is born on 20 December 1920 in Quilon, Kerala — to a devout Catholic family.",
  },
  {
    year: "1954",
    title: "Ordained in Naples",
    body: "Fr. Kuri is ordained a priest of God on 11 July 1954, at the 17th-century Gesu Nova Church in Naples.",
  },
  {
    year: "1956",
    title: "Joins Aquinas",
    body: "Returns to Ceylon and is invited by Fr. Peter Pillai to lecture in History and Political Theory at Aquinas.",
  },
  {
    year: "1958–69",
    title: "Work camps in Uru-Udiandaluwa",
    body: "Through the Catholic Students Federation, Fr. Kuri runs holiday camps and six-month work camps in a flood-hit village — the ethic that would later become the Fund.",
  },
  {
    year: "1979",
    title: "The Fund is established",
    body: "On 15 November 1979 a constitution is drawn up for the Peter Pillai Scholarship Committee. Founders: Fr. Kuri (President), Devane (Secretary), Derek (Treasurer), Quintus, Nihal, Carl, Rohan.",
  },
  {
    year: "1981",
    title: "First two scholars",
    body: "Applications called. D. M. Wilathgamuwa (Peradeniya) and W. W. L. Keerthipala (Katubedda) — both engineering students — are awarded Rs. 300/month for four years. Both later complete PhDs abroad.",
  },
  {
    year: "1986",
    title: "A/L scholarships briefly",
    body: "With the Mahapola Scheme covering university students, the Fund pivots to award A/L scholarships to high-performing O/L students in need.",
  },
  {
    year: "1992",
    title: "Back to university awards",
    body: "A study finds A/L scholars often did not reach university. The Fund reverts to undergraduate scholarships, and establishes a library of textbooks lent long-term.",
  },
  {
    year: "2013",
    title: "Fr. Kuri passes",
    body: "Fr. Kuri passes peacefully in his sleep on 7 July 2013, at the Home for Senior Jesuits, Akkara Panaha, Negombo — having stepped down as President to become the Fund's Patron until the end.",
  },
  {
    year: "Today",
    title: "~300 scholars, 70 ongoing",
    body: "The Fund has supported around 300 students over its lifetime. Roughly 70 scholars are currently active, each receiving a monthly allowance of Rs. 2,500.",
  },
];

export function MilestonesTimeline() {
  return (
    <section className="px-[6%] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-4">A quiet history</p>
        <h2 className="text-3xl leading-tight text-ink sm:text-4xl">
          Milestones of <em className="serif-italic text-gold-deep">the Fund.</em>
        </h2>
      </div>

      <div className="mx-auto mt-14 max-w-6xl overflow-x-auto">
        <div className="flex min-w-max gap-8 border-t border-hair pt-8 lg:min-w-0 lg:grid lg:grid-cols-5 lg:gap-x-8 lg:gap-y-14">
          {milestones.map((m) => (
            <div key={m.year} className="w-64 shrink-0 lg:w-auto">
              <div className="relative pb-5">
                <span className="mono text-gold-deep">{m.year}</span>
                <div className="mt-3 h-px bg-hair" />
                <span className="absolute -bottom-[3.5px] left-0 h-2 w-2 rounded-full bg-gold" />
              </div>
              <h3 className="font-serif text-lg leading-snug text-ink">{m.title}</h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">{m.body}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
