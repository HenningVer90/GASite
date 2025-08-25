interface NewsItem {
  title: string
  summary: string
  category: string
  timestamp: string
}

interface NewsGridProps {
  items: NewsItem[]
}

export default function NewsGrid({ items }: NewsGridProps) {
  return (
    <section className="min-h-screen py-20 bg-gradient-to-b from-background to-secondary/5">
      <div className="container mx-auto px-8">
        <h2 className="text-6xl font-mono font-black text-center mb-16 gradient-text">MORE TECH NEWS</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {items.map((item, index) => (
            <div
              key={index}
              className="glass-effect rounded-2xl p-8 hover:pulse-glow transition-all duration-500 cursor-pointer group"
            >
              <div className="mb-6">
                <span className="px-4 py-2 bg-accent/20 text-accent font-mono text-sm font-bold rounded-full">
                  {item.category}
                </span>
              </div>

              <h3 className="text-2xl font-mono font-bold mb-4 text-foreground group-hover:text-accent transition-colors duration-300">
                {item.title}
              </h3>

              <p className="text-lg font-sans text-muted-foreground leading-relaxed mb-6">{item.summary}</p>

              <div className="flex justify-between items-center">
                <span className="text-sm font-mono text-muted-foreground">{item.timestamp}</span>
                <div className="w-8 h-8 bg-accent/20 rounded-full flex items-center justify-center group-hover:bg-accent group-hover:text-accent-foreground transition-all duration-300">
                  <span className="text-sm font-bold">→</span>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
