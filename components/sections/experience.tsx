import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

const roles = [
  {
    when: "Jan 2023 to now",
    title: "Software engineer, Vayana Network",
    body: "Concurrent Go services and actor-style workers for payments, renewals and scheduled jobs, deployed on AWS ECS with Keycloak RBAC, plus the React front ends on top.",
  },
  {
    when: "2024 to now",
    title: "Freelance full stack engineer",
    body: "Since May 2026, sole engineer for SSIT Finserv (Equitywala) on a monthly retainer: billing across three gateways, SEBI compliance flows, audit trail and a full app redesign.",
  },
  {
    when: "2020 to 2022",
    title: "Earlier",
    body: "MERN developer at RoundTechSquare, cloud lead at Google Developer Student Club, and a B.IT from Navrachana University in 2023.",
    earlier: true,
  },
]

export function ExperienceSection() {
  return (
    <section id="experience" className="mx-auto max-w-[1200px] px-5 pb-12 pt-24 sm:px-8">
      <Reveal>
        <h2 className="mb-10 font-display text-[clamp(36px,4.4vw,56px)] font-extrabold tracking-[-0.03em]">
          Where I&apos;ve worked
        </h2>
      </Reveal>
      <ol className="flex flex-col gap-4">
        {roles.map((r, i) => (
          <Reveal as="li" key={r.title} delay={i * 0.06}>
            <div
              className={cn(
                "flex flex-wrap gap-x-10 gap-y-3 rounded-3xl border-[1.5px] p-7",
                r.earlier ? "border-dashed border-line" : "border-line bg-white"
              )}
            >
              <p className={cn("flex-[0_0_180px] font-semibold", r.earlier ? "text-quiet" : "text-cobalt")}>
                {r.when}
              </p>
              <div className="min-w-0 flex-[1_1_420px]">
                <h3 className="mb-1.5 text-[21px] font-semibold">{r.title}</h3>
                <p className="leading-[1.6] text-body">{r.body}</p>
              </div>
            </div>
          </Reveal>
        ))}
      </ol>
    </section>
  )
}
