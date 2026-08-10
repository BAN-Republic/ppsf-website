import Link from "next/link";

export function AnnouncementBar() {
  return (
    <div className="flex items-center justify-between gap-4 bg-ink px-[6%] py-[9px] text-[12px] text-cream">
      <div className="flex items-center gap-3.5">
        <span className="h-1.5 w-1.5 rounded-full bg-gold" />
        <span>
          2026 scholarship intake — applications open until{" "}
          <strong className="font-semibold">June 30</strong>
        </span>
        <span className="opacity-35">·</span>
        <Link
          href="/apply"
          className="border-b border-dotted border-gold-soft/50 pb-px text-gold-soft"
        >
          Apply now →
        </Link>
      </div>
      <div className="mono hidden text-ink-3 sm:block" style={{ color: "rgba(250,246,238,0.55)" }}>
        EST. 1979 · COLOMBO · SRI LANKA
      </div>
    </div>
  );
}
