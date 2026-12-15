import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

const layers = [
  {
    name: "Interface",
    items: "React, Next.js, Vite, Redux Toolkit, Tailwind CSS, React Native with Expo",
    style: "bg-white border-line text-body",
    indent: "md:ml-0",
  },
  {
    name: "Services",
    items: "Go with Gin, goroutines and channels, Node.js, Python with FastAPI, REST, background workers",
    style: "bg-cobalt-soft border-[#B4C2FA] text-[#2A3350]",
    indent: "md:ml-6",
  },
  {
    name: "Money and identity",
    items: "Razorpay, Paytm, PayU, DigiLocker e-KYC, Aadhaar e-Sign, JWT, Keycloak, RBAC",
    style: "bg-amber-soft border-[#F2CF8E] text-[#3D3320]",
    indent: "md:ml-12",
  },
  {
    name: "Data",
    items: "PostgreSQL, MySQL, MongoDB, SQLite, Prisma, GORM",
    style: "bg-white border-line text-body",
    indent: "md:ml-[72px]",
  },
  {
    name: "Infrastructure",
    items: "AWS ECS, ECR, RDS, S3, SNS, Route 53, Docker, CI/CD",
    style: "bg-ink border-ink text-[#CBD2E2] [&_.layer-name]:text-white",
    indent: "md:ml-24",
  },
]

export function SkillsSection() {
  return (
    <section id="stack" className="mx-auto max-w-[1200px] px-5 pb-28 pt-24 sm:px-8">
      <Reveal>
        <h2 className="mb-3 font-display text-[clamp(36px,4.4vw,56px)] font-extrabold tracking-[-0.03em]">
          The stack, layer by layer
        </h2>
        <p className="mb-10 max-w-[40em] text-lg leading-[1.55] text-body">
          What I reach for at each level of a system.
        </p>
      </Reveal>
      <ul className="flex flex-col gap-2.5">
        {layers.map((l, i) => (
          <Reveal as="li" key={l.name} delay={i * 0.07} className={l.indent}>
            <div
              className={cn(
                "flex flex-wrap items-center gap-x-8 gap-y-3 rounded-[20px] border-[1.5px] px-7 py-[22px] transition-transform duration-300 hover:translate-x-1.5 motion-reduce:hover:translate-x-0",
                l.style
              )}
            >
              <p className="layer-name flex-[0_0_170px] font-bold text-ink">{l.name}</p>
              <p className="flex-[1_1_360px]">{l.items}</p>
            </div>
          </Reveal>
        ))}
      </ul>
      <Reveal>
        <p className="mt-7 text-base text-body">
          I work with Cursor and Claude Code every day for refactors, reviews and faster feature work.
        </p>
      </Reveal>
    </section>
  )
}
