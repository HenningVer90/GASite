"use client"

import { useState, useEffect } from "react"
import Image from "next/image"

export default function Header() {
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50)
    }

    window.addEventListener("scroll", handleScroll)
    return () => window.removeEventListener("scroll", handleScroll)
  }, [])

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? "bg-primary/95 backdrop-blur-md shadow-lg" : "bg-transparent"
      }`}
    >
      <div className="container mx-auto px-8 py-6">
        <div className="flex items-center justify-between">
          <div className="flex items-center space-x-4 slide-in">
            <Image src="/logo.png" alt="Global Access Logo" width={60} height={60} className="glow-effect" />
            <div>
              <h1 className="text-3xl font-mono font-bold text-primary-foreground gradient-text">GLOBAL ACCESS</h1>
              <p className="text-lg text-muted-foreground font-mono">TECH NEWS NETWORK</p>
            </div>
          </div>

          <nav className="hidden md:flex space-x-8">
            <a
              href="#latest"
              className="text-lg font-mono text-primary-foreground hover:text-accent transition-colors duration-300 hover:glow-effect"
            >
              LATEST
            </a>
            <a
              href="#ai"
              className="text-lg font-mono text-primary-foreground hover:text-accent transition-colors duration-300 hover:glow-effect"
            >
              AI NEWS
            </a>
            <a
              href="#tech"
              className="text-lg font-mono text-primary-foreground hover:text-accent transition-colors duration-300 hover:glow-effect"
            >
              TECH
            </a>
          </nav>

          <div className="text-right fade-in-up">
            <div className="text-sm font-mono text-muted-foreground">LIVE UPDATE</div>
            <div className="text-lg font-mono text-accent font-bold">
              {new Date().toLocaleDateString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
              })}
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}
