"use client"

import { useEffect } from "react"
import { usePathname } from "next/navigation"

/** Pauses SVG (SMIL) animations for visitors who prefer reduced motion. */
export function MotionGuard() {
  const pathname = usePathname()

  useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)")
    const apply = () => {
      document.querySelectorAll("svg").forEach((svg) => {
        if (query.matches) {
          svg.pauseAnimations()
          svg.setCurrentTime(0)
        } else {
          svg.unpauseAnimations()
        }
      })
    }
    apply()
    query.addEventListener("change", apply)
    return () => query.removeEventListener("change", apply)
  }, [pathname])

  return null
}
