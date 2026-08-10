type PhotoPendingProps = {
  label: string;
  caption?: string;
  dark?: boolean;
  className?: string;
};

export function PhotoPending({
  label,
  caption,
  dark,
  className,
}: PhotoPendingProps) {
  return (
    <div
      className={`${dark ? "photo-pending-dark" : "photo-pending"} ${
        className ?? "aspect-video w-full"
      }`}
    >
      <div className="flex flex-col items-center gap-3 px-6 text-center">
        <span className="photo-pending-label">{label}</span>
        {caption && (
          <span
            className={`mono max-w-xs normal-case tracking-normal ${
              dark ? "text-cream/70" : "text-ink-3"
            }`}
          >
            {caption}
          </span>
        )}
      </div>
    </div>
  );
}
