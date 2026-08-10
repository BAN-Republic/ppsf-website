import Link from "next/link";
import { GalleryCycle } from "@/components/gallery-cycle";

const cards = [
  {
    href: "/articles",
    badge: "8 photos",
    images: [
      "/assets/intake-2.jpg",
      "/assets/intake-3.jpg",
      "/assets/pic-1.jpg",
      "/assets/memory-14.jpg",
      "/assets/memory-22.jpg",
      "/assets/memory-12.jpg",
      "/assets/memory-20.jpg",
      "/assets/memory-21.jpg",
    ],
    captions: [
      "Briefing the 2026/2027 intake",
      "New applicants at the selection briefing",
      "The 2026/2027 intake assembles",
      "Briefing a new intake of students",
      "Scholars at a PPSF session",
      "Scholars seated at a gathering",
      "A scholar workshop",
      "A talk for scholars",
    ],
    meta: "Impact · 42 min ago · 6 min read",
    title: "Rewarding excellence with tools for tomorrow — inside the laptop award programme.",
    body: "Meet the students who earned our performance-based laptops this cycle, and how a single machine transformed their academic momentum, semester after semester.",
    feature: true,
  },
  {
    href: "/articles",
    images: [
      "/assets/intake-1.jpg",
      "/assets/intake-10.jpg",
      "/assets/pic-6.jpg",
      "/assets/memory-5.jpg",
      "/assets/memory-9.jpg",
      "/assets/memory-23.jpg",
      "/assets/memory-28.jpg",
      "/assets/memory-8.jpg",
      "/assets/memory-1.jpg",
    ],
    meta: "Community · 1 week ago",
    title: "Meet the people behind the Fund.",
    body: "From longtime benefactors to new donors joining with fresh energy — the community keeps the vision growing.",
  },
  {
    href: "/articles",
    images: [
      "/assets/intake-4.jpg",
      "/assets/intake-5.jpg",
      "/assets/intake-9.jpg",
      "/assets/intake-6.jpg",
      "/assets/intake-7.jpg",
      "/assets/intake-8.jpg",
      "/assets/memory-18.jpg",
      "/assets/memory-19.jpg",
    ],
    meta: "Academics · 1 week ago",
    title: "Consistent excellence, documented every semester.",
    body: "A transparent showcase of grades, projects, and standout accomplishments across faculties.",
  },
];

export function ArticlesGrid() {
  const [feature, ...rest] = cards;

  return (
    <section className="px-[6%] py-20">
      <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
        <div>
          <p className="eyebrow mb-3">Latest stories</p>
          <h2 className="text-3xl text-ink sm:text-4xl">
            From the <em className="serif-italic text-gold-deep">Fund.</em>
          </h2>
        </div>
        <Link href="/articles" className="btn btn-link">
          Read all articles <span className="arrow">→</span>
        </Link>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <Link href={feature.href} className="group lg:col-span-2">
          <GalleryCycle
            images={feature.images}
            captions={feature.captions}
            badge={feature.badge}
            alt={feature.title}
            className="aspect-[16/10] w-full"
          />
          <p className="mono mt-5 text-ink-3">{feature.meta}</p>
          <h3 className="mt-2 text-2xl leading-snug text-ink group-hover:text-green">
            {feature.title}
          </h3>
          <p className="mt-3 max-w-xl text-ink-2 leading-7">{feature.body}</p>
        </Link>

        <div className="flex flex-col gap-8">
          {rest.map((card) => (
            <Link href={card.href} key={card.title} className="group">
              <GalleryCycle
                images={card.images}
                alt={card.title}
                className="aspect-[16/10] w-full"
              />
              <p className="mono mt-4 text-ink-3">{card.meta}</p>
              <h3 className="mt-2 text-xl leading-snug text-ink group-hover:text-green">
                {card.title}
              </h3>
              <p className="mt-2 text-sm leading-6 text-ink-2">{card.body}</p>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
