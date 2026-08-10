import Image from "next/image";
import Link from "next/link";

const columns = [
  {
    heading: "Platform",
    links: [
      { label: "Home", href: "/" },
      { label: "About us", href: "/about" },
      { label: "Our impact", href: "/about" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Students",
    links: [
      { label: "Apply now", href: "/apply" },
      { label: "Eligibility", href: "/apply" },
      { label: "Resources", href: "/apply" },
      { label: "Success stories", href: "/apply" },
    ],
  },
  {
    heading: "Articles",
    links: [
      { label: "Latest articles", href: "/articles" },
      { label: "Student reflections", href: "/apply" },
      { label: "From the founders", href: "/about" },
      { label: "Archive", href: "/articles" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="relative overflow-hidden border-t border-hair bg-green px-[6%] py-16 text-cream">
      <span
        className="watermark select-none text-[280px] sm:text-[380px]"
        style={{ right: "-2%", bottom: "-18%" }}
        aria-hidden
      >
        PPSF
      </span>

      <div className="relative grid gap-12 lg:grid-cols-[1.3fr_1fr_1fr_1fr]">
        <div>
          <div className="mb-4 flex items-center gap-3">
            <span className="relative block h-10 w-10 shrink-0">
              <Image src="/assets/ppsf-logo.png" alt="PPSF logo" fill className="object-contain" />
            </span>
            <span className="leading-[1.1]">
              <strong className="block font-serif text-lg font-semibold">PPSF</strong>
              <span className="mono text-cream/60">Peter Pillai Scholarship Fund · Est. 1979</span>
            </span>
          </div>
          <p className="max-w-sm text-sm leading-7 text-cream/70">
            Empowering Sri Lanka&rsquo;s brightest minds, one scholarship at a time, for
            forty-five quiet years. A public trust based in Colombo.
          </p>
        </div>

        {columns.map((col) => (
          <div key={col.heading}>
            <h4 className="mono mb-4 text-cream/50">{col.heading}</h4>
            <ul className="space-y-3 text-sm">
              {col.links.map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-cream/80 hover:text-gold">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      <div className="relative mt-14 flex flex-col gap-4 border-t border-cream/15 pt-6 text-xs text-cream/60 sm:flex-row sm:items-center sm:justify-between">
        <p>© 2026 PPSF Scholarship Fund · A registered public trust · Sri Lanka</p>
        <p className="flex gap-4">
          <span>+94 70 000 0000</span>
          <a href="mailto:contact@ppsf.lk" className="hover:text-gold">
            contact@ppsf.lk
          </a>
        </p>
      </div>
    </footer>
  );
}
