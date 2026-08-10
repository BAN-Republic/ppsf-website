import { PhotoPending } from "./photo-pending";

export function ArticleMentoring() {
  return (
    <article
      id="article-mentoring"
      className="scroll-mt-24 border-t border-hair px-[6%] py-16 lg:py-24"
    >
      <div className="mx-auto max-w-3xl">
        <p className="mono text-ink-3">
          Mentoring · A tradition of the Fund · ~5 min read
        </p>
        <h1 className="mt-4 text-4xl leading-[1.1] text-ink sm:text-5xl">
          The second voice <em className="serif-italic text-gold-deep">in the room.</em>
        </h1>
        <p className="mt-6 text-lg leading-8 text-ink-2 sm:text-xl">
          Every PPSF scholar is paired with a mentor who supports them and
          keeps in contact for four years — and often for many more. Derek De
          Silva Wijeyeratne writes about the pleasurable duty of mentoring.
        </p>
        <p className="mono mt-4 text-ink-3">
          By Derek De Silva Wijeyeratne
        </p>
      </div>

      <div className="mx-auto mt-10 max-w-5xl">
        <PhotoPending
          label="Photograph to follow"
          caption="A picture of mentor and mentee will appear here soon."
          className="aspect-video w-full sm:aspect-21/9"
        />
      </div>

      <div className="mx-auto mt-12 max-w-2xl space-y-6 text-lg leading-8 text-ink-2">
        <p className="drop-cap text-xl leading-9 text-ink-2">
          It must have been around 6 a.m. when Tony, Soundari, and Tony&rsquo;s
          sister Pam picked up Assunta and myself from our home for the long
          journey to Passikudah.
        </p>

        <p>
          It had been agreed beforehand that we would deviate from our route,
          so that I could check on the veracity of the information set out in
          Dasun&rsquo;s (not his real name) application form for the PPSF
          scholarship.
        </p>

        <p>
          On arrival at Dasun&rsquo;s home, we found that he was away in Colombo
          — but his mother was next door and soon arrived to explain the
          hectic activity going on in the house. The old &ldquo;wattle and
          daub&rdquo; floor was being replaced with a cement one, all at the
          expense of the chief incumbent of the temple. It was being done to
          honour and recognise Dasun for his achievement: coming first in his
          GCE Advanced Level in the entire Polonnaruwa district. He was the
          pride of the village, and on his return had been taken in procession
          to his home.
        </p>

        <h3 className="pt-4 text-2xl text-ink">
          From the interview to the top of his batch
        </h3>

        <PhotoPending
          label="Photograph to follow"
          caption="Mentor and scholar together."
          className="aspect-video w-full"
        />

        <p>
          Dasun came right to the top at his PPSF interview and became
          eligible for the Fr. T. C. Kuriacose Award, and with it a higher
          stipend. My request to have the duty of mentoring him was granted.
        </p>

        <p>
          He entered the University of Sri Jayewardenepura to follow
          managerial studies, and shone there too — finishing in the top
          position of his batch. Concurrently, he sat his exams to qualify as
          a Chartered Accountant and ended up at KPMG doing his Articles. The
          company&rsquo;s CFO and I kept in close touch and guided him
          throughout his course of studies.
        </p>

        <blockquote className="my-10 border-y border-gold/40 py-8 text-center">
          <p className="serif-italic text-2xl leading-snug text-green sm:text-3xl">
            &ldquo;I have had the pleasure of mentoring many students over the
            last forty-odd years, but this one proved the most rewarding. We
            learnt much from each other.&rdquo;
          </p>
        </blockquote>

        <p>
          Once qualified, the firm put the PPMSF audit in his charge. At KPMG
          he earned many commendations, and was recognised as the Most
          Outstanding Student. He was then head-hunted for a position in an
          international company owned by the ruler of a Middle Eastern
          country. Today he reports directly to the CFO and is responsible
          for overseeing present investments and recommending new
          opportunities.
        </p>

        <p>
          Dasun is married to his childhood sweetheart — the one who found the
          PPSF advertisement just as he was wondering how he would manage his
          finances. They have a two-year-old son. They visited recently and
          we enjoyed lunch together at our home. I had the honour, some years
          earlier, of being the attesting witness at his wedding in his
          hometown.
        </p>

        <PhotoPending
          label="Photograph to follow"
          caption="A recent visit — the scholar, now qualified, with his family."
          className="aspect-video w-full"
        />

        <div className="mt-4 border-l-2 border-gold bg-cream-2 px-6 py-6">
          <p className="text-ink-2">
            Every PPSF scholar is paired with a mentor — not for a term, but
            for four years and, very often, for life. This is the quiet heart
            of the Fund&rsquo;s work: not only the stipend, but the second
            voice in the room.
          </p>
        </div>
      </div>
    </article>
  );
}
