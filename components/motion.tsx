"use client"

import { useEffect, useRef, useState } from "react"
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type Variants,
} from "framer-motion"

/**
 * True once the page has mounted in the browser and the visitor hasn't asked for reduced motion.
 * With fine set, it also needs a mouse or trackpad. It starts false so the server and the first
 * browser render match.
 */
function useLive(fine = false) {
  const reduce = useReducedMotion()
  const [ok, setOk] = useState(false)
  useEffect(() => {
    setOk(!fine || window.matchMedia("(hover: hover) and (pointer: fine)").matches)
  }, [fine])
  return ok && !reduce
}

const ease = [0.16, 1, 0.3, 1] as const
const viewport = { once: true, margin: "0px 0px -12% 0px" }

type Tag = "div" | "li" | "ul" | "ol" | "p" | "span"

/** Lifts a block into place with a soft focus pull the first time it scrolls into view. */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 40,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  delay?: number
  y?: number
  as?: Tag
}) {
  const M = motion[as] as typeof motion.div
  return (
    <M
      className={className}
      initial={{ opacity: 0, y, filter: "blur(8px)" }}
      whileInView={{ opacity: 1, y: 0, filter: "blur(0px)" }}
      viewport={viewport}
      transition={{ duration: 1, delay, ease }}
    >
      {children}
    </M>
  )
}

/** Brings a heading in word by word, each word rising out of its own mask. */
export function TextReveal({
  text,
  as = "h2",
  className,
  delay = 0,
}: {
  text: string
  as?: "h1" | "h2" | "h3" | "p"
  className?: string
  delay?: number
}) {
  const M = motion[as] as typeof motion.h2
  const words = text.split(" ")
  return (
    <M
      className={className}
      initial="hidden"
      whileInView="show"
      viewport={viewport}
      transition={{ staggerChildren: 0.06, delayChildren: delay }}
    >
      {words.map((w, i) => (
        <span key={i} className="inline-block overflow-hidden pb-[0.12em] align-top -mb-[0.12em]">
          <motion.span
            className="inline-block"
            variants={{
              hidden: { y: "110%", rotate: 4 },
              show: { y: "0%", rotate: 0, transition: { duration: 0.9, ease } },
            }}
          >
            {w}
          </motion.span>
          {i < words.length - 1 ? " " : null}
        </span>
      ))}
    </M>
  )
}

const groupVariants: Variants = { hidden: {}, show: { transition: { staggerChildren: 0.12 } } }
const itemVariants: Variants = {
  hidden: { opacity: 0, y: 48, filter: "blur(8px)" },
  show: { opacity: 1, y: 0, filter: "blur(0px)", transition: { duration: 1, ease } },
}

/** A list whose items arrive one after another as it scrolls into view. */
export function Stagger({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  as?: Tag
}) {
  const M = motion[as] as typeof motion.div
  return (
    <M className={className} variants={groupVariants} initial="hidden" whileInView="show" viewport={viewport}>
      {children}
    </M>
  )
}

export function StaggerItem({
  children,
  className,
  as = "div",
}: {
  children: React.ReactNode
  className?: string
  as?: Tag
}) {
  const M = motion[as] as typeof motion.div
  return (
    <M className={className} variants={itemVariants}>
      {children}
    </M>
  )
}

/** A hairline that draws itself from left to right. */
export function Line({ className, delay = 0 }: { className?: string; delay?: number }) {
  return (
    <motion.div
      aria-hidden="true"
      className={className ?? "h-px w-full bg-hairline"}
      style={{ originX: 0 }}
      initial={{ scaleX: 0 }}
      whileInView={{ scaleX: 1 }}
      viewport={viewport}
      transition={{ duration: 1.4, delay, ease }}
    />
  )
}

/**
 * Uncovers a drawing from the bottom up while it settles from a slight zoom.
 * Line drawings inside it with the at-draw class trace themselves once it is in view.
 */
export function Unveil({ children, className, delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const [seen, setSeen] = useState(false)
  return (
    <motion.div
      className={className}
      data-inview={seen ? "true" : "false"}
      initial={{ clipPath: "inset(100% 0% 0% 0%)" }}
      whileInView={{ clipPath: "inset(0% 0% 0% 0%)" }}
      onViewportEnter={() => setSeen(true)}
      viewport={viewport}
      transition={{ duration: 1.3, delay, ease }}
    >
      <motion.div
        initial={{ scale: 1.08 }}
        whileInView={{ scale: 1 }}
        viewport={viewport}
        transition={{ duration: 1.6, delay, ease }}
      >
        {children}
      </motion.div>
    </motion.div>
  )
}

/** A band that grows from an inset rounded card to full width as it scrolls up the screen. */
export function ExpandPanel({ children, className, id }: { children: React.ReactNode; className?: string; id?: string }) {
  const live = useLive()
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "start 0.3"] })
  const clipPath = useTransform(
    scrollYProgress,
    [0, 1],
    ["inset(6% 5% 0% 5% round 40px)", "inset(0% 0% 0% 0% round 0px)"]
  )
  return (
    <motion.section ref={ref} id={id} className={className} style={live ? { clipPath } : undefined}>
      {children}
    </motion.section>
  )
}

/** Moves its children slower than the page as you scroll, for depth behind the hero. */
export function Parallax({ children, className, distance = 160 }: { children: React.ReactNode; className?: string; distance?: number }) {
  const live = useLive()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] })
  const y = useTransform(scrollYProgress, [0, 1], [0, distance])
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0])
  return (
    <motion.div ref={ref} className={className} style={live ? { y, opacity } : undefined}>
      {children}
    </motion.div>
  )
}

/**
 * A card that tilts toward the cursor in 3D, with a soft champagne light that follows the pointer.
 * On touch screens and with reduced motion it stays flat.
 */
export function TiltCard({ children, className }: { children: React.ReactNode; className?: string }) {
  const live = useLive(true)
  const ref = useRef<HTMLDivElement>(null)
  const px = useMotionValue(0.5)
  const py = useMotionValue(0.5)
  const sx = useSpring(px, { stiffness: 160, damping: 20 })
  const sy = useSpring(py, { stiffness: 160, damping: 20 })
  const rotateX = useTransform(sy, [0, 1], [5, -5])
  const rotateY = useTransform(sx, [0, 1], [-6, 6])
  const lx = useTransform(sx, (v) => `${v * 100}%`)
  const ly = useTransform(sy, (v) => `${v * 100}%`)
  const light = useMotionTemplate`radial-gradient(520px circle at ${lx} ${ly}, rgb(203 176 138 / 0.14), transparent 60%)`
  const [hover, setHover] = useState(false)

  if (!live) return <div className={className}>{children}</div>

  return (
    <div style={{ perspective: 1200 }} className="h-full">
      <motion.div
        ref={ref}
        className={`relative h-full ${className ?? ""}`}
        style={{ rotateX, rotateY, transformStyle: "preserve-3d" }}
        onPointerMove={(e) => {
          const r = ref.current?.getBoundingClientRect()
          if (!r) return
          px.set((e.clientX - r.left) / r.width)
          py.set((e.clientY - r.top) / r.height)
        }}
        onPointerEnter={() => setHover(true)}
        onPointerLeave={() => {
          setHover(false)
          px.set(0.5)
          py.set(0.5)
        }}
        whileHover={{ scale: 1.01 }}
        transition={{ type: "spring", stiffness: 200, damping: 22 }}
      >
        {children}
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-[inherit]"
          style={{ background: light, opacity: hover ? 1 : 0, transition: "opacity 0.4s ease" }}
        />
      </motion.div>
    </div>
  )
}

/** Pulls a button a little toward the pointer while it hovers, then springs back. */
export function Magnetic({ children, strength = 0.3 }: { children: React.ReactNode; strength?: number }) {
  const live = useLive(true)
  const ref = useRef<HTMLSpanElement>(null)
  const x = useSpring(0, { stiffness: 220, damping: 16 })
  const y = useSpring(0, { stiffness: 220, damping: 16 })
  if (!live) return <>{children}</>
  return (
    <motion.span
      ref={ref}
      className="inline-flex"
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = ref.current?.getBoundingClientRect()
        if (!r) return
        x.set((e.clientX - (r.left + r.width / 2)) * strength)
        y.set((e.clientY - (r.top + r.height / 2)) * strength)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.span>
  )
}

/**
 * Follows the pointer across the whole hero: the monogram leans toward it and the glow drifts after it.
 */
export function PointerScene({
  children,
  className,
  glowClassName,
  artClassName,
  art,
}: {
  children: React.ReactNode
  className?: string
  glowClassName?: string
  artClassName?: string
  art: React.ReactNode
}) {
  const live = useLive(true)
  const nx = useMotionValue(0)
  const ny = useMotionValue(0)
  const sx = useSpring(nx, { stiffness: 60, damping: 18 })
  const sy = useSpring(ny, { stiffness: 60, damping: 18 })
  const artX = useTransform(sx, (v) => v * 28)
  const artY = useTransform(sy, (v) => v * 22)
  const artRY = useTransform(sx, (v) => v * 12)
  const artRX = useTransform(sy, (v) => v * -10)
  const glowX = useTransform(sx, (v) => v * 120)
  const glowY = useTransform(sy, (v) => v * 90)

  return (
    <div
      className={className}
      onPointerMove={
        live
          ? (e) => {
              const r = e.currentTarget.getBoundingClientRect()
              nx.set(((e.clientX - r.left) / r.width) * 2 - 1)
              ny.set(((e.clientY - r.top) / r.height) * 2 - 1)
            }
          : undefined
      }
      onPointerLeave={
        live
          ? () => {
              nx.set(0)
              ny.set(0)
            }
          : undefined
      }
    >
      <motion.div aria-hidden="true" className={glowClassName} style={live ? { x: glowX, y: glowY } : undefined} />
      <div style={{ perspective: 900 }} className={artClassName}>
        <motion.div
          className="relative size-full"
          style={live ? { x: artX, y: artY, rotateX: artRX, rotateY: artRY } : undefined}
        >
          {art}
        </motion.div>
      </div>
      {children}
    </div>
  )
}
