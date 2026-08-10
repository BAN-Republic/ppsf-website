import Image from "next/image";

export function ArticleHappiness() {
  return (
    <article id="article-happiness" className="scroll-mt-24 px-[6%] py-16 lg:py-24">
      <div className="mx-auto max-w-3xl">
        <p className="mono text-ink-3">Wellbeing · Spring 2026 · ~6 min read</p>
        <h1 className="mt-4 text-4xl leading-[1.1] text-ink sm:text-5xl">
          What the World&rsquo;s Longest Study of Happiness{" "}
          <em className="serif-italic text-gold-deep">Teaches Us.</em>
        </h1>
        <p className="mt-6 text-lg leading-8 text-ink-2 sm:text-xl">
          What if scientists could follow people&rsquo;s lives for 80+ years to find
          out what really makes life worth living? That&rsquo;s exactly what the
          Harvard Study of Adult Development has done — tracking health, happiness
          and life experience since 1938.
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-5xl">
        <div className="relative aspect-video w-full overflow-hidden bg-cream-3 sm:aspect-21/9">
          <Image
            src="/assets/stock-library.jpg"
            alt="A library of books"
            fill
            className="object-cover"
          />
        </div>
        <p className="mono mt-3 text-ink-3">
          Knowledge endures — but it is the people we share it with that make a
          life.
        </p>
      </div>

      <div className="mx-auto mt-12 max-w-2xl space-y-6 text-lg leading-8 text-ink-2">
        <p className="drop-cap italic text-xl leading-9 text-ink-2">
          Professors Robert Waldinger and Marc Schulz share the biggest lesson
          from this incredible journey: the quality of your relationships shapes
          the quality of your life.
        </p>

        <p>
          Across decades of data, interviews, and health checks, one thing
          stands out again and again: people who nurture deep, meaningful
          connections — with friends, family, classmates, mentors — tend to be
          happier, healthier, and more resilient. But remember, it&rsquo;s not
          about how many friends you have, or how many WhatsApp groups you&rsquo;re
          in. It&rsquo;s about how present, supportive, and real those connections
          are.
        </p>

        <p>
          In university, it&rsquo;s easy to get caught in productivity loops:
          study more, crush goals, chase achievements. But what if the thing
          that actually makes your life richer isn&rsquo;t just the achievements —
          it&rsquo;s the people you share your journey with?
        </p>

        <h3 className="pt-4 text-2xl text-ink">Relationships boost happiness</h3>
        <p>
          Laughing with friends at the open canteen while sharing a tea or a
          bath packet — these moments aren&rsquo;t distractions. They&rsquo;re fuel
          for your wellbeing.
        </p>

        <h3 className="pt-4 text-2xl text-ink">
          Deep bonds help you handle pressure
        </h3>
        <p>
          Stress, exams, uncertainty — they&rsquo;re part of university life.
          Strong relationships give you emotional support and stability when
          things get tough.
        </p>

        <h3 className="pt-4 text-2xl text-ink">You grow through connection</h3>
        <p>
          People push you, challenge you, inspire you — and that growth becomes
          part of who you are. This is personal development you don&rsquo;t get
          from textbooks alone.
        </p>

        <blockquote className="my-10 border-y border-gold/40 py-8 text-center">
          <p className="serif-italic text-2xl leading-snug text-green sm:text-3xl">
            &ldquo;Your time at university isn&rsquo;t just about what you learn —
            it&rsquo;s about who you grow with.&rdquo;
          </p>
        </blockquote>

        <p>
          Deep, meaningful relationships are one of the best predictors of
          happiness and wellbeing — now and in the decades ahead. This isn&rsquo;t
          just what the Harvard study tells us; it&rsquo;s also what the Peter
          Pillai Scholarship Fund has found through years of friendships and
          mentoring.
        </p>

        <div className="mt-4 border-l-2 border-gold bg-cream-2 px-6 py-6">
          <p className="text-ink-2">
            Most of the founders of this Fund were university friends — just
            like you. That is why the Fund prioritises mentoring: because in
            the end, meaningful connections, not grades or awards, are what
            make life truly fulfilling.
          </p>
        </div>
      </div>
    </article>
  );
}
