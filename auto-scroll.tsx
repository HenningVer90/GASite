"use client"

import { useEffect, useRef } from "react"

interface NeuronBurstEvent extends CustomEvent {
  detail: { trigger: boolean }
}

declare global {
  interface WindowEventMap {
    "neuron-burst": NeuronBurstEvent
  }
}

export default function AutoScroll() {
  const scrollTimeoutRef = useRef<NodeJS.Timeout>()
  const isScrollingRef = useRef(false)
  const animationFrameRef = useRef<number>()
  const startTimeRef = useRef<number>()
  const isBurstingRef = useRef(false)

  useEffect(() => {
    let currentPosition = 0
    const scrollSpeed = 0.8
    const pauseDuration = 3000
    const burstDuration = 2000

    const smoothScroll = (timestamp: number) => {
      if (isScrollingRef.current || isBurstingRef.current) {
        animationFrameRef.current = requestAnimationFrame(smoothScroll)
        return
      }

      if (!startTimeRef.current) {
        startTimeRef.current = timestamp
      }

      const deltaTime = timestamp - startTimeRef.current
      startTimeRef.current = timestamp

      const maxScroll = document.documentElement.scrollHeight - window.innerHeight

      if (maxScroll <= 0) {
        animationFrameRef.current = requestAnimationFrame(smoothScroll)
        return
      }

      currentPosition += (scrollSpeed * deltaTime) / 16.67

      if (currentPosition >= maxScroll) {
        isBurstingRef.current = true

        // Dispatch custom event to trigger neuron burst
        window.dispatchEvent(
          new CustomEvent("neuron-burst", {
            detail: { trigger: true },
          }),
        )

        // Wait for burst animation, then reset scroll
        scrollTimeoutRef.current = setTimeout(() => {
          currentPosition = 0
          isBurstingRef.current = false
          isScrollingRef.current = true

          scrollTimeoutRef.current = setTimeout(() => {
            isScrollingRef.current = false
            startTimeRef.current = undefined
          }, pauseDuration)
        }, burstDuration)
      } else {
        window.scrollTo({
          top: Math.round(currentPosition),
          behavior: "instant",
        })
      }

      animationFrameRef.current = requestAnimationFrame(smoothScroll)
    }

    const startDelay = setTimeout(() => {
      currentPosition = window.scrollY
      startTimeRef.current = undefined
      animationFrameRef.current = requestAnimationFrame(smoothScroll)

      const handleUserInteraction = () => {
        isScrollingRef.current = true
        isBurstingRef.current = false
        if (scrollTimeoutRef.current) {
          clearTimeout(scrollTimeoutRef.current)
        }
        currentPosition = window.scrollY
        startTimeRef.current = undefined
        scrollTimeoutRef.current = setTimeout(() => {
          isScrollingRef.current = false
        }, 2000)
      }

      window.addEventListener("wheel", handleUserInteraction, { passive: true })
      window.addEventListener("touchstart", handleUserInteraction, { passive: true })
      window.addEventListener("keydown", handleUserInteraction)
      window.addEventListener("mousedown", handleUserInteraction)

      return () => {
        window.removeEventListener("wheel", handleUserInteraction)
        window.removeEventListener("touchstart", handleUserInteraction)
        window.removeEventListener("keydown", handleUserInteraction)
        window.removeEventListener("mousedown", handleUserInteraction)
      }
    }, 1000)

    return () => {
      clearTimeout(startDelay)
      if (scrollTimeoutRef.current) {
        clearTimeout(scrollTimeoutRef.current)
      }
      if (animationFrameRef.current) {
        cancelAnimationFrame(animationFrameRef.current)
      }
    }
  }, [])

  return null // This component doesn't render anything
}
