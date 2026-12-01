"use client"

import { usePathname, useRouter } from "next/navigation"
import { useEffect, useRef, useState } from "react"
import { ChevronDown, ChevronUp } from "lucide-react"

const ABOUT_PAGES = [
  { path: "/about", label: "Overview" },
  { path: "/about/mission-vision", label: "Mission & Vision" },
  { path: "/about/team", label: "Team" },
]

type TransitionPhase = {
  phase: "exiting" | "entering"
  direction: "forward" | "back"
} | null

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const router = useRouter()
  const [atBottom, setAtBottom] = useState(false)
  const [atTop, setAtTop] = useState(false)
  const [tx, setTx] = useState<TransitionPhase>(null)
  const navigatingRef = useRef(false)
  const directionRef = useRef<"forward" | "back">("forward")
  const touchStartY = useRef(0)

  const currentIndex = ABOUT_PAGES.findIndex((p) => p.path === pathname)
  const nextPage = currentIndex >= 0 && currentIndex < ABOUT_PAGES.length - 1
    ? ABOUT_PAGES[currentIndex + 1] : null
  const prevPage = currentIndex > 0 ? ABOUT_PAGES[currentIndex - 1] : null

  // On page arrival: reset state, scroll to correct position
  useEffect(() => {
    navigatingRef.current = false
    setAtBottom(false)
    setAtTop(false)

    if (directionRef.current === "back") {
      // Land at the bottom so going back feels continuous
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          window.scrollTo({ top: document.documentElement.scrollHeight, behavior: "instant" as ScrollBehavior })
        })
      })
    }
  }, [pathname])

  // Handle exit → navigate → enter sequence
  useEffect(() => {
    if (!tx || tx.phase !== "exiting") return
    const exitTimer = setTimeout(() => {
      const target = tx.direction === "forward" ? nextPage : prevPage
      if (!target) return
      directionRef.current = tx.direction
      if (tx.direction === "forward") {
        window.scrollTo({ top: 0, behavior: "instant" as ScrollBehavior })
      }
      router.push(target.path)
      setTx({ phase: "entering", direction: tx.direction })
      const enterTimer = setTimeout(() => setTx(null), 400)
      return () => clearTimeout(enterTimer)
    }, 280)
    return () => clearTimeout(exitTimer)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [tx])

  function navigateTo(direction: "forward" | "back") {
    if (navigatingRef.current) return
    navigatingRef.current = true
    setTx({ phase: "exiting", direction })
  }

  // Scroll position tracking
  useEffect(() => {
    const check = () => {
      setAtBottom(window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 60)
      setAtTop(window.scrollY <= 60)
    }
    window.addEventListener("scroll", check, { passive: true })
    check()
    return () => window.removeEventListener("scroll", check)
  }, [pathname])

  // Wheel overscroll
  useEffect(() => {
    const onWheel = (e: WheelEvent) => {
      if (navigatingRef.current) return
      if (e.deltaY > 0 && atBottom && nextPage) navigateTo("forward")
      else if (e.deltaY < 0 && atTop && prevPage) navigateTo("back")
    }
    window.addEventListener("wheel", onWheel, { passive: true })
    return () => window.removeEventListener("wheel", onWheel)
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atBottom, atTop, nextPage, prevPage])

  // Touch overscroll
  useEffect(() => {
    const onStart = (e: TouchEvent) => { touchStartY.current = e.touches[0].clientY }
    const onEnd = (e: TouchEvent) => {
      if (navigatingRef.current) return
      const delta = touchStartY.current - e.changedTouches[0].clientY
      if (delta > 40 && atBottom && nextPage) navigateTo("forward")
      else if (delta < -40 && atTop && prevPage) navigateTo("back")
    }
    window.addEventListener("touchstart", onStart, { passive: true })
    window.addEventListener("touchend", onEnd, { passive: true })
    return () => {
      window.removeEventListener("touchstart", onStart)
      window.removeEventListener("touchend", onEnd)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [atBottom, atTop, nextPage, prevPage])

  const contentClass =
    tx?.phase === "exiting" && tx.direction === "forward" ? "about-exit-up"
    : tx?.phase === "exiting" && tx.direction === "back"    ? "about-exit-down"
    : tx?.phase === "entering" && tx.direction === "forward" ? "about-enter-up"
    : tx?.phase === "entering" && tx.direction === "back"    ? "about-enter-fade"
    : ""

  return (
    <div>
      <div className={contentClass}>
        {children}
      </div>

      {/* Side progress dots — desktop only */}
      <div className="fixed right-5 top-1/2 -translate-y-1/2 z-50 hidden md:flex flex-col gap-3">
        {ABOUT_PAGES.map((page, i) => (
          <button
            key={page.path}
            onClick={() => {
              if (navigatingRef.current) return
              navigatingRef.current = true
              setTx({ phase: "exiting", direction: i > currentIndex ? "forward" : "back" })
            }}
            title={page.label}
            aria-label={`Go to ${page.label}`}
            className={`rounded-full transition-all duration-300 ${
              i === currentIndex
                ? "w-2.5 h-2.5 bg-slate-600 shadow-sm shadow-slate-400"
                : "w-2 h-2 bg-gray-300 hover:bg-gray-500"
            }`}
          />
        ))}
      </div>

      {/* Bottom hint */}
      {nextPage && (
        <div className={`fixed bottom-6 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-1 transition-all duration-300 ${
          atBottom && !tx ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4 pointer-events-none"
        }`}>
          <span className="text-xs text-gray-500 tracking-wide">{nextPage.label}</span>
          <ChevronDown className="w-5 h-5 text-slate-500 animate-bounce" />
        </div>
      )}

      {/* Top hint */}
      {prevPage && (
        <div className={`fixed top-20 left-1/2 -translate-x-1/2 z-50 flex flex-col items-center gap-1 transition-all duration-300 ${
          atTop && !tx ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"
        }`}>
          <ChevronUp className="w-5 h-5 text-slate-500 animate-bounce" />
          <span className="text-xs text-gray-500 tracking-wide">{prevPage.label}</span>
        </div>
      )}
    </div>
  )
}
