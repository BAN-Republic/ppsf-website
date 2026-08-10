const milestones = [
  "Batch of ’82 — First 12 scholars placed at Peradeniya",
  "1996 — Fund expands to include Arts and Commerce streams",
  "2007 — First performance-based laptop awards introduced",
  "2019 — Reached 500 active donors milestone",
  "2024 — 850th scholar welcomed into the Fund",
];

export function ArchiveMarquee() {
  return (
    <div className="overflow-hidden border-y border-hair bg-cream-2 py-5">
      <p className="eyebrow no-rule mb-3 px-[6%]">— From the archive —</p>
      <div className="flex overflow-hidden">
        <div className="marquee-track">
          {[0, 1].map((rep) => (
            <div key={rep} className="flex shrink-0 items-center gap-8 pr-8">
              {milestones.map((m, i) => (
                <span key={`${rep}-${i}`} className="serif-italic flex items-center gap-8 whitespace-nowrap text-lg text-ink-2">
                  {m}
                  <span className="text-gold">✦</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
