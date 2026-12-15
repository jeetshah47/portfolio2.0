const principles = [
  {
    title: "Edge cases first",
    body: "Failed payments, expired KYC and half-finished sign-ups get planned before the happy path is built.",
  },
  {
    title: "Short, visible cycles",
    body: "Every request goes on a tracker, and releases go out in small steps the client can see and test.",
  },
  {
    title: "A trail behind every change",
    body: "Audit logs, exports and plain notes, so the next person can see what happened and why.",
  },
]

/** The ivory "approach" band between the work and the experience. */
export function AboutSection() {
  return (
    <section id="approach" className="bg-ivory text-night">
      <div className="at-container grid gap-14 py-24 sm:py-32 lg:grid-cols-[minmax(0,460px)_minmax(0,1fr)] lg:gap-24">
        <h2 className="font-display text-[clamp(48px,6vw,76px)] leading-none tracking-[-0.01em]">
          Careful work, shipped steadily.
        </h2>
        <ul className="grid gap-10 sm:grid-cols-3">
          {principles.map((p) => (
            <li key={p.title} className="border-t-2 border-bronze pt-6">
              <h3 className="text-xl font-semibold">{p.title}</h3>
              <p className="mt-3.5 text-base leading-[1.65] text-plum">{p.body}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}
