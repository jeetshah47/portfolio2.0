/** The slowly turning champagne ring used behind the hero monogram and the contact section. */
export function Ring({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 480 480" aria-hidden="true" className={className}>
      <circle cx="240" cy="240" r="236" fill="none" stroke="rgb(203 176 138 / 0.35)" strokeWidth="1" />
      <circle cx="240" cy="240" r="190" fill="none" stroke="rgb(203 176 138 / 0.18)" strokeWidth="1" strokeDasharray="2 10" />
      <circle cx="240" cy="4" r="5" fill="#CBB08A" />
    </svg>
  )
}
