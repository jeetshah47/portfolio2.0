import { Line, Stagger, StaggerItem, TextReveal } from "@/components/motion"

const roles = [
  {
    when: "Jan 2023 to now",
    title: "Software engineer, Vayana Network",
    body: "Concurrent Go services and actor-style workers for payments, renewals and scheduled jobs, deployed on AWS ECS with Keycloak RBAC, plus the React front ends on top.",
  },
  {
    when: "2024 to now",
    title: "Freelance full stack engineer",
    body: "Since May 2026, sole engineer for SSIT Finserv (Equitywala) on a monthly retainer: billing across three gateways, SEBI compliance flows, an audit trail and a full app redesign.",
  },
  {
    when: "2020 to 2022",
    title: "Earlier",
    body: "MERN developer at RoundTechSquare, cloud lead at Google Developer Student Club, and a B.IT from Navrachana University in 2023.",
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="at-container pb-24 pt-24 sm:pt-32 lg:pb-28">
      <TextReveal
        text="Experience"
        className="mb-12 font-display text-[clamp(48px,6vw,76px)] leading-none tracking-[-0.01em] sm:mb-14"
      />
      <Stagger as="ol">
        {roles.map((r) => (
          <StaggerItem as="li" key={r.title}>
            <Line />
            <div className="grid gap-3 py-9 md:grid-cols-[200px_minmax(0,1fr)] md:gap-10 lg:grid-cols-[220px_400px_minmax(0,1fr)]">
              <p className="text-[15px] text-champagne">{r.when}</p>
              <h3 className="font-display text-[32px] leading-[1.1]">{r.title}</h3>
              <p className="text-[17px] leading-[1.65] text-smoke md:col-start-2 lg:col-start-auto">{r.body}</p>
            </div>
          </StaggerItem>
        ))}
      </Stagger>
      <Line />
    </section>
  )
}
