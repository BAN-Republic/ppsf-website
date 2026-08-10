const checklist = [
  "For students entering university for academic year 2025/2026",
  "Open to Science, Medicine and Management undergraduates",
  "Strong academic record & financial need both considered",
  "All work is volunteer-led — every rupee given reaches students",
];

const postSteps = [
  {
    n: "i.",
    title: "Print & complete",
    body: "Print the four-page form on A4 and fill in every section by hand. Question 17 — your reasons for applying — must be completed.",
  },
  {
    n: "ii.",
    title: "Attach documents",
    body: "Include certified copies of the documents listed below. Sign and date the declaration on page 4.",
  },
  {
    n: "iii.",
    title: "Post to the Secretary",
    body: "Send by registered post to the address opposite. Applications must arrive on or before 25 November 2025.",
  },
];

const documents = [
  "Certificate from the Principal of the school where A/L classes were followed — confirming extra-curricular activities, that A/L results were obtained at the first sitting, the “Z” score, and your district rank.",
  "Copy of the letter from the University Grants Commission confirming admission. (If unavailable at time of applying, please state so.)",
  "Copy of the letter of acceptance by the University for the academic year 2025/2026.",
];

export function ApplySplit() {
  return (
    <section className="px-[6%] pb-20">
      <div className="mx-auto grid max-w-6xl grid-cols-1 overflow-hidden rounded-sm border border-hair lg:grid-cols-2">
        {/* Left: intro */}
        <div className="bg-green px-8 py-14 text-cream sm:px-12 sm:py-16">
          <p className="eyebrow on-dark mb-5">
            Student section · University Scholarships 2025/2026
          </p>
          <h1 className="text-4xl leading-[1.1] sm:text-5xl">
            Take the first step{" "}
            <em className="serif-italic text-gold">toward your future.</em>
          </h1>
          <p className="mt-6 max-w-lg leading-8 text-cream/80">
            The PPMSF supports students from across Sri Lanka who display
            outstanding academic potential,{" "}
            <em className="serif-italic text-gold">
              after they have received their A/L results.
            </em>{" "}
            Download the application form, complete it carefully, and post it
            to our Honorary Secretary along with the required documents.
          </p>

          <ul className="mt-9 space-y-4">
            {checklist.map((item) => (
              <li key={item} className="flex gap-3 leading-7 text-cream/90">
                <span className="mt-1 shrink-0 text-gold">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <p className="mt-10 flex items-center gap-3 border-t border-gold/25 pt-6 text-sm text-cream/85">
            <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-gold" />
            Applications must reach us by 25 November 2025
          </p>
        </div>

        {/* Right: download + instructions */}
        <div className="bg-cream px-8 py-14 sm:px-12 sm:py-16">
          <p className="eyebrow mb-5">How to apply</p>
          <h3 className="text-3xl text-ink sm:text-4xl">
            Download. <em className="serif-italic text-gold-deep">Complete.</em> Post.
          </h3>
          <p className="mt-5 leading-7 text-ink-2">
            We don&rsquo;t accept online submissions — a posted application,
            with original signatures and supporting copies, helps us give
            every candidate the careful, personal attention this Fund has
            always insisted on.
          </p>

          {/* PDF download card */}
          <div className="mt-8 flex flex-wrap items-center gap-5 border border-hair bg-cream-2 p-6">
            <span className="flex h-14 w-12 shrink-0 items-center justify-center bg-green font-mono text-xs font-medium tracking-wide text-cream">
              PDF
            </span>
            <div className="min-w-[200px] flex-1">
              <p className="font-serif text-lg text-ink">
                PPSF Application Form — 2025/2026
              </p>
              <p className="mono mt-1 text-ink-3">
                4 pages · Print on A4 · Complete in pen
              </p>
            </div>
            <a
              href="/assets/PPSF-Application-Form-2025.pdf"
              download
              className="btn btn-gold"
            >
              Download form <span className="arrow">↓</span>
            </a>
          </div>

          {/* 3-step post instructions */}
          <ol className="mt-10 space-y-6">
            {postSteps.map((s) => (
              <li key={s.n} className="flex gap-4">
                <span className="serif-italic w-6 shrink-0 text-2xl text-gold-deep">
                  {s.n}
                </span>
                <div>
                  <p className="font-medium text-ink">{s.title}</p>
                  <p className="mt-1 text-sm leading-6 text-ink-2">{s.body}</p>
                </div>
              </li>
            ))}
          </ol>

          {/* Documents required */}
          <div className="mt-10 border-t border-hair pt-8">
            <p className="eyebrow no-rule mb-4">Documents required</p>
            <ul className="space-y-4">
              {documents.map((d) => (
                <li key={d} className="flex gap-3 text-sm leading-6 text-ink-2">
                  <span className="mt-1 shrink-0 text-gold-deep">✓</span>
                  <span>{d}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Post address block */}
          <div className="relative mt-10 overflow-hidden bg-green px-7 py-8 text-cream">
            <span
              className="watermark select-none text-[160px]"
              style={{ right: "-6%", top: "-24%", left: "auto" }}
              aria-hidden
            >
              ✉
            </span>
            <div className="relative">
              <p className="eyebrow on-dark mb-4">Post to</p>
              <p className="font-serif text-lg leading-8">
                The Hon. Secretary
                <br />
                Father Peter Pillai Memorial
                <br />
                Scholarship Fund
                <br />
                163/21, Nawala Road, Narahempita
                <br />
                Colombo 5
              </p>
              <p className="mono mt-5 text-gold">
                On or before 25 November 2025
              </p>
              <p className="mt-3 text-sm text-cream/80">
                Queries:{" "}
                <a
                  href="mailto:fppmsf@gmail.com"
                  className="text-gold underline underline-offset-2"
                >
                  fppmsf@gmail.com
                </a>
              </p>
              <p className="mt-5 border-t border-gold/25 pt-4 text-xs leading-6 text-cream/70">
                Incorrect, withheld, or incomplete information results in
                automatic disqualification. Please complete every section
                truthfully.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
