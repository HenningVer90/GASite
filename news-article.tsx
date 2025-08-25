interface NewsArticleProps {
  title: string
  content: string
  category: string
  timestamp: string
  featured?: boolean
}

export default function NewsArticle({ title, content, category, timestamp, featured = false }: NewsArticleProps) {
  return (
    <article
      className={`
      ${featured ? "min-h-screen" : "min-h-[80vh]"} 
      flex items-center justify-center p-8 relative overflow-hidden
      ${featured ? "bg-gradient-to-br from-primary/5 via-card to-accent/5" : "bg-card"}
    `}
    >
      <div className="container mx-auto max-w-6xl relative z-10">
        <div className="fade-in-up">
          <div className="flex items-center justify-between mb-8">
            <span className="px-6 py-3 bg-accent text-accent-foreground font-mono text-lg font-bold rounded-full pulse-glow">
              {category}
            </span>
            <span className="text-muted-foreground font-mono text-xl">{timestamp}</span>
          </div>

          <h1
            className={`
            ${featured ? "text-7xl md:text-8xl" : "text-5xl md:text-6xl"} 
            font-mono font-black mb-12 leading-tight
            ${featured ? "gradient-text" : "text-foreground"}
          `}
          >
            {title}
          </h1>

          <div
            className={`
            glass-effect rounded-3xl p-12 
            ${featured ? "glow-effect" : ""}
          `}
          >
            <div className="prose prose-xl max-w-none">
              <p className="text-2xl md:text-3xl font-sans leading-relaxed text-card-foreground">{content}</p>
            </div>
          </div>

          {featured && (
            <div className="mt-12 flex justify-center">
              <div className="flex items-center space-x-4 text-accent font-mono text-xl">
                <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
                <span>BREAKING NEWS</span>
                <div className="w-3 h-3 bg-accent rounded-full animate-pulse"></div>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Background decoration */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-1/3 right-1/4 w-64 h-64 bg-accent rounded-full blur-3xl animate-pulse delay-500"></div>
      </div>
    </article>
  )
}
