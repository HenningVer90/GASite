"use client"

import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import NewsArticle from "@/components/news-article"
import NewsGrid from "@/components/news-grid"
import NeuronBackground from "@/components/neuron-background"
import AutoScroll from "@/components/auto-scroll"
import { useLiveNews } from "@/hooks/use-live-news"

export default function Home() {
  const { news, loading, lastUpdated } = useLiveNews()

  if (loading) {
    return (
      <main className="min-h-screen relative">
        <NeuronBackground />
        <div className="relative z-10 flex items-center justify-center min-h-screen">
          <div className="text-center">
            <div className="w-16 h-16 border-4 border-accent border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
            <p className="font-mono text-xl text-foreground">Loading latest tech news...</p>
          </div>
        </div>
      </main>
    )
  }

  const featuredNews = news[0]
  const majorNews = news.slice(1, 3)
  const additionalNews = news.slice(3).map((item) => ({
    title: item.title,
    summary: item.summary,
    category: item.category,
    timestamp: item.timestamp,
  }))

  return (
    <main className="min-h-screen relative">
      <NeuronBackground />

      <AutoScroll />

      <div className="relative z-10">
        <Header />

        <HeroSection />

        <div className="fixed top-4 right-4 z-50 bg-background/80 backdrop-blur-sm border border-accent/20 rounded-lg px-4 py-2">
          <div className="flex items-center space-x-2">
            <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
            <span className="font-mono text-xs text-muted-foreground">
              Last updated: {new Date(lastUpdated).toLocaleTimeString()}
            </span>
          </div>
        </div>

        <section id="latest">
          {featuredNews && (
            <NewsArticle
              title={featuredNews.title}
              content={featuredNews.content}
              category={featuredNews.category}
              timestamp={new Date(featuredNews.timestamp)
                .toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
                .toUpperCase()}
              featured={true}
            />
          )}
        </section>

        <section id="ai">
          {majorNews.map((news, index) => (
            <NewsArticle
              key={index}
              title={news.title}
              content={news.content}
              category={news.category}
              timestamp={new Date(news.timestamp)
                .toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
                .toUpperCase()}
            />
          ))}
        </section>

        <section id="tech">
          <NewsGrid
            items={additionalNews.map((item) => ({
              ...item,
              timestamp: new Date(item.timestamp)
                .toLocaleDateString("en-US", {
                  month: "short",
                  day: "numeric",
                  year: "numeric",
                })
                .toUpperCase(),
            }))}
          />
        </section>

        <footer className="bg-primary text-primary-foreground py-12">
          <div className="container mx-auto px-8 text-center">
            <div className="flex items-center justify-center space-x-4 mb-6">
              <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
              <span className="font-mono text-xl">GLOBAL ACCESS TECH NEWS</span>
              <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
            </div>
            <p className="font-mono text-lg text-muted-foreground">
              Real-time technology updates • Powered by AI • Updated every 30 minutes
            </p>
            <p className="font-mono text-sm text-muted-foreground mt-4">© 2025 Global Access. All rights reserved.</p>
          </div>
        </footer>
      </div>
    </main>
  )
}
