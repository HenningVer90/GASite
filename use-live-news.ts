"use client"

import { useState, useEffect } from "react"

interface NewsItem {
  title: string
  content: string
  summary: string
  category: string
  timestamp: string
}

interface NewsResponse {
  success: boolean
  data: NewsItem[]
  lastUpdated: string
}

export function useLiveNews() {
  const [news, setNews] = useState<NewsItem[]>([])
  const [loading, setLoading] = useState(true)
  const [lastUpdated, setLastUpdated] = useState<string>("")

  const fetchNews = async () => {
    try {
      const response = await fetch("/api/news")
      const data: NewsResponse = await response.json()

      if (data.success) {
        setNews(data.data)
        setLastUpdated(data.lastUpdated)
      }
    } catch (error) {
      console.error("Failed to fetch news:", error)
    } finally {
      setLoading(false)
    }
  }

  useEffect(() => {
    // Initial fetch
    fetchNews()

    // Set up interval to fetch news every 30 minutes
    const interval = setInterval(fetchNews, 30 * 60 * 1000)

    return () => clearInterval(interval)
  }, [])

  return { news, loading, lastUpdated, refetch: fetchNews }
}
