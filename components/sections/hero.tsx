import { Ring } from "@/components/sections/ring"
import { Magnetic, Parallax, PointerScene } from "@/components/motion"

const names = ["Equitywala", "Phoenix", "Meeko.go", "SupplierScout", "Pitstop"]

export function HeroSection() {
  return (
    <section id="top" className="relative -mt-[84px] overflow-hidden pt-[84px]">
      <PointerScene
        className="relative"
        glowClassName="at-glow pointer-events-none absolute -right-64 -top-[260px] size-[900px] rounded-full"
        artClassName="pointer-events-none absolute right-[max(2.5rem,calc((100vw-1376px)/2+2.5rem))] top-[120px] hidden size-[420px] xl:block"
        art={
          <Parallax className="relative size-full" distance={140}>
            <Ring className="at-ring absolute inset-0" />
            <p className="absolute inset-0 flex items-center justify-center font-display text-[260px] leading-none tracking-[-6px] text-champagne">
              JS
            </p>
          </Parallax>
        }
      >
        <div className="at-container relative pb-12 pt-16 sm:pt-20">
          <div className="relative max-w-[760px]">
            <p className="at-rise mb-7 text-base text-champagne">Senior full stack engineer, available for select engagements</p>
            <h1
              className="at-rise font-display text-[clamp(52px,7vw,92px)] leading-[0.98] tracking-[-0.02em] text-ivory"
              style={{ animationDelay: "0.15s" }}
            >
              Quietly engineering the platforms money moves through.
            </h1>
            <p className="at-rise mt-9 max-w-[540px] text-lg leading-[1.6] text-smoke sm:text-[19px]" style={{ animationDelay: "0.3s" }}>
              Four years building billing, compliance and identity systems in React and Go. Today I run a live research
              subscription platform end to end, alone.
            </p>
            <div className="at-rise mt-11 flex flex-wrap gap-4" style={{ animationDelay: "0.45s" }}>
              <Magnetic>
                <a
                  href="#work"
                  className="inline-flex min-h-[52px] items-center rounded-full bg-champagne px-7 text-[15px] font-semibold text-night transition-colors hover:bg-champagne-hi"
                >
                  View selected work
                </a>
              </Magnetic>
              <Magnetic>
                <a
                  href="/doc/Jeet_Shah_Senior_Full_Stack_ATS_Resume.pdf"
                  download
                  className="inline-flex min-h-[52px] items-center rounded-full border border-ivory/30 px-7 text-[15px] text-ivory transition-colors hover:border-champagne hover:text-champagne"
                >
                  Download résumé
                </a>
              </Magnetic>
            </div>
          </div>

          <ul className="at-rise relative mt-24 flex flex-wrap justify-between gap-x-8 gap-y-3 border-t border-hairline pt-6 text-sm text-mist lg:mt-32" style={{ animationDelay: "0.6s" }}>
            {names.map((n) => (
              <li key={n}>{n}</li>
            ))}
          </ul>
        </div>
      </PointerScene>
    </section>
  )
}
