import { SystemMap } from "@/components/illustrations"

export function HeroSection() {
  return (
    <section
      id="top"
      className="mx-auto flex max-w-[1200px] flex-wrap items-center gap-12 px-5 pb-24 pt-10 sm:px-8 sm:pt-14"
    >
      <div className="js-rise min-w-0 flex-[1_1_440px]">
        <p className="mb-7 inline-flex items-center gap-2.5 rounded-full border border-line bg-white px-3.5 py-2 text-sm font-medium text-[#3A4256]">
          <span className="js-pulse size-2 rounded-full bg-go" />
          Open to senior roles and freelance contracts
        </p>
        <h1 className="mb-6 font-display text-[clamp(44px,6.4vw,84px)] font-extrabold leading-[0.98] tracking-[-0.035em] text-ink">
          I build the systems behind the screen.
        </h1>
        <p className="mb-9 max-w-[34em] text-[19px] leading-[1.55] text-body">
          I&apos;m Jeet Shah, a full stack and platform engineer in Vadodara. For 4+ years I&apos;ve
          shipped React front ends and concurrent Go services on AWS, from LEI registries to
          subscription billing that has to be right every time.
        </p>
        <div className="flex flex-wrap gap-3.5">
          <a
            href="#work"
            className="inline-flex min-h-[52px] items-center rounded-full bg-cobalt px-7 text-base font-semibold text-white transition-colors hover:bg-cobalt-deep"
          >
            See my work
          </a>
          <a
            href="/doc/Jeet_Shah_Senior_Full_Stack_ATS_Resume.pdf"
            download
            className="inline-flex min-h-[52px] items-center gap-2.5 rounded-full border-[1.5px] border-ink px-6 text-base font-semibold text-ink transition-colors hover:bg-ink hover:text-white"
          >
            <svg aria-hidden="true" width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3v12m0 0-5-5m5 5 5-5M4 21h16" />
            </svg>
            Download resume
          </a>
        </div>
      </div>

      <figure
        className="js-rise m-0 min-w-0 flex-[1_1_480px] rounded-[28px] border border-line bg-white p-6"
        style={{ animationDelay: "0.15s" }}
      >
        <SystemMap />
        <figcaption className="mt-3.5 text-sm text-quiet">
          The shape of most things I build: a clean UI on top, and Go workers doing the dull,
          critical jobs underneath.
        </figcaption>
      </figure>
    </section>
  )
}
