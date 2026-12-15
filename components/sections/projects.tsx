import Link from "next/link"
import { ArrowUpRight } from "lucide-react"
import { getProjectBySlug, type Project } from "@/lib/projects"
import { EquitywalaArt, ProjectArt } from "@/components/illustrations"
import { Line, Reveal, Stagger, StaggerItem, TextReveal, TiltCard, Unveil } from "@/components/motion"

const gridSlugs = [
  { slug: "phoenix-lei-portal", name: "Phoenix LEI portal" },
  { slug: "meeko-go", name: "Meeko.go" },
  { slug: "supplierscout", name: "SupplierScout" },
  { slug: "pitstop", name: "Pitstop" },
]

const alsoSlugs = [
  { slug: "crm-hub", name: "CRM Hub" },
  { slug: "artificium", name: "Artificium" },
  { slug: "heckto", name: "Heckto" },
]

const featurePoints = [
  "Billing across Razorpay, Paytm and PayU",
  "KYC, e-signed agreements and DigiLocker checks",
  "A full customer app redesign in Nov 2026",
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
    <section id="work" className="at-container py-24 sm:py-32 lg:py-36">
      <div className="mb-14 flex flex-wrap items-end justify-between gap-6 sm:mb-16">
        <TextReveal text="Selected work" className="font-display text-[clamp(48px,6vw,76px)] leading-none tracking-[-0.01em]" />
        <Reveal as="p" delay={0.2} className="max-w-[420px] text-[17px] leading-[1.6] text-smoke">
          Products that take payments, check identities and keep an audit trail. Each one is still running.
        </Reveal>
      </div>

      {feature && (
        <Reveal y={60}>
        <Link href={`/projects/${feature.slug}`} className="group block">
        <TiltCard className="at-card grid overflow-hidden rounded-[20px] border border-hairline bg-night-3 lg:grid-cols-[minmax(0,1fr)_minmax(0,560px)] xl:grid-cols-[minmax(0,1fr)_640px]">
          <div className="flex flex-col justify-between gap-10 p-8 sm:p-12 xl:p-14">
            <div>
              <p className="mb-4 text-[15px] text-champagne">{feature.org}</p>
              <h3 className="font-display text-[clamp(40px,4.4vw,60px)] leading-[1.02]">Equitywala research platform</h3>
              <p className="mt-6 text-lg leading-[1.65] text-smoke">{feature.blurb}</p>
            </div>
            <div>
              <ul className="text-base text-smoke">
                {featurePoints.map((p) => (
                  <li key={p} className="border-t border-hairline py-3.5 last:border-b">
                    {p}
                  </li>
                ))}
              </ul>
              <span className="mt-8 inline-flex items-center gap-1.5 text-[15px] font-medium text-champagne">
                Read the case study <ArrowUpRight size={17} className="at-arrow" aria-hidden="true" />
              </span>
            </div>
          </div>
          <Unveil delay={0.2} className="flex items-center border-t border-hairline bg-night-2 lg:border-l lg:border-t-0">
            <EquitywalaArt />
          </Unveil>
        </TiltCard>
        </Link>
        </Reveal>
      )}

      <Stagger className="mt-6 grid gap-6 md:grid-cols-2">
        {grid.map(({ project, name }) => (
          <StaggerItem key={project.slug}>
          <Link href={`/projects/${project.slug}`} className="group block h-full">
          <TiltCard className="at-card flex h-full flex-col overflow-hidden rounded-[20px] border border-hairline bg-night-3">
            <Unveil className="bg-night-2 px-7 pt-7">
              <ProjectArt slug={project.slug} />
            </Unveil>
            <div className="flex flex-1 flex-col p-8 sm:p-9">
              <p className="mb-2.5 text-sm text-mist">{project.org}</p>
              <h3 className="flex items-start justify-between gap-3 font-display text-[40px] leading-[1.05]">
                {name}
                <ArrowUpRight size={22} className="at-arrow mt-2 shrink-0 text-champagne" aria-hidden="true" />
              </h3>
              <p className="mt-3.5 text-base leading-[1.6] text-smoke">{project.blurb ?? project.tagline}</p>
              <p className="mt-auto pt-5 text-sm text-champagne">{project.stackLine}</p>
            </div>
          </TiltCard>
          </Link>
          </StaggerItem>
        ))}
      </Stagger>

      <Line className="mt-16 h-px w-full bg-hairline lg:mt-20" />
      <Stagger className="grid gap-8 pt-8 md:grid-cols-[200px_repeat(3,minmax(0,1fr))]">
        <StaggerItem>
          <h3 className="font-display text-[30px] leading-none">Also built</h3>
        </StaggerItem>
        {also.map(({ project, name }) => (
          <StaggerItem key={project.slug}>
            <Link href={`/projects/${project.slug}`} className="group block text-base leading-[1.55]">
              <span className="block font-medium text-ivory transition-colors group-hover:text-champagne">{name}</span>
              <span className="text-mist">{project.blurb}</span>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>

      <Link href="/projects" className="mt-12 inline-flex items-center gap-1.5 text-[15px] font-medium text-champagne">
        See all projects <ArrowUpRight size={17} aria-hidden="true" />
      </Link>
    </section>
  )
}
