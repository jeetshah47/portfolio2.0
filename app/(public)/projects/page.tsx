import { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/projects"
import { ProjectArt } from "@/components/illustrations"
import { Line, Stagger, StaggerItem, TextReveal, TiltCard, Unveil } from "@/components/motion"

export const metadata: Metadata = {
  title: "Projects",
  description: "A collection of production systems, client work, and personal projects built by Jeet Shah.",
  alternates: { canonical: "/projects" },
}

const groups = [
  { key: "client", heading: "Client work" },
  { key: "professional", heading: "At Vayana Network" },
  { key: "personal", heading: "Personal projects" },
] as const

function shortTitle(title: string) {
  return title.split(" – ")[0]
}

export default function ProjectsPage() {
  return (
    <div className="at-container pb-28 pt-14 sm:pt-20">
      <div className="at-rise mb-16 max-w-[760px]">
        <h1 className="font-display text-[clamp(52px,7vw,92px)] leading-[0.98] tracking-[-0.02em]">All projects</h1>
        <p className="mt-6 text-lg leading-[1.6] text-smoke sm:text-[19px]">
          Production systems, client work and personal experiments, built to be reliable first.
        </p>
      </div>

      {groups.map(({ key, heading }) => {
        const group = projects.filter((p) => p.category === key)
        if (!group.length) return null
        return (
          <section key={key} className="mb-20">
            <Line />
            <TextReveal text={heading} className="mb-8 pt-6 font-display text-[36px] leading-none" />
            <Stagger className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
              {group.map((project) => (
                <StaggerItem key={project.slug}>
                <Link href={`/projects/${project.slug}`} className="group block h-full">
                <TiltCard className="at-card flex h-full flex-col overflow-hidden rounded-[20px] border border-hairline bg-night-3">
                  <Unveil className="bg-night-2 px-6 pt-6">
                    <ProjectArt slug={project.slug} />
                  </Unveil>
                  <div className="flex flex-1 flex-col p-7">
                    <h3 className="flex items-start justify-between gap-3 font-display text-[32px] leading-[1.05]">
                      {shortTitle(project.title)}
                      <ArrowUpRight size={20} className="at-arrow mt-1.5 shrink-0 text-champagne" aria-hidden="true" />
                    </h3>
                    <p className="mt-3 text-[15px] leading-[1.6] text-smoke">{project.blurb ?? project.tagline}</p>
                    <p className="mt-auto pt-5 text-sm text-champagne">
                      {project.stackLine ?? project.tags.slice(0, 4).join(", ")}
                    </p>
                  </div>
                </TiltCard>
                </Link>
                </StaggerItem>
              ))}
            </Stagger>
          </section>
        )
      })}
    </div>
  )
}
