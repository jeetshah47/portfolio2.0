import { Metadata } from "next"
import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { projects } from "@/lib/projects"
import { ProjectArt } from "@/components/illustrations"
import { Reveal } from "@/components/reveal"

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
    <div className="mx-auto max-w-[1200px] px-5 pb-24 pt-10 sm:px-8 sm:pt-14">
      <div className="js-rise mb-14">
        <h1 className="mb-4 font-display text-[clamp(44px,6vw,80px)] font-extrabold leading-[0.98] tracking-[-0.035em]">
          All projects
        </h1>
        <p className="max-w-[40em] text-[19px] leading-[1.55] text-body">
          Production systems, client work and personal experiments, built to be reliable first.
        </p>
      </div>

      {groups.map(({ key, heading }) => {
        const group = projects.filter((p) => p.category === key)
        if (!group.length) return null
        return (
          <section key={key} className="mb-16">
            <h2 className="mb-6 font-display text-[28px] font-bold">{heading}</h2>
            <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
              {group.map((project, i) => {
                return (
                  <Reveal key={project.slug} delay={(i % 3) * 0.06} className="h-full">
                    <Link
                      href={`/projects/${project.slug}`}
                      className="js-card group flex h-full flex-col gap-3 rounded-3xl border-[1.5px] border-line bg-white p-6 text-ink"
                    >
                      <ProjectArt slug={project.slug} />
                      <div className="flex items-start justify-between gap-2">
                        <h3 className="font-display text-[22px] font-extrabold leading-tight">
                          {shortTitle(project.title)}
                        </h3>
                        <ArrowUpRight
                          size={20}
                          className="mt-1 shrink-0 text-quiet transition-[color,transform] group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-cobalt"
                        />
                      </div>
                      <p className="leading-[1.55] text-body">{project.blurb ?? project.tagline}</p>
                      <p className="mt-auto pt-2 text-sm font-semibold text-cobalt">
                        {project.stackLine ?? project.tags.slice(0, 4).join(", ")}
                      </p>
                    </Link>
                  </Reveal>
                )
              })}
            </div>
          </section>
        )
      })}
    </div>
  )
}
