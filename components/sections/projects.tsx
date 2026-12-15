import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getProjectBySlug, type Project } from "@/lib/projects"
import { EquitywalaArt, ProjectArt } from "@/components/illustrations"
import { Reveal } from "@/components/reveal"

const gridSlugs = [
  { slug: "phoenix-lei-portal", name: "Phoenix, LEI portal" },
  { slug: "meeko-go", name: "Meeko.go, org management" },
  { slug: "supplierscout", name: "SupplierScout" },
  { slug: "pitstop", name: "Pitstop" },
]

const alsoSlugs = [
  { slug: "crm-hub", name: "CRM Hub" },
  { slug: "artificium", name: "Artificium" },
  { slug: "heckto", name: "Heckto" },
]

function pick(list: { slug: string; name: string }[]) {
  return list
    .map(({ slug, name }) => {
      const project = getProjectBySlug(slug)
      return project ? { project, name } : null
    })
    .filter((x): x is { project: Project; name: string } => x !== null)
}

export function ProjectsSection() {
  const feature = getProjectBySlug("ssit-equitywala")
  const grid = pick(gridSlugs)
  const also = pick(alsoSlugs)

  return (
    <section id="work" className="mx-auto max-w-[1200px] px-5 pb-12 pt-24 sm:px-8 sm:pt-28">
      <Reveal>
        <h2 className="mb-3 font-display text-[clamp(36px,4.4vw,56px)] font-extrabold tracking-[-0.03em]">
          Selected work
        </h2>
        <p className="mb-12 max-w-[40em] text-lg leading-[1.55] text-body">
          Live platforms I own, services I designed at Vayana, and tools I built for clients.
        </p>
      </Reveal>

      <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] gap-6">
        {feature && (
          <Reveal className="col-span-full">
            <Link
              href={`/projects/${feature.slug}`}
              className="js-card group flex flex-wrap gap-8 rounded-[28px] border-2 border-cobalt bg-cobalt p-7 text-white sm:p-9"
            >
              <div className="min-w-0 flex-[1_1_360px]">
                <p className="mb-3 text-[15px] text-cobalt-soft">{feature.org}</p>
                <h3 className="mb-3.5 font-display text-[clamp(30px,3.4vw,40px)] font-extrabold leading-tight tracking-[-0.02em]">
                  SSIT Finserv, Equitywala
                </h3>
                <p className="mb-6 text-[17px] leading-[1.55] text-[#EEF2FF]">{feature.blurb}</p>
                <ul className="mb-6 flex flex-wrap gap-2 text-[13px] font-semibold">
                  {["Node.js", "React with Vite", "AWS", "Razorpay, Paytm, PayU"].map((t) => (
                    <li key={t} className="rounded-full bg-white/15 px-3 py-1.5">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="inline-flex items-center gap-1.5 font-semibold">
                  Read the case study
                  <ArrowUpRight size={18} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
                </span>
              </div>
              <EquitywalaArt className="h-auto min-w-0 max-w-[420px] flex-[1_1_280px] self-center" />
            </Link>
          </Reveal>
        )}

        {grid.map(({ project, name }, i) => {
          return (
            <Reveal key={project.slug} delay={(i % 2) * 0.08} className="h-full">
              <Link
                href={`/projects/${project.slug}`}
                className="js-card flex h-full flex-col gap-4 rounded-3xl border-[1.5px] border-line bg-white p-7 text-ink"
              >
                <ProjectArt slug={project.slug} />
                <p className="text-sm text-quiet">{project.org}</p>
                <h3 className="font-display text-[26px] font-extrabold leading-tight">{name}</h3>
                <p className="text-base leading-[1.55] text-body">{project.blurb ?? project.tagline}</p>
                <p className="mt-auto pt-1 text-sm font-semibold text-cobalt">{project.stackLine}</p>
              </Link>
            </Reveal>
          )
        })}
      </div>

      <Reveal>
        <h3 className="mb-2 mt-16 font-display text-2xl font-bold">Also built</h3>
        <ul className="border-t-[1.5px] border-line">
          {also.map(({ project, name }) => (
            <li key={project.slug}>
              <Link
                href={`/projects/${project.slug}`}
                className="group flex flex-wrap justify-between gap-x-6 gap-y-2 border-b-[1.5px] border-line py-5 text-ink transition-colors hover:text-cobalt"
              >
                <span className="text-lg font-semibold">{name}</span>
                <span className="flex-[1_1_280px] text-body">{project.blurb}</span>
                <span className="inline-flex items-center gap-1 text-quiet">
                  {project.stackLine}
                  <ArrowUpRight size={16} className="opacity-0 transition-opacity group-hover:opacity-100" />
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <Link
          href="/projects"
          className="mt-8 inline-flex min-h-11 items-center gap-2 font-semibold text-cobalt hover:text-cobalt-deep"
        >
          See all projects <ArrowUpRight size={18} />
        </Link>
      </Reveal>
    </section>
  )
}
