import { Metadata } from "next"
import { notFound } from "next/navigation"
import Link from "next/link"
import { ArrowLeft } from "lucide-react"
import { GithubIcon } from "@/components/icons"
import { getProjectBySlug, projects } from "@/lib/projects"
import { ProjectArt } from "@/components/illustrations"
import { Line, Magnetic, Reveal, Stagger, StaggerItem, TextReveal, Unveil } from "@/components/motion"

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

      <section className="relative overflow-hidden">
        <div aria-hidden="true" className="at-glow pointer-events-none absolute -right-96 -top-72 size-[900px] rounded-full" />
        <div className="at-container relative pt-6">
          <Link
            href="/projects"
            className="inline-flex min-h-11 items-center gap-2 text-[15px] text-smoke transition-colors hover:text-champagne"
          >
            <ArrowLeft size={17} aria-hidden="true" /> All work
          </Link>

          <div className="at-rise pt-10 sm:pt-14">
            <p className="mb-6 text-base text-champagne">{eyebrow}</p>
            <h1 className="max-w-[1060px] font-display text-[clamp(48px,7vw,96px)] leading-[0.98] tracking-[-0.02em]">
              {heading}
            </h1>
          </div>

          <div className="mt-14 grid gap-12 lg:grid-cols-[minmax(0,1fr)_minmax(0,520px)] lg:gap-24">
            <p className="max-w-[620px] text-lg leading-[1.65] text-smoke sm:text-[19px]">{intro}</p>
            <dl className="grid grid-cols-2 gap-x-10 gap-y-6 text-base">
              {facts.map((f) => (
                <div key={f.label} className="min-w-0">
                  <dt className="text-sm text-mist">{f.label}</dt>
                  <dd className="mt-1.5 break-words">
                    {f.href ? (
                      <a
                        href={f.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-champagne underline decoration-champagne/40 underline-offset-[5px] hover:decoration-champagne"
                      >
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
                  <dt className="text-sm text-mist">Code</dt>
                  <dd className="mt-1.5">
                    <a
                      href={project.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-champagne underline decoration-champagne/40 underline-offset-[5px] hover:decoration-champagne"
                    >
                      <GithubIcon size={14} /> GitHub
                    </a>
                  </dd>
                </div>
              )}
            </dl>
          </div>

          <Unveil delay={0.3} className="mt-16 overflow-hidden rounded-[20px] border border-hairline bg-night-2 px-4 py-4 sm:px-16 lg:px-48">
            <ProjectArt slug={project.slug} />
          </Unveil>
        </div>
      </section>

      <section className="at-container grid gap-10 py-24 sm:py-32 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-24">
        <TextReveal text="What I built" className="font-display text-[clamp(44px,5vw,64px)] leading-none" />
        <Stagger as="ul" className="grid gap-x-14 md:grid-cols-2">
          {features.map((f, i) => (
            <StaggerItem as="li" key={i} className="py-9">
              <Line className="-mt-9 mb-9 h-px w-full bg-hairline" />
              {f.title && <h3 className="font-display text-[32px] leading-[1.1]">{f.title}</h3>}
              <p className={f.title ? "mt-4 text-[17px] leading-[1.65] text-smoke" : "text-[17px] leading-[1.65] text-smoke"}>
                {f.body}
              </p>
            </StaggerItem>
          ))}
        </Stagger>
      </section>

      <section className="bg-ivory text-night">
        <div className="at-container grid gap-10 py-24 sm:py-28 lg:grid-cols-[minmax(0,360px)_minmax(0,1fr)] lg:gap-24">
          <TextReveal
            text={cs?.process?.heading ?? "Want something like this?"}
            className="font-display text-[clamp(44px,5vw,64px)] leading-none"
          />
          <Reveal delay={0.2}>
            <p className="max-w-[720px] text-lg leading-[1.7] text-plum sm:text-xl">
              {cs?.process?.body ??
                "I'm open to senior full-time roles and freelance contracts. Tell me what you're building and I'll reply within a working day."}
            </p>
            <div className="mt-10">
              <Magnetic>
                <a
                  href="/#contact"
                  className="inline-flex min-h-[52px] items-center rounded-full bg-night px-7 text-[15px] font-semibold text-ivory transition-colors hover:bg-plum"
                >
                  Work with me
                </a>
              </Magnetic>
            </div>
          </Reveal>
        </div>
      </section>

      {next && next.slug !== project.slug && (
        <section className="at-container py-24 sm:py-28">
          <Reveal>
            <Link href={`/projects/${next.slug}`} className="group block">
              <p className="mb-4 text-[15px] text-mist">Next project</p>
              <p className="font-display text-[clamp(44px,6vw,76px)] leading-none transition-colors group-hover:text-champagne">
                {shortTitle(next.title)}
              </p>
            </Link>
          </Reveal>
        </section>
      )}
    </>
  )
}
