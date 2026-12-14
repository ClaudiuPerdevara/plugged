"use client"

import { useCallback, useEffect, useRef, useState } from "react"
import {
  AnimatePresence,
  motion,
  type PanInfo,
  useReducedMotion,
} from "framer-motion"
import { ArrowDown, ArrowLeft, ArrowRight, ChevronsLeft, ChevronsRight } from "lucide-react"
import Link from "next/link"
import { PRODUCTS, CATALOG_IMAGES } from "@/lib/products"

/** Typewriter component — types out `text` character by character.
 *  Re-runs the animation whenever `text` changes (new slide). */
function TypewriterText({
  text,
  speed = 28,
  disabled = false,
}: {
  text: string
  speed?: number
  disabled?: boolean
}) {
  const [displayed, setDisplayed] = useState(disabled ? text : "")
  const rafRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  useEffect(() => {
    if (disabled) {
      setDisplayed(text)
      return
    }
    setDisplayed("")
    let i = 0
    function tick() {
      i++
      setDisplayed(text.slice(0, i))
      if (i < text.length) {
        rafRef.current = setTimeout(tick, speed)
      }
    }
    rafRef.current = setTimeout(tick, 60) // small initial delay so slide transition finishes first
    return () => {
      if (rafRef.current) clearTimeout(rafRef.current)
    }
  }, [text, speed, disabled])

  return (
    <span>
      {displayed}
      {!disabled && displayed.length < text.length && (
        <span className="ml-0.5 inline-block h-[0.85em] w-[2px] translate-y-[0.05em] animate-pulse rounded-sm bg-accent align-middle" />
      )}
    </span>
  )
}

const HERO_BUNDLE_IDS = [
  "racing",
  "opium",
  "y2k",
  "vintage-windbreakers",
  "jeans",
  "sportswear",
] as const

// Short, mobile-first hero copy — one punchy line per slide instead of the
// long product description, so it never overflows on a phone.
const HERO_TAGLINES: Record<string, string> = {
  racing: "The plug others charge €300 for. You pay once.",
  opium: "2,400 dark-core sources. Every piece ever made. Yours forever.",
  y2k: "The wholesale rolodex every Y2K reseller needs but won't share.",
  "vintage-windbreakers": "90s colour-block lots · Grade A/B · Direct EU shipping.",
  jeans: "Levi's, Lee, Wrangler — vintage denim wholesale, properly curated.",
  sportswear: "Nike & Adidas retro lots. Easiest Vinted flips on the market.",
}

// Short, clean hero titles (override the long product names on the slider).
const HERO_TITLES: Record<string, string> = {
  racing: "Racing Jackets",
  sportswear: "Vintage Sportswear",
}

// Rotating messages for the full-width top bar.
const BAR_MESSAGES = [
  "Limited supplier slots — once a source leaks, we pull it.",
  "Vetted links · Instant access · Lifetime updates",
  "Dead link? Free working replacement, guaranteed.",
]

const SLIDES = HERO_BUNDLE_IDS.map((id) => {
  const p = PRODUCTS.find((prod) => prod.id === id)!
  return {
    id: p.id,
    tag: p.tag,
    title: HERO_TITLES[p.id] ?? p.name.replace(" Bundle", "").replace(" & ", " · "),
    subtitle: HERO_TAGLINES[p.id] ?? p.description,
    image: CATALOG_IMAGES[p.id as keyof typeof CATALOG_IMAGES]?.hero ?? p.image,
    href: `/bundle/${p.id}`,
    limited: Boolean(p.limited || p.miniBundle),
  }
})

const SWIPE_THRESHOLD = 70
const AUTOPLAY_MS = 5000

const slideVariants = {
  enter: (dir: number) => ({ x: dir >= 0 ? "100%" : "-100%", opacity: 0 }),
  center: { x: 0, opacity: 1 },
  exit: (dir: number) => ({ x: dir >= 0 ? "-100%" : "100%", opacity: 0 }),
}

export function HeroSlider() {
  const [[index, direction], setState] = useState<[number, number]>([0, 0])
  const [showHint, setShowHint] = useState(false)
  const [msgIndex, setMsgIndex] = useState(0)
  const reduceMotion = useReducedMotion()

  // Cycle the top-bar message every 4.5s.
  useEffect(() => {
    const t = setInterval(
      () => setMsgIndex((i) => (i + 1) % BAR_MESSAGES.length),
      4500,
    )
    return () => clearInterval(t)
  }, [])

  const paginate = useCallback((dir: number) => {
    setState(([prev]) => [(prev + dir + SLIDES.length) % SLIDES.length, dir])
  }, [])

  const goTo = useCallback((next: number) => {
    setState(([prev]) => [next, next > prev ? 1 : -1])
  }, [])

  // Auto-advance every 5s. Depending on `index` means the timer is fully reset
  // to 0 whenever the slide changes — including manual swipes / arrows / dots.
  // (No pause-on-hover: the hero fills the whole viewport, so hovering would
  // otherwise keep it permanently paused on desktop.)
  useEffect(() => {
    if (reduceMotion) return
    const timer = setTimeout(() => paginate(1), AUTOPLAY_MS)
    return () => clearTimeout(timer)
  }, [index, paginate, reduceMotion])

  const onDragEnd = (_: unknown, info: PanInfo) => {
    setShowHint(false)
    if (info.offset.x < -SWIPE_THRESHOLD) paginate(1)
    else if (info.offset.x > SWIPE_THRESHOLD) paginate(-1)
  }

  // One-time "swipe" hint on mobile so users know the hero is draggable.
  useEffect(() => {
    if (typeof window === "undefined") return
    try {
      if (localStorage.getItem("plugged-swipe-hint")) return
    } catch {}
    if (!window.matchMedia("(max-width: 767px)").matches) return
    setShowHint(true)
    try {
      localStorage.setItem("plugged-swipe-hint", "1")
    } catch {}
    const t = setTimeout(() => setShowHint(false), 1600)
    return () => clearTimeout(t)
  }, [])

  // Preload neighbouring slides so a swipe-in is never blank. Images are tiny
  // WebP now, so this is effectively free.
  useEffect(() => {
    const next = (index + 1) % SLIDES.length
    const prev = (index - 1 + SLIDES.length) % SLIDES.length
    ;[next, prev].forEach((i) => {
      const img = new window.Image()
      img.src = SLIDES[i].image
    })
  }, [index])

  const slide = SLIDES[index]

  return (
    <section
      id="top"
      className="relative h-[100svh] w-full overflow-hidden bg-background"
      aria-roledescription="carousel"
      aria-label="Featured fashion styles"
    >
      {/* Preload the first hero image (LCP) as early as possible. */}
      <link rel="preload" as="image" href={SLIDES[0].image} fetchPriority="high" />

      {/* Full-width cycling announcement bar — spans edge to edge. */}
      <div
        className="pointer-events-none absolute inset-x-0 top-[60px] z-10 border-y border-accent/20 bg-background/70 backdrop-blur-md md:top-[68px]"
        data-testid="hero-main-headline"
      >
        <div className="flex min-h-[38px] items-center justify-center gap-2.5 px-5 py-2 md:px-8">
          <span className="size-1.5 shrink-0 rounded-full bg-accent" />
          <AnimatePresence mode="wait" initial={false}>
            <motion.span
              key={msgIndex}
              initial={{ opacity: 0, y: 6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.4 }}
              className="text-center text-[10.5px] font-medium tracking-wide text-foreground/90 md:text-xs"
            >
              {BAR_MESSAGES[msgIndex]}
            </motion.span>
          </AnimatePresence>
        </div>
      </div>


      <AnimatePresence custom={direction} initial={false}>
        <motion.div
          key={slide.id}
          custom={direction}
          variants={slideVariants}
          initial="enter"
          animate="center"
          exit="exit"
          transition={{
            x: { type: "spring", stiffness: 260, damping: 32, mass: 0.9 },
            opacity: { duration: 0.35 },
          }}
          drag="x"
          dragConstraints={{ left: 0, right: 0 }}
          dragElastic={0.16}
          onDragEnd={onDragEnd}
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
        >
          <img
            src={slide.image}
            alt={`${slide.title} — ${slide.tag}`}
            draggable={false}
            fetchPriority={index === 0 ? "high" : "auto"}
            decoding="async"
            className="pointer-events-none h-full w-full object-cover"
          />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-background via-background/50 to-background/10" />
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-background/80 via-background/20 to-transparent" />

          <div className="absolute inset-0 mx-auto flex max-w-7xl flex-col justify-end px-5 pb-28 md:px-8 md:pb-28">
            <div className="max-w-2xl">
              <p className="mb-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-accent md:text-sm">
                Supplier lists for Vinted &amp; Depop resellers · from €7
              </p>
              <h1 className="text-balance font-heading text-[1.75rem] font-bold leading-[1.05] tracking-tight text-foreground text-glow sm:text-4xl md:text-7xl md:leading-[0.95]">
                <TypewriterText
                  key={slide.id}
                  text={slide.title}
                  speed={26}
                  disabled={!!reduceMotion}
                />
              </h1>
              <p className="mt-2 max-w-md text-pretty text-sm leading-relaxed text-muted-foreground md:mt-4 md:text-lg">
                {slide.subtitle}
              </p>
              <div className="mt-5 flex flex-wrap items-center gap-3 md:mt-7 md:gap-4">
                <Link
                  href={slide.href}
                  data-testid="hero-browse-bundles"
                  className="rounded-full bg-foreground px-5 py-2.5 text-xs font-semibold text-background transition-transform duration-300 hover:scale-[1.03] hover:bg-accent hover:text-accent-foreground sm:px-7 sm:py-3 sm:text-sm"
                >
                  Get This Bundle
                </Link>
                <Link
                  href="/drops"
                  className="rounded-full border border-border px-5 py-2.5 text-xs font-semibold text-foreground/70 transition-colors hover:border-accent/60 hover:text-accent sm:px-7 sm:py-3 sm:text-sm"
                >
                  Browse All →
                </Link>
              </div>
            </div>
          </div>
        </motion.div>
      </AnimatePresence>

      {/* Edge arrows — always visible (mobile + desktop), pinned to the
          left/right edges, and cycle infinitely through the slides. */}
      <button
        type="button"
        onClick={() => paginate(-1)}
        aria-label="Previous slide"
        data-testid="hero-prev"
        className="absolute left-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent md:left-5 md:grid"
      >
        <ArrowLeft className="size-4" />
      </button>
      <button
        type="button"
        onClick={() => paginate(1)}
        aria-label="Next slide"
        data-testid="hero-next"
        className="absolute right-3 top-1/2 z-20 hidden size-11 -translate-y-1/2 place-items-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-colors hover:border-accent hover:text-accent md:right-5 md:grid"
      >
        <ArrowRight className="size-4" />
      </button>

      <div className="absolute bottom-9 left-1/2 z-20 flex -translate-x-1/2 items-center gap-3">
        <button
          type="button"
          onClick={() => paginate(-1)}
          aria-label="Previous slide"
          data-testid="hero-prev-mobile"
          className="grid size-8 place-items-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-colors active:border-accent active:text-accent md:hidden"
        >
          <ArrowLeft className="size-4" />
        </button>
        <div className="flex items-center gap-2.5">
          {SLIDES.map((s, i) => (
            <button
              key={s.id}
              type="button"
              onClick={() => goTo(i)}
              aria-label={`Go to ${s.tag}`}
              aria-current={i === index}
              data-testid={`hero-dot-${i}`}
              className={`relative h-1.5 overflow-hidden rounded-full transition-all duration-500 ${
                i === index
                  ? "w-8 bg-foreground/20"
                  : "w-2.5 bg-foreground/30 hover:bg-foreground/60"
              }`}
            >
              {i === index && !reduceMotion && (
                <motion.span
                  key={index}
                  className="absolute inset-y-0 left-0 rounded-full bg-accent"
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: AUTOPLAY_MS / 1000, ease: "linear" }}
                />
              )}
            </button>
          ))}
        </div>
        <button
          type="button"
          onClick={() => paginate(1)}
          aria-label="Next slide"
          data-testid="hero-next-mobile"
          className="grid size-8 place-items-center rounded-full border border-border bg-background/40 text-foreground backdrop-blur-md transition-colors active:border-accent active:text-accent md:hidden"
        >
          <ArrowRight className="size-4" />
        </button>
      </div>

      {/* Mobile-only one-time swipe hint — discreet grey chevrons at the edges */}
      <AnimatePresence>
        {showHint && !reduceMotion && (
          <div data-testid="hero-swipe-hint" className="md:hidden">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55, x: [0, -4, 0] }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.3 },
                x: { duration: 1, repeat: Infinity, ease: "easeInOut" },
              }}
              className="pointer-events-none absolute left-2 top-1/2 z-30 -translate-y-1/2 text-muted-foreground"
            >
              <ChevronsLeft className="size-7" />
            </motion.div>
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 0.55, x: [0, 4, 0] }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 0.3 },
                x: { duration: 1, repeat: Infinity, ease: "easeInOut" },
              }}
              className="pointer-events-none absolute right-2 top-1/2 z-30 -translate-y-1/2 text-muted-foreground"
            >
              <ChevronsRight className="size-7" />
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <a
        href="#products"
        className="absolute bottom-7 right-5 z-20 flex items-center gap-2 text-xs font-medium uppercase tracking-[0.2em] text-muted-foreground transition-colors hover:text-foreground md:right-20"
      >
        <span className="hidden md:inline">Scroll</span>
        <motion.span
          animate={reduceMotion ? undefined : { y: [0, 5, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          className="grid size-7 place-items-center rounded-full border border-border bg-background/40 backdrop-blur-md"
        >
          <ArrowDown className="size-3.5" />
        </motion.span>
      </a>
    </section>
  )
}
