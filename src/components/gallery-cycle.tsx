"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

type GalleryCycleProps = {
  images: string[];
  captions?: string[];
  intervalMs?: number;
  alt: string;
  className?: string;
  badge?: string;
};

export function GalleryCycle({
  images,
  captions,
  intervalMs = 3500,
  alt,
  className,
  badge,
}: GalleryCycleProps) {
  const [active, setActive] = useState(0);

  useEffect(() => {
    if (images.length < 2) return;
    const id = setInterval(() => {
      setActive((a) => (a + 1) % images.length);
    }, intervalMs);
    return () => clearInterval(id);
  }, [images.length, intervalMs]);

  return (
    <div className={`relative overflow-hidden bg-cream-3 ${className ?? ""}`}>
      {images.map((src, i) => (
        <Image
          key={src}
          src={src}
          alt={alt}
          fill
          className="object-cover transition-opacity duration-700"
          style={{ opacity: i === active ? 1 : 0 }}
        />
      ))}
      {badge && (
        <span className="mono absolute right-3 top-3 rounded-full bg-ink/70 px-3 py-1 text-cream">
          {badge}
        </span>
      )}
      {captions && captions[active] && (
        <span className="mono absolute bottom-3 left-3 max-w-[80%] bg-ink/70 px-3 py-1.5 text-cream">
          {captions[active]}
        </span>
      )}
    </div>
  );
}
