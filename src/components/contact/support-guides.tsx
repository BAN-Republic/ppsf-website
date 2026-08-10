type Guide = {
  tag: string;
  title: string;
  body: string;
};

const guides: Guide[] = [
  {
    tag: "Guide 01",
    title: "Preparing your documents",
    body: "A plain-language checklist of what we need — transcripts, certificates, recommendation letters — and which formats we accept.",
  },
  {
    tag: "Guide 02",
    title: "Writing your statement",
    body: "Three pages of gentle advice on the one-page personal statement. No tricks, no buzzwords — just what helps the committee understand you.",
  },
  {
    tag: "Guide 03",
    title: "After you've applied",
    body: "What happens next, how we communicate, interview expectations, and when you can expect to hear back from the committee.",
  },
];

export function SupportGuides() {
  return (
    <section className="bg-cream-2 px-[6%] py-20">
      <div className="mb-10 max-w-2xl">
        <h2 className="text-3xl text-ink sm:text-4xl">Stuck somewhere specific?</h2>
        <p className="mt-4 leading-7 text-ink-2">
          If you&rsquo;re in the middle of an application and running into a
          particular wall, these quick-start guides often help before you need to
          email us.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-px overflow-hidden border border-hair bg-hair sm:grid-cols-3">
        {guides.map((guide) => (
          <div
            key={guide.tag}
            className="group flex flex-col bg-cream p-8 transition-colors hover:bg-cream-4"
          >
            <span className="mono text-gold-deep">{guide.tag}</span>
            <h3 className="mt-4 text-xl text-ink">{guide.title}</h3>
            <p className="mt-3 flex-1 text-sm leading-6 text-ink-2">{guide.body}</p>
            <span className="btn btn-link mt-6 w-fit cursor-default">
              Read the guide <span className="arrow">→</span>
            </span>
          </div>
        ))}
      </div>
    </section>
  );
}
