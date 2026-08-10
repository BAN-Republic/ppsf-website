"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useAuthModal } from "@/components/auth-modal-context";

const links = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/articles", label: "Articles" },
  { href: "/apply", label: "Student Section" },
  { href: "/contact", label: "Contact" },
];

export function Nav() {
  const pathname = usePathname();
  const { open } = useAuthModal();

  return (
    <nav className="sticky top-0 z-50 grid h-[64px] grid-cols-[auto_1fr_auto] items-center gap-6 border-b border-hair bg-cream px-[6%] sm:h-[78px] sm:gap-12">
      <Link href="/" className="flex items-center gap-3.5">
        <span className="relative block h-10 w-10 shrink-0 sm:h-14 sm:w-14">
          <Image src="/assets/ppsf-logo.png" alt="PPSF logo" fill className="object-contain" />
        </span>
        <span className="hidden leading-[1.1] sm:block">
          <strong className="block font-serif text-[19px] font-semibold text-green">PPSF</strong>
          <span className="mono text-ink-3">Peter Pillai Scholarship Fund · 1979</span>
        </span>
      </Link>

      <ul className="hidden list-none items-center justify-center gap-9 lg:flex">
        {links.map((link) => {
          const active = pathname === link.href;
          return (
            <li key={link.href}>
              <Link
                href={link.href}
                className={`relative py-2 text-sm font-medium transition-colors ${
                  active ? "text-green" : "text-ink-2 hover:text-green"
                }`}
              >
                {link.label}
                {active && (
                  <span className="absolute -bottom-0.5 left-0 right-0 h-0.5 bg-gold" />
                )}
              </Link>
            </li>
          );
        })}
      </ul>

      <div className="flex items-center justify-end gap-2.5">
        <button
          onClick={() => open("login")}
          className="btn btn-outline hidden sm:inline-flex"
        >
          Member log in
        </button>
        <Link href="/apply" className="btn btn-primary">
          Apply <span className="arrow">→</span>
        </Link>
      </div>
    </nav>
  );
}
