type ReflectQuestion = {
  q: string;
  ex?: string;
};

const reflectQuestions: ReflectQuestion[] = [
  {
    q: "What am I proud of this term?",
    ex: "(e.g. surviving a tough course, improving attendance, making a new friend, passing a hard exam.)",
  },
  {
    q: "What drained my energy?",
    ex: "(e.g. a subject you hated, a routine that didn't work, a habit you kept slipping into.)",
  },
  {
    q: "What lit me up?",
    ex: "(e.g. a class you enjoyed, a project that felt meaningful, a skill you discovered.)",
  },
  { q: "What did I learn about myself?" },
];

const values = [
  { name: "Growth.", body: "I want to learn, level up, and challenge myself." },
  { name: "Balance.", body: "I want healthier routines." },
  { name: "Connection.", body: "I want better friendships and support systems." },
  { name: "Purpose.", body: "I want to feel my work matters." },
  { name: "Creativity.", body: "I want more self-expression." },
  { name: "Independence.", body: "I want to manage my life with confidence." },
  { name: "Stability.", body: "I want structure and predictability." },
  { name: "Impact.", body: "I want to contribute to something meaningful." },
];

const alignItems = [
  { value: "Growth", body: "take one challenging subject, or join a skills workshop." },
  { value: "Balance", body: "redesign your weekly schedule with protected rest time." },
  {
    value: "Creativity",
    body: "choose electives or projects that let you create rather than memorise.",
  },
  { value: "Impact", body: "volunteer, explore real-world problems, or join a cause." },
  {
    value: "Connection",
    body: "join a club, form a small study group, or ask more questions in class.",
  },
];

const bigWordTriads = [
  "Confident. Focused. Connected.",
  "Creative. Curious. Brave.",
  "Steady. Disciplined. Energised.",
];

const nextStepActions = [
  "10 minutes of spaced revision each evening.",
  "Attend one club meeting.",
  "Create weekly routines on Sunday nights.",
  "Do one act of courage — email a lecturer, ask a question, join a project.",
];

export function StudentSuccess() {
  return (
    <section className="px-[6%] py-20">
      <div className="mx-auto max-w-5xl">
        <div className="mb-14 max-w-2xl">
          <p className="eyebrow mb-3">Beyond the scholarship</p>
          <h2 className="text-3xl text-ink sm:text-4xl">
            Student success &amp; <em className="serif-italic text-gold-deep">personal development.</em>
          </h2>
          <p className="mt-5 leading-8 text-ink-2">
            We care about far more than grades. Alongside financial support
            and mentoring, we share quiet, practical guides with our
            scholars — tools for studying well, growing as a person, and
            looking after yourself through the ups and downs of university
            life.
          </p>
        </div>

        <article className="rounded-sm border border-hair bg-cream-2/50 p-8 sm:p-12 lg:p-16">
          <p className="mono text-ink-3">
            Student reflections · Issue 01 · Winter 2025 · ~7 min read
          </p>
          <h3 className="mt-4 max-w-2xl text-3xl leading-tight text-ink sm:text-4xl">
            A Student&rsquo;s Guide to{" "}
            <em className="serif-italic text-gold-deep">Taking Stock</em> at
            the End of a Semester.
          </h3>
          <p className="serif-italic mt-5 max-w-2xl text-lg leading-8 text-ink-2">
            A quiet 20-minute exercise for the natural pause point between
            terms — to look back, reconnect with your values, and step into
            the next term with more clarity and confidence.
          </p>

          <div className="prose-body mt-10 max-w-2xl">
            <p className="drop-cap serif-italic text-lg leading-8 text-ink-2">
              &ldquo;The end of a semester is a natural pause point. Classes
              slow down, exams finish, campuses empty, and life gets just
              quiet enough for you to wonder: &lsquo;Where am I&hellip;
              really? And where do I want to go next?&rsquo;&rdquo;
            </p>
            <p className="mt-6 leading-8 text-ink-2">
              Take some time out to pause, look back on the term, reconnect
              with your values, and step into the next term with more clarity
              and confidence. Find a quiet place, put your phone off, and
              give yourself permission to take a deep breath and be fully
              present for the next 20–30 minutes.
            </p>

            {/* 1. Reflect on this term */}
            <h4 className="mt-14 text-2xl text-ink">1. Reflect on this term</h4>
            <p className="mt-3 leading-7 text-ink-2">
              Use these questions to look back on the term that just
              finished.
            </p>
            <ul className="mt-6 space-y-5">
              {reflectQuestions.map((r) => (
                <li key={r.q} className="border-l-2 border-gold/50 pl-5">
                  <p className="font-medium text-ink">{r.q}</p>
                  {r.ex && (
                    <p className="serif-italic mt-1 text-ink-3">{r.ex}</p>
                  )}
                </li>
              ))}
            </ul>

            {/* 2. Clarify what matters now */}
            <h4 className="mt-14 text-2xl text-ink">2. Clarify what matters now</h4>
            <p className="mt-3 leading-7 text-ink-2">
              Use the values below to think about what matters most to you
              for the next term or season. Circle or highlight three; these
              become your compass points.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
              {values.map((v) => (
                <div
                  key={v.name}
                  className="rounded-sm border border-hair bg-cream px-5 py-4"
                >
                  <p className="font-medium text-ink">
                    <span className="text-gold-deep">{v.name}</span>
                  </p>
                  <p className="mt-1 text-sm leading-6 text-ink-2">{v.body}</p>
                </div>
              ))}
            </div>

            {/* 3. Align your studies with your values */}
            <h4 className="mt-14 text-2xl text-ink">
              3. Align your studies with your values
            </h4>
            <p className="mt-3 leading-7 text-ink-2">
              Now ask: &ldquo;How can my academic choices next term reflect
              the values I just circled?&rdquo;
            </p>
            <ul className="mt-6 space-y-3">
              {alignItems.map((a) => (
                <li key={a.value} className="flex gap-3 leading-7 text-ink-2">
                  <span className="mt-1 shrink-0 text-gold-deep">→</span>
                  <span>
                    If you value <strong className="text-ink">{a.value}</strong>{" "}
                    — {a.body}
                  </span>
                </li>
              ))}
            </ul>

            {/* 4. Choose your 'three big words' */}
            <h4 className="mt-14 text-2xl text-ink">
              4. Choose your &lsquo;three big words&rsquo;
            </h4>
            <p className="mt-3 leading-7 text-ink-2">
              Pick three words that describe how you want to feel in the next
              phase of your studies.
            </p>
            <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-3">
              {bigWordTriads.map((triad) => (
                <div
                  key={triad}
                  className="rounded-sm border border-hair bg-green px-5 py-6 text-center"
                >
                  <p className="serif-italic text-xl leading-8 text-gold">
                    {triad}
                  </p>
                </div>
              ))}
            </div>
            <p className="mt-6 leading-7 text-ink-2">
              Put them somewhere you will see daily — lock screen, journal,
              laptop wallpaper — so they become a quiet theme for your days.
            </p>

            {/* 5. Set 'tiny, transformative' next-step actions */}
            <h4 className="mt-14 text-2xl text-ink">
              5. Set &lsquo;tiny, transformative&rsquo; next-step actions
            </h4>
            <p className="mt-3 leading-7 text-ink-2">
              Skip huge resolutions. Instead, choose three small actions for
              the first month of the new term that fit your values and big
              words.
            </p>
            <ul className="mt-6 space-y-3">
              {nextStepActions.map((step) => (
                <li key={step} className="flex gap-3 leading-7 text-ink-2">
                  <span className="mt-1 shrink-0 text-gold-deep">✓</span>
                  <span>{step}</span>
                </li>
              ))}
            </ul>

            {/* Closing box */}
            <div className="mt-14 border-t border-b border-gold/40 py-8">
              <p className="serif-italic text-xl leading-8 text-ink">
                Use the natural pause at the end of each term to breathe,
                reset, and realign — so that you are not just moving
                forward, but moving forward on purpose.
              </p>
            </div>
          </div>
        </article>
      </div>
    </section>
  );
}
