import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft, ArrowUpRight } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { getProjectBySlug, projects, type CaseStudyIcon } from "@/lib/projects"
import { Reveal } from "@/components/reveal"
import { cn } from "@/lib/utils"

type Props = { params: Promise<{ slug: string }> }

export async function generateStaticParams() {
  return projects.map((p) => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.tagline,
    alternates: { canonical: `/projects/${project.slug}` },
  }
}

const categoryLabel = {
  professional: "At Vayana Network",
  client: "Client work",
  personal: "Personal project",
} as const

function FeatureIcon({ icon, color }: { icon: CaseStudyIcon | "check"; color: string }) {
  const common = {
    width: 44,
    height: 44,
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: color,
    strokeWidth: 1.8,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true,
  }
  switch (icon) {
    case "card":
      return (
        <svg {...common}>
          <rect x="2" y="5" width="20" height="14" rx="3" />
          <path d="M2 10h20M6 15h4" />
        </svg>
      )
    case "shield":
      return (
        <svg {...common}>
          <path d="M12 3l8 3v6c0 4.5-3.4 8.3-8 9-4.6-.7-8-4.5-8-9V6z" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      )
    case "people":
      return (
        <svg {...common}>
          <circle cx="9" cy="8" r="3.5" />
          <path d="M3 20c0-3.3 2.7-6 6-6s6 2.7 6 6M16 4.5a3.5 3.5 0 010 7M21 20c0-2.6-1.6-4.8-4-5.6" />
        </svg>
      )
    case "chart":
      return (
        <svg {...common}>
          <path d="M4 20V10M10 20V4M16 20v-7M22 20H2" />
        </svg>
      )
    case "mail":
      return (
        <svg {...common}>
          <rect x="3" y="5" width="18" height="14" rx="2" />
          <path d="M3 7l9 6 9-6" />
        </svg>
      )
    case "moon":
      return (
        <svg {...common}>
          <path d="M12 3a9 9 0 109 9c-4 0-9-5-9-9z" />
        </svg>
      )
    default:
      return (
        <svg {...common} width={36} height={36}>
          <circle cx="12" cy="12" r="9" />
          <path d="M8.5 12l2.5 2.5 4.5-5" />
        </svg>
      )
  }
}

function shortTitle(title: string) {
  return title.split(" – ")[0]
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params
  const project = getProjectBySlug(slug)
  if (!project) notFound()

  const index = projects.findIndex((p) => p.slug === project.slug)
  const next = projects[(index + 1) % projects.length]
  const cs = project.caseStudy

  const eyebrow = cs?.eyebrow ?? project.org ?? categoryLabel[project.category]
  const heading = cs?.heading ?? shortTitle(project.title)
  const intro = cs?.intro ?? project.description
  const facts =
    cs?.facts ??
    [
      { label: "Type", value: categoryLabel[project.category] },
      { label: "Stack", value: project.stackLine ?? project.tags.slice(0, 3).join(", ") },
      ...(project.liveUrl
        ? [{ label: "Live site", value: project.liveUrl.replace(/^https?:\/\//, ""), href: project.liveUrl }]
        : []),
    ]
  const features =
    cs?.features ??
    project.highlights.map((h) => ({ title: "", body: h, icon: "check" as const, dark: false }))

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    name: project.title,
    description: project.description,
    applicationCategory: "WebApplication",
    author: { "@type": "Person", name: "Jeet Shah" },
    keywords: project.tags.join(", "),
  }

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />

      <div className="mx-auto max-w-[1200px] px-5 pb-4 pt-2 sm:px-8">
        <Link
          href="/projects"
          className="inline-flex min-h-11 items-center gap-2 font-semibold text-ink transition-colors hover:text-cobalt"
        >
          <ArrowLeft size={18} aria-hidden="true" /> All work
        </Link>
      </div>

      <section className="bg-cobalt text-white">
        <div className="js-rise mx-auto flex max-w-[1200px] flex-wrap items-end gap-12 px-5 pb-20 pt-16 sm:px-8 sm:pt-[72px]">
          <div className="min-w-0 flex-[1_1_520px]">
            <p className="mb-4 text-base text-cobalt-soft">{eyebrow}</p>
            <h1 className="mb-5 font-display text-[clamp(40px,6vw,80px)] font-extrabold leading-[0.98] tracking-[-0.035em]">
              {heading}
            </h1>
            <p className="max-w-[36em] text-[19px] leading-[1.55] text-[#EEF2FF]">{intro}</p>
          </div>
          <dl className="grid flex-[0_1_300px] grid-cols-2 gap-5 rounded-3xl bg-white/12 p-6">
            {facts.map((f) => (
              <div key={f.label} className="min-w-0">
                <dt className="text-[13px] text-cobalt-soft">{f.label}</dt>
                <dd className="mt-1 break-words font-semibold">
                  {f.href ? (
                    <a href={f.href} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4">
                      {f.value}
                    </a>
                  ) : (
                    f.value
                  )}
                </dd>
              </div>
            ))}
            {project.githubUrl && (
              <div>
                <dt className="text-[13px] text-cobalt-soft">Code</dt>
                <dd className="mt-1 font-semibold">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 text-white underline underline-offset-4"
                  >
                    <GithubIcon size={14} /> GitHub
                  </a>
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 py-[72px] sm:px-8">
        <Reveal>
          <h2 className="mb-8 font-display text-[clamp(32px,4vw,48px)] font-extrabold tracking-[-0.03em]">
            What I built
          </h2>
        </Reveal>
        <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,340px),1fr))] gap-5">
          {features.map((f, i) => (
            <Reveal as="li" key={i} delay={(i % 3) * 0.06}>
              <div
                className={cn(
                  "h-full rounded-3xl border-[1.5px] p-7",
                  f.dark ? "border-ink bg-ink text-white" : "border-line bg-white"
                )}
              >
                <FeatureIcon icon={f.icon} color={f.dark ? "#F2A93B" : "#2448E8"} />
                {f.title && <h3 className="mb-2 mt-4 text-[21px] font-semibold">{f.title}</h3>}
                <p className={cn("leading-[1.6]", f.title ? "" : "mt-4", f.dark ? "text-[#CBD2E2]" : "text-body")}>
                  {f.body}
                </p>
              </div>
            </Reveal>
          ))}
        </ul>
      </section>

      <section className="mx-auto max-w-[1200px] px-5 pb-24 pt-6 sm:px-8">
        <Reveal>
          <div className="flex flex-wrap gap-8 rounded-[28px] border-[1.5px] border-line bg-white p-7 sm:p-10">
            <div className="min-w-0 flex-[1_1_360px]">
              <h2 className="mb-3 font-display text-[32px] font-extrabold tracking-[-0.02em]">
                {cs?.process?.heading ?? "Want something like this?"}
              </h2>
              <p className="leading-[1.6] text-body">
                {cs?.process?.body ??
                  "I'm open to senior full-time roles and freelance contracts. Tell me what you're building and I'll reply within a day."}
              </p>
            </div>
            <div className="flex flex-[0_1_280px] flex-col justify-center gap-3">
              <a
                href="/#contact"
                className="inline-flex min-h-[52px] items-center justify-center rounded-full bg-cobalt px-7 font-semibold text-white transition-colors hover:bg-cobalt-deep"
              >
                Work with me
              </a>
              {next && next.slug !== project.slug && (
                <Link
                  href={`/projects/${next.slug}`}
                  className="inline-flex min-h-[52px] items-center justify-center gap-1.5 rounded-full border-[1.5px] border-ink px-7 text-center font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
                >
                  Next project: {shortTitle(next.title)} <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              )}
            </div>
          </div>
        </Reveal>
      </section>
    </>
  )
}
