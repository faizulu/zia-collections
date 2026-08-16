export function LunaraMark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 72 72"
      className={className}
      aria-hidden
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M18 10 V54 H58" />
      <path d="M22.5 10 V49.5 H58" />
      <path d="M27 10 V45 H58" />
      <path d="M31.5 14 V40.5 H54" />
      <path d="M36 18 V36 H50" />
      <path d="M18 10 H28" />
      <path d="M18 18 H24" />
      <path d="M50 36 H62" />
      <path d="M54 40.5 H64" />
      <circle cx="18" cy="10" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="22.5" cy="10" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="27" cy="10" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="31.5" cy="14" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="36" cy="18" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="28" cy="10" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="24" cy="18" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="58" cy="54" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="58" cy="49.5" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="58" cy="45" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="54" cy="40.5" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="50" cy="36" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="62" cy="36" r="2.1" fill="currentColor" stroke="none" />
      <circle cx="64" cy="40.5" r="2.1" fill="currentColor" stroke="none" />
    </svg>
  );
}

export function LunaraCredit({ className }: { className?: string }) {
  return (
    <a
      href="https://instagram.com/lunara.builds"
      target="_blank"
      rel="noreferrer"
      className={className}
      aria-label="Lunara on Instagram"
    >
      <LunaraMark className="h-10 w-10 shrink-0 text-foreground" />
      <span className="leading-none">
        <span className="block text-[0.58rem] uppercase tracking-[0.18em] text-muted">Built by</span>
        <span className="mt-1 block font-kufi text-[0.72rem] uppercase tracking-[0.28em] text-foreground">
          Lunara
        </span>
        <span className="mt-1 block text-[0.58rem] uppercase tracking-[0.16em] text-muted">
          Digital Product Studio
        </span>
        <span className="mt-1.5 block text-[0.62rem] text-muted">@lunara.builds</span>
      </span>
    </a>
  );
}
