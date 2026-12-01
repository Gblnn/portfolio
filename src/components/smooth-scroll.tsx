import { useEffect } from "react"
import { useLocation } from "react-router-dom"

function isScrollableAncestor(element: EventTarget | null, deltaY: number): boolean {
    let node = element instanceof HTMLElement ? element : null

    while (node && node !== document.body && node !== document.documentElement) {
        const style = window.getComputedStyle(node)
        const overflowY = style.overflowY
        const canScroll =
            (overflowY === "auto" || overflowY === "scroll") &&
            node.scrollHeight > node.clientHeight + 1

        if (canScroll) {
            const atTop = node.scrollTop <= 0 && deltaY < 0
            const atBottom =
                node.scrollTop + node.clientHeight >= node.scrollHeight - 1 && deltaY > 0
            if (!atTop && !atBottom) {
                return true
            }
        }
        node = node.parentElement
    }

    return false
}

function normalizeWheelDelta(event: WheelEvent): number {
    let delta = event.deltaY
    if (event.deltaMode === 1) {
        delta *= 82
    } else if (event.deltaMode === 2) {
        delta *= window.innerHeight
    }
    return delta
}

export default function SmoothScroll() {
    const { pathname } = useLocation()

    useEffect(() => {
        if (typeof window === "undefined") return

        const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)")
        const coarsePointer = window.matchMedia("(pointer: coarse)")
        if (reducedMotion.matches || coarsePointer.matches) return

        let currentY = window.scrollY
        let targetY = window.scrollY
        let rafId: number | null = null
        let lastTime = performance.now()
        let programmaticY: number | null = null

        const getMaxScroll = () =>
            Math.max(0, document.documentElement.scrollHeight - window.innerHeight)

        const stopAnimation = () => {
            if (rafId !== null) {
                window.cancelAnimationFrame(rafId)
                rafId = null
            }
            programmaticY = null
        }

        const step = (now: number) => {
            const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000))
            lastTime = now

            const maxScroll = getMaxScroll()
            targetY = Math.max(0, Math.min(maxScroll, targetY))

            // Frame-rate-independent exponential damping for silky momentum
            const damping = 4.5
            const alpha = 1 - Math.exp(-damping * dt)
            currentY += (targetY - currentY) * alpha

            if (Math.abs(targetY - currentY) < 0.45) {
                currentY = targetY
                programmaticY = Math.round(currentY)
                window.scrollTo({ top: programmaticY, behavior: "instant" })
                stopAnimation()
                return
            }

            programmaticY = currentY
            window.scrollTo({ top: currentY, behavior: "instant" })
            rafId = window.requestAnimationFrame(step)
        }

        const startAnimation = () => {
            if (rafId === null) {
                lastTime = performance.now()
                rafId = window.requestAnimationFrame(step)
            }
        }

        const handleWheel = (event: WheelEvent) => {
            if (event.ctrlKey || event.metaKey || event.defaultPrevented) return
            if (Math.abs(event.deltaX) > Math.abs(event.deltaY) && event.deltaY === 0) return
            if (isScrollableAncestor(event.target, event.deltaY)) return

            event.preventDefault()

            const maxScroll = getMaxScroll()
            const delta = normalizeWheelDelta(event)

            if (rafId === null) {
                currentY = window.scrollY
                targetY = window.scrollY
            }

            targetY = Math.max(0, Math.min(maxScroll, targetY + delta))
            startAnimation()
        }

        const handleNativeScroll = () => {
            // Sync if scroll happened externally (scrollbar drag, keyboard, anchor link, route reset)
            if (
                programmaticY === null ||
                Math.abs(window.scrollY - programmaticY) > 2
            ) {
                currentY = window.scrollY
                targetY = window.scrollY
                stopAnimation()
            }
        }

        const handleResize = () => {
            const maxScroll = getMaxScroll()
            targetY = Math.min(targetY, maxScroll)
            currentY = Math.min(currentY, maxScroll)
        }

        window.addEventListener("wheel", handleWheel, { passive: false })
        window.addEventListener("scroll", handleNativeScroll, { passive: true })
        window.addEventListener("resize", handleResize, { passive: true })

        return () => {
            stopAnimation()
            window.removeEventListener("wheel", handleWheel)
            window.removeEventListener("scroll", handleNativeScroll)
            window.removeEventListener("resize", handleResize)
        }
    }, [pathname])

    return null
}
