type Step = {
  n: string;
  title: string;
  body: string;
  duration: string;
};

const steps: Step[] = [
  {
    n: "i.",
    title: "Form arrives by post",
    body: "Your completed form and supporting documents reach the Hon. Secretary by 25 November.",
    duration: "By 25 Nov 2025",
  },
  {
    n: "ii.",
    title: "Selection committee reviews",
    body: "Each application is read carefully by the Selection Committee — academics, finances, and personal circumstances all weighed together.",
    duration: "Several weeks",
  },
  {
    n: "iii.",
    title: "Interview",
    body: "Shortlisted candidates are invited to an interview. If far away, this can be by WhatsApp video, Zoom, or telephone.",
    duration: "By appointment",
  },
  {
    n: "iv.",
    title: "Award & mentoring begin",
    body: "Selected scholars are welcomed at the annual ceremony with their parents, paired with a mentor, and begin receiving the monthly stipend.",
    duration: "Annual ceremony",
  },
];

export function ProcessSteps() {
  return (
    <section className="px-[6%] py-20">
      <div className="mx-auto max-w-6xl">
        <div className="mb-0 flex flex-wrap items-end justify-between gap-4 border-b border-hair pb-8">
          <div>
            <p className="eyebrow mb-3">The process</p>
            <h2 className="text-3xl text-ink sm:text-4xl">
              What happens after <em className="serif-italic text-gold-deep">you apply?</em>
            </h2>
          </div>
          <p className="mono text-ink-3">Average total time: 3–4 weeks</p>
        </div>

        <div className="grid grid-cols-1 border-t border-l border-hair sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((s) => (
            <div key={s.n} className="border-r border-b border-hair p-7 sm:p-8">
              <p className="serif-italic text-3xl text-gold-deep">{s.n}</p>
              <h3 className="mt-4 text-lg leading-snug text-ink">{s.title}</h3>
              <p className="mt-3 text-sm leading-6 text-ink-2">{s.body}</p>
              <p className="mono mt-6 text-ink-3">{s.duration}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
