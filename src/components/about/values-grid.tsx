type Question = {
  q: string;
  title: React.ReactNode;
  body: string;
};

const questions: Question[] = [
  {
    q: "Why?",
    title: (
      <>
        In <em className="serif-italic text-gold-deep">memory</em> of Fr. Pillai.
      </>
    ),
    body: "The PPMSF was set up in memory of Rev. Fr. Peter Alcatara Pillai, OMI — founder and first Rector of Aquinas University College and former Rector of St. Joseph's College, Colombo — as a tribute to his creed and his work. The Fund is an approved charity.",
  },
  {
    q: "What?",
    title: (
      <>
        Support for <em className="serif-italic text-gold-deep">deserving</em> students.
      </>
    ),
    body: "For over 45 years we have offered financial and other forms of assistance to students from across Sri Lanka who display outstanding academic potential, but hail from economically disadvantaged backgrounds and difficult personal or family circumstances. All income from donations, sponsorships, investment interest, and fundraisers is channelled and disbursed for their benefit.",
  },
  {
    q: "Who?",
    title: (
      <>
        Started by <em className="serif-italic text-gold-deep">Fr. Kuriacose.</em>
      </>
    ),
    body: "The Fund was started by Fr. Kuriacose, who taught at Aquinas in Fr. Pillai's time, together with a group of graduates of Aquinas College, St. Joseph's College, and participants from the university in community service projects. Today, several children of the original members have taken on the reins, while members continue to support from around the world.",
  },
  {
    q: "How?",
    title: (
      <>
        A careful, <em className="serif-italic text-gold-deep">personal</em> hand.
      </>
    ),
    body: "After a lengthy and intense annual selection process, the Selection Committee chooses the most deserving students. We then share the task of mentoring them, disbursing a monthly stipend, offering laptops where possible, lending a listening ear, and following each scholar's progress through the years.",
  },
  {
    q: "Where?",
    title: (
      <>
        In members&rsquo; <em className="serif-italic text-gold-deep">own homes.</em>
      </>
    ),
    body: "All managerial work is carried out at the members' own expense — in their homes and offices — so that every rupee given may reach the students. An annual ceremony is held at an office or hall, where new scholarship holders are awarded and we meet them and their parents in person.",
  },
];

export function ValuesGrid() {
  return (
    <section className="border-t border-hair bg-cream-2 px-[6%] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl text-center">
        <p className="eyebrow mx-auto mb-4 justify-center">The work, explained</p>
        <h2 className="text-3xl leading-tight text-ink sm:text-4xl">
          The work, in <em className="serif-italic text-gold-deep">five questions.</em>
        </h2>
        <p className="mt-5 text-lg leading-8 text-ink-2">
          An overview of the work and purpose that draws together a group of people committed to
          reaching out to deserving young people pursuing higher studies &mdash; told in the five
          questions friends of the Fund most often ask.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-8 border-t border-hair pt-10 sm:grid-cols-2 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-hair">
        {questions.map((item) => (
          <div key={item.q} className="lg:px-6 lg:first:pl-0 lg:last:pr-0">
            <p className="mono text-gold-deep">{item.q}</p>
            <h3 className="mt-3 text-xl leading-snug text-ink">{item.title}</h3>
            <p className="mt-3 text-sm leading-6 text-ink-2">{item.body}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
