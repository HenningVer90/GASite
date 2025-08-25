"use client"

import { useEffect, useState } from "react"

export default function HeroSection() {
  const [currentTime, setCurrentTime] = useState("")

  useEffect(() => {
    const updateTime = () => {
      setCurrentTime(
        new Date().toLocaleTimeString("en-US", {
          hour12: false,
          hour: "2-digit",
          minute: "2-digit",
          second: "2-digit",
        }),
      )
    }

    updateTime()
    const interval = setInterval(updateTime, 1000)
    return () => clearInterval(interval)
  }, [])

  return (
    <section className="min-h-screen flex items-center justify-center relative overflow-hidden bg-gradient-to-br from-background via-card to-secondary/10">
      {/* Animated background elements */}
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-accent/30 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-primary/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="container mx-auto px-8 text-center relative z-10">
        <div className="fade-in-up">
          <h1 className="text-8xl md:text-9xl font-mono font-black mb-8 gradient-text leading-tight">TECH NEWS</h1>
          <h2 className="text-6xl md:text-7xl font-mono font-bold text-foreground mb-12">AUGUST 2025</h2>

          <div className="glass-effect rounded-2xl p-8 mb-12 max-w-4xl mx-auto pulse-glow">
            <p className="text-2xl md:text-3xl font-sans text-foreground leading-relaxed">
              Latest developments in AI, technology, and digital innovation. Real-time updates from the world's leading
              tech companies.
            </p>
          </div>

          <div className="flex justify-center items-center space-x-12 text-accent font-mono text-2xl">
            <div className="flex items-center space-x-4">
              <div className="w-4 h-4 bg-accent rounded-full animate-pulse"></div>
              <span>LIVE</span>
            </div>
            <div className="text-3xl font-bold">{currentTime}</div>
            <div className="flex items-center space-x-4">
              <span>UTC</span>
              <div className="w-4 h-4 bg-accent rounded-full animate-pulse"></div>
            </div>
          </div>
        </div>

        <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 animate-bounce">
          <div className="w-8 h-12 border-2 border-accent rounded-full flex justify-center">
            <div className="w-1 h-3 bg-accent rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </div>
    </section>
  )
}
