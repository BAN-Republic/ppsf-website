import Image from "next/image";

const stats: { value: string; label: string }[] = [
  { value: "14", label: "Cambridge Junior · 1st in the island" },
  { value: "20", label: "BSc Hons (Maths) · Colombo" },
  { value: "23", label: "BA Cantab · Fitzwilliam, Cambridge" },
  { value: "28", label: "PhD · Rome Dominican University" },
];

export function PillaiBand() {
  return (
    <section className="border-t border-hair bg-cream-2 px-[6%] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-4">The man behind the Fund</p>
        <h2 className="text-3xl leading-tight text-ink sm:text-4xl">
          Rev. Fr. <em className="serif-italic text-gold-deep">Peter Pillai</em>, OMI.
        </h2>
        <p className="serif-italic mt-4 text-lg leading-8 text-ink-2">
          Because all students have the right to study, to pursue their dreams.
        </p>
        <p className="mt-5 text-lg leading-8 text-ink-2">
          A visionary educationist and champion of social justice; the protector of Catholic
          schools, advocate of the &ldquo;private non-fee-levying&rdquo; school system, and the
          father of Sri Lanka&rsquo;s Employees&rsquo; Provident Fund scheme. A great man who
          created a lasting legacy.
        </p>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-14 lg:grid-cols-[320px_1fr]">
        <aside className="lg:sticky lg:top-28 lg:self-start">
          <div className="relative aspect-4/5 w-full overflow-hidden bg-cream-3">
            <Image
              src="/assets/fr-peter-pillai.jpg"
              alt="Peter Alcantara Pillai, OMI"
              fill
              className="object-cover"
            />
          </div>
          <h3 className="mt-5 text-xl text-ink">Peter Alcantara Pillai, OMI</h3>
          <p className="mono mt-1.5 text-gold-deep">19 OCT 1904 &mdash; 27 SEP 1964</p>
        </aside>

        <div className="drop-cap max-w-2xl space-y-6 text-lg leading-8 text-ink-2">
          <h3 className="text-2xl text-ink">Birth, family and early education</h3>
          <p>
            Peter Pillai was born on 19 October 1904 in Wennappuwa, to Jacob Pillai &mdash; a
            schoolmaster at a vernacular school in Ulhitiyawa &mdash; and Anna Pillai. The family
            originally hailed from Kayts, an islet of the Jaffna peninsula. He was the youngest of
            five sons in a devout Catholic family; four of the five would be ordained priests and
            become stalwarts in their respective missions.
          </p>
          <p>
            He began his schooling in the Tamil medium at the school where his father taught. He
            went on to St. Benedict&rsquo;s College, Kotahena. At fourteen he passed the London
            Cambridge Junior Examination with distinctions in all eight subjects &mdash; coming
            first in the island. At sixteen he passed the Cambridge Senior with distinctions in
            every subject; they were the highest results obtained by any pupil in the British
            Empire up to then.
          </p>

          <h3 className="pt-4 text-2xl text-ink">Higher studies and a calling</h3>

          <div className="grid grid-cols-2 gap-6 border-y border-hair py-8 sm:grid-cols-4">
            {stats.map((stat) => (
              <div key={stat.label}>
                <p className="font-serif text-4xl text-green">{stat.value}</p>
                <p className="mono mt-2 text-ink-3">{stat.label}</p>
              </div>
            ))}
          </div>

          <p>
            At twenty he obtained a BSc with First Class Honours in Mathematics at Colombo
            University College. In 1925 he gained admission to Fitzwilliam College, Cambridge,
            graduating with a B.A. (Cantab) in 1927; an MSc followed at University College London
            at twenty-three, and a Doctor of Divinity in Rome. He became a Doctor of Philosophy at
            the very young age of twenty-eight &mdash; the first Sri Lankan to hold BA and MA in
            arts and BSc and MSc in science. His answer scripts are still preserved at the
            University of London.
          </p>

          <blockquote className="border-y border-gold/40 py-6">
            <p className="serif-italic text-xl leading-8 text-ink">
              &ldquo;The most educated person in the British Empire this side of the Suez
              Canal.&rdquo;
            </p>
            <p className="mono mt-4 text-ink-3">
              Fr. Emmanuel Fernando, OMI &middot; 120th birth anniversary tribute
            </p>
          </blockquote>

          <p>
            His decision to enter the priesthood surprised many who believed he could have held
            prestigious positions in the secular world. He entered the Oblates of Mary Immaculate
            in Belgium at twenty-four, then the Dominican University in Rome where he obtained a
            PhD in Philosophy and Theology. He was ordained at thirty.
          </p>

          <h3 className="pt-4 text-2xl text-ink">Groundbreaking service at St. Joseph&rsquo;s</h3>
          <p>
            At thirty-two he was teaching at St. Peter&rsquo;s College, Colombo 4, and serving as
            Warden of the University Catholic Hostel. Following the sudden death of the then
            Rector, Rev. Fr. M. J. Le Goc OMI, he was appointed Rector of St. Joseph&rsquo;s
            College, Colombo &mdash; the first Sri Lankan Rector &mdash; a post he held for
            twenty-one years.
          </p>
          <p>
            Under his leadership, St. Joseph&rsquo;s became a beacon of innovation: the Collin
            Press (named for a past Rector), the Radio Lab run by Rev. Fr. Ignatius Perera, and
            the carpentry and leather-work shops. The Collin Press printed his magazines{" "}
            <em className="serif-italic text-gold-deep">Social Justice</em> and{" "}
            <em className="serif-italic text-gold-deep">Samaja Samaya</em> with hand-picked letter
            types; the college magazine <em className="serif-italic text-gold-deep">Blue and
            White</em> was printed there too. Through these pages he campaigned vigorously for
            socio-economic reform.
          </p>

          <h3 className="pt-4 text-2xl text-ink">A champion of social justice</h3>
          <p>
            Fr. Pillai campaigned for the fair treatment of the working class; the enforced
            payment of a living wage; an eight-hour working day; the alleviation of poverty in the
            plantation sector; and the inauguration of an Employees Provident Fund. He served on
            the University Senate and Court, the Divorce Commission, the Social Service
            Commission, and was President of the Head Masters&rsquo; Conference. In the
            Archdiocese of Colombo he was a Vicar General.
          </p>
          <p>
            During the school takeover of 1960, he worked relentlessly to protect Catholic schools
            &mdash; his concept of the &ldquo;private non-fee-levying&rdquo; system saved several
            leading Catholic schools, mostly in and around Colombo.
          </p>

          <h3 className="pt-4 text-2xl text-ink">Aquinas &mdash; a lasting legacy</h3>
          <p>
            When he retired from St. Joseph&rsquo;s, he founded Aquinas University College,
            Borella, and became its first Rector. Aquinas was the first university in Sri Lanka to
            offer external degrees, allowing undergraduates to pursue higher studies while
            employed. The dream of a centre of learning that transcended ethnic and religious
            boundaries was realised in 1954, when, together with Cardinal Thomas Cooray, OMI, he
            founded Aquinas &mdash; the institution that, decades later, would gather the friends
            who would set up this Fund in his memory.
          </p>
          <p>
            Even while ill toward the end of his life, he would hold discussions and courses to
            guide young priests &mdash; they were one of his primary concerns. He died on 27
            September 1964, aged sixty.
          </p>
        </div>
      </div>
    </section>
  );
}
