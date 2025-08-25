import { NextResponse } from "next/server"

interface NewsItem {
  title: string
  content: string
  summary: string
  category: string
  timestamp: string
  url?: string
}

// Mock news data that simulates live updates
const generateLiveNews = (): NewsItem[] => {
  const currentTime = new Date().toISOString()
  const categories = ["AI", "Tech", "Innovation", "Security", "Hardware"]

  const newsTemplates = [
    {
      title: "OpenAI Announces Revolutionary GPT-5 Architecture",
      content:
        "OpenAI has unveiled its next-generation GPT-5 architecture, featuring unprecedented reasoning capabilities and multimodal understanding. The new model demonstrates significant improvements in mathematical reasoning, code generation, and creative tasks. Early benchmarks show a 40% improvement over GPT-4 in complex problem-solving scenarios.",
      summary: "OpenAI unveils GPT-5 with 40% better performance and enhanced reasoning capabilities.",
      category: "AI",
    },
    {
      title: "Quantum Computing Breakthrough: IBM Achieves 1000-Qubit Milestone",
      content:
        "IBM researchers have successfully demonstrated a 1000-qubit quantum processor, marking a significant milestone in quantum computing development. The new processor, codenamed 'Quantum Condor Plus', shows improved error correction and coherence times. This advancement brings practical quantum applications closer to reality.",
      summary: "IBM's new 1000-qubit quantum processor advances practical quantum computing applications.",
      category: "Innovation",
    },
    {
      title: "Apple's Neural Engine Gets Major AI Upgrade in M4 Pro Chips",
      content:
        "Apple has announced significant enhancements to its Neural Engine in the new M4 Pro chips, delivering up to 3x faster AI processing. The upgraded architecture supports advanced machine learning workloads and enables real-time AI features across macOS applications. Developers can now leverage improved Core ML performance for complex AI tasks.",
      summary: "Apple's M4 Pro chips feature 3x faster AI processing with enhanced Neural Engine.",
      category: "Hardware",
    },
    {
      title: "Microsoft Copilot Vision Expands to Enterprise Workflows",
      content:
        "Microsoft has expanded its Copilot Vision AI to enterprise environments, enabling automated workflow analysis and optimization. The system can now scan entire desktop environments, identify inefficiencies, and suggest productivity improvements. Early enterprise trials show 25% productivity gains across various business processes.",
      summary: "Microsoft Copilot Vision brings AI workflow optimization to enterprise environments.",
      category: "AI",
    },
    {
      title: "New AI Security Framework Addresses Deepfake Detection",
      content:
        "A consortium of tech companies has released a comprehensive AI security framework specifically designed to combat deepfake content. The framework includes real-time detection algorithms with 99.2% accuracy and blockchain-based content verification. Major social media platforms are already implementing these security measures.",
      summary: "New AI security framework achieves 99.2% accuracy in deepfake detection.",
      category: "Security",
    },
    {
      title: "Google's Quantum AI Solves Complex Protein Folding in Minutes",
      content:
        "Google's Quantum AI division has achieved a breakthrough in protein folding prediction, reducing computation time from hours to minutes. The quantum-enhanced AlphaFold system can now predict complex protein structures with unprecedented speed and accuracy. This advancement could accelerate drug discovery and medical research significantly.",
      summary: "Google's Quantum AI dramatically speeds up protein folding predictions for drug discovery.",
      category: "AI",
    },
  ]

  // Simulate live updates by rotating through news with timestamps
  const shuffled = [...newsTemplates].sort(() => Math.random() - 0.5)

  return shuffled.slice(0, 4).map((item, index) => ({
    ...item,
    timestamp: new Date(Date.now() - index * 2 * 60 * 60 * 1000).toISOString(), // Stagger by 2 hours
  }))
}

export async function GET() {
  try {
    const news = generateLiveNews()

    return NextResponse.json({
      success: true,
      data: news,
      lastUpdated: new Date().toISOString(),
    })
  } catch (error) {
    console.error("Error fetching news:", error)
    return NextResponse.json({ success: false, error: "Failed to fetch news" }, { status: 500 })
  }
}
