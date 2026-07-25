/**
 * The firm's signature mark: an abstracted balance — two weights on a thin
 * beam. It is the visual counterpart to the copy's central word, "peso"
 * (weight): a causa treated with real gravitas holds steady; a case handled
 * carelessly tips. The gentle, near-still seesaw motion is the whole point —
 * settled, not showy.
 */
export default function BalanceMark({ className = "" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 32 20"
      className={`h-4 w-6 shrink-0 overflow-visible text-dourado motion-safe:animate-seesaw ${className}`}
      style={{ transformOrigin: "16px 4px" }}
      fill="none"
      aria-hidden="true"
    >
      <path d="M16 4V17" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <path d="M4 4H28" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
      <circle cx="16" cy="4" r="1.6" fill="currentColor" />
      <path d="M2 11a2 2 0 0 0 4 0L4 4Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M26 11a2 2 0 0 0 4 0L28 4Z" stroke="currentColor" strokeWidth="1.1" strokeLinejoin="round" />
      <path d="M11 17H21" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  );
}
