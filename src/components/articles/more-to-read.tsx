import Image from "next/image";
import Link from "next/link";
import { GalleryCycle } from "@/components/gallery-cycle";
import { PhotoPending } from "./photo-pending";

type Card = {
  number: string;
  tag: string;
  title: string;
  body: string;
  href?: string;
  footerLabel: string;
  thumb: React.ReactNode;
};

const cards: Card[] = [
  {
    number: "№ 01",
    tag: "Mentoring",
    title: "The pleasurable duty of mentoring.",
    body: "Derek De Silva Wijeyeratne’s reflection on walking alongside one scholar — from a wattle-and-daub home to a top international post.",
    href: "/articles#article-mentoring",
    footerLabel: "Read the story",
    thumb: (
      <PhotoPending
        label="Photograph to follow"
        className="aspect-video w-full"
      />
    ),
  },
  {
    number: "№ 02",
    tag: "Process",
    title: "The scholarship selection process.",
    body: "How the Selection Committee reads each application — what we look for, and what we never weigh.",
    href: "/apply",
    footerLabel: "Read the story",
    thumb: (
      <GalleryCycle
        images={["/assets/selection-1.jpg", "/assets/selection-2.jpg"]}
        captions={[
          "The selection committee reviewing applications",
          "Committee members studying candidate files",
        ]}
        alt="The scholarship selection process"
        className="aspect-video w-full"
      />
    ),
  },
  {
    number: "№ 03",
    tag: "From the founders",
    title: "A vision inspired by love.",
    body: "How the Fund began — in the words of one of its founders. (See also: About.)",
    href: "/about",
    footerLabel: "Read the story",
    thumb: (
      <div className="relative aspect-video w-full overflow-hidden bg-cream-3">
        <Image
          src="/assets/memory-1.jpg"
          alt="The founders of the Fund"
          fill
          className="object-cover"
        />
      </div>
    ),
  },
  {
    number: "№ 04",
    tag: "Life skills",
    title: "Simple advice for life, study, and growth.",
    body: "Personal finance, motivation, IQ & EQ hacks, and the AI tools that quietly boost your daily productivity.",
    href: "/apply",
    footerLabel: "Read the story",
    thumb: (
      <div className="relative aspect-video w-full overflow-hidden bg-cream-3">
        <Image
          src="/assets/stock-desk.jpg"
          alt="A study desk littered with books"
          fill
          className="object-cover"
        />
      </div>
    ),
  },
  {
    number: "№ 05",
    tag: "Archive",
    title: "From the AGM 2018 album.",
    body: "A photo essay from one of our quieter annual gatherings — committee, scholars, and their families.",
    footerLabel: "Photo essay",
    thumb: (
      <div className="relative aspect-video w-full overflow-hidden bg-cream-3">
        <Image
          src="/assets/memory-5.jpg"
          alt="From the AGM 2018 album"
          fill
          className="object-cover"
        />
      </div>
    ),
  },
  {
    number: "№ 06",
    tag: "In memoriam",
    title: "Fr. Kuri — the man who started it all.",
    body: "A long-form tribute to the Fund’s founder, Rev. Fr. T. C. Kuriacose, SJ. (See also: About.)",
    href: "/about",
    footerLabel: "Read the story",
    thumb: (
      <div className="relative aspect-video w-full overflow-hidden bg-green-mid">
        <Image
          src="/assets/fr-kuri.jpg"
          alt="Rev. Fr. T. C. Kuriacose, SJ"
          fill
          className="object-contain"
        />
      </div>
    ),
  },
];

function CardInner({ card }: { card: Card }) {
  return (
    <>
      {card.thumb}
      <p className="mono mt-4 text-ink-3">
        {card.number} · {card.tag}
      </p>
      <h3 className="mt-2 text-xl leading-snug text-ink group-hover:text-green">
        {card.title}
      </h3>
      <p className="mt-2 text-sm leading-6 text-ink-2">{card.body}</p>
      <p className="mono mt-3 text-gold-deep">{card.footerLabel}</p>
    </>
  );
}

export function MoreToRead() {
  return (
    <section className="border-t border-hair bg-cream-2 px-[6%] py-20">
      <div className="mb-10">
        <p className="eyebrow mb-3">More to read</p>
        <h2 className="text-3xl text-ink sm:text-4xl">
          Other pieces from <em className="serif-italic text-gold-deep">the Fund.</em>
        </h2>
      </div>

      <div className="grid gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {cards.map((card) =>
          card.href ? (
            <Link href={card.href} key={card.number} className="group">
              <CardInner card={card} />
            </Link>
          ) : (
            <div key={card.number}>
              <CardInner card={card} />
            </div>
          ),
        )}
      </div>
    </section>
  );
}
