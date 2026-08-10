import Image from "next/image";
import { GalleryCycle } from "@/components/gallery-cycle";

export function FoundersGrid() {
  return (
    <section className="border-t border-hair bg-cream-2 px-[6%] py-20 lg:py-28">
      <div className="mx-auto max-w-3xl">
        <p className="eyebrow mb-4">Who runs the Fund</p>
        <h2 className="text-3xl leading-tight text-ink sm:text-4xl">
          Born to <em className="serif-italic text-gold-deep">serve.</em>
        </h2>
      </div>

      <div className="mx-auto mt-14 grid max-w-6xl gap-10 sm:grid-cols-2 lg:grid-cols-3">
        <article>
          <div className="relative aspect-4/5 w-full overflow-hidden bg-cream-3">
            <Image
              src="/assets/fr-peter-pillai.jpg"
              alt="Fr. Peter Pillai · in memoriam"
              fill
              className="object-cover"
            />
            <span className="mono absolute bottom-3 left-3 bg-ink/70 px-3 py-1.5 text-cream">
              Fr. Peter Pillai &middot; in memoriam
            </span>
          </div>
          <h3 className="mt-5 text-xl text-ink">Rev. Fr. Peter A. Pillai, OMI</h3>
          <p className="mono mt-1.5 text-gold-deep">In whose memory &middot; 1904&ndash;1964</p>
          <p className="mt-3 text-sm leading-6 text-ink-2">
            Founder and first Rector of Aquinas University College, and former Rector of St.
            Joseph&rsquo;s College, Colombo. National Chaplain of the Catholic Students
            Federation, and warden of the Aquinas Catholic Hostel where Fr. Kuri lived as an
            undergraduate. The Fund exists in tribute to his creed and his work.
          </p>
        </article>

        <article>
          <div className="relative aspect-4/5 w-full overflow-hidden bg-cream-3">
            <Image
              src="/assets/fr-kuri.jpg"
              alt="Fr. Kuri · founder"
              fill
              className="object-cover"
            />
            <span className="mono absolute bottom-3 left-3 bg-ink/70 px-3 py-1.5 text-cream">
              Fr. Kuri &middot; founder
            </span>
          </div>
          <h3 className="mt-5 text-xl text-ink">Rev. Fr. Thomas C. Kuriacose, SJ</h3>
          <p className="mono mt-1.5 text-gold-deep">Founder &amp; first President &middot; 1920&ndash;2013</p>
          <p className="mt-3 text-sm leading-6 text-ink-2">
            Born in Quilon, Kerala on 20 December 1920; ordained a Jesuit priest in Naples on 11
            July 1954. Lectured in History and Political Theory at Aquinas under Fr. Pillai, ran
            the Catholic Students Federation, and led the work camps that became the seed of this
            Fund. Provincial Superior of the Jesuits in Sri Lanka, 1975&ndash;1980. Passed
            peacefully on 7 July 2013 at Akkara Panaha, Negombo.
          </p>
        </article>

        <article>
          <GalleryCycle
            images={["/assets/fr-kuri.jpg", "/assets/committee-8.jpg"]}
            captions={["Fr. Kuri · founding member", "Rohan Cooray · founding member"]}
            intervalMs={2600}
            alt="The Founding Committee"
            className="aspect-4/5 w-full"
          />
          <h3 className="mt-5 text-xl text-ink">&ldquo;The Founding Committee&rdquo;</h3>
          <p className="mono mt-1.5 text-gold-deep">
            Constitution drawn up &middot; 15 November 1979
          </p>
          <p className="mt-3 text-sm leading-6 text-ink-2">
            Fr. Kuri (President), <strong className="font-semibold text-ink">Devane</strong>{" "}
            (Secretary), <strong className="font-semibold text-ink">Derek</strong> (Treasurer),
            and{" "}
            <strong className="font-semibold text-ink">Quintus, Nihal, Carl &amp; Rohan</strong>{" "}
            &mdash; friends drawn from the Catholic Students Federation and the Uru-Udiandaluwa
            work camps. Rohan Cooray (pictured) has served from the inception and remains on the
            committee today; several children of the original members now carry on the work.
          </p>
        </article>
      </div>
    </section>
  );
}
