import Link from 'next/link'
import { useState } from 'react'

interface Project {
  id: string
  name: string
  description: string
  icon: string
  tags: string[]
  status: string
  category: string
}

const projects: Project[] = [
  // AI Projects (Models)
  {
    id: "sunaai-instruct-7b",
    name: "SuNaAI-Instruct-7B",
    description: "General-purpose instruction model fine-tuned for academic Q&A, RAG agents, and content summarization.",
    icon: "🧠",
    tags: ["LLaMA 3-8B", "7B Parameters", "Fine-tuning"],
    status: "In Development",
    category: "AI Projects"
  },
  {
    id: "sunaai-tutor-7b",
    name: "SuNaAI-Tutor-7B",
    description: "Socratic tutor with step-by-step reasoning for adaptive learning and personalized tutoring.",
    icon: "🎓",
    tags: ["Qwen2-7B", "7B Parameters", "EdTech"],
    status: "Dataset Prep",
    category: "AI Projects"
  },
  {
    id: "sunaai-code-7b",
    name: "SuNaAI-Code-7B",
    description: "Lightweight coding assistant specialized for Python, web development, and data science notebooks.",
    icon: "💻",
    tags: ["Code LLaMA", "7B Parameters", "Coding"],
    status: "Planned",
    category: "AI Projects"
  },
  {
    id: "sunaai-mini-1.3b",
    name: "SuNaAI-Mini-1.3B",
    description: "On-device small model for edge applications, AR apps, mobile agents, and offline inference.",
    icon: "📱",
    tags: ["Phi-2", "1.3B Parameters", "Edge Computing"],
    status: "Exploring",
    category: "AI Projects"
  },
  
  // AI Applications
  {
    id: "m-maze",
    name: "M-Maze",
    description: "Memory-augmented AI assistant with advanced context retention and personalized interactions.",
    icon: "🧩",
    tags: ["Memory Systems", "FastAPI", "Context AI"],
    status: "In Development",
    category: "AI Applications"
  },
  {
    id: "debate-gpt",
    name: "DebateGPT",
    description: "Interactive debate system leveraging natural language processing and speech synthesis.",
    icon: "🗣️",
    tags: ["NLP", "Speech Synthesis", "Interactive AI"],
    status: "In Development",
    category: "AI Applications"
  },
  
  // AI Courses
  {
    id: "ai-fundamentals",
    name: "AI Fundamentals Course",
    description: "Comprehensive introduction to artificial intelligence, machine learning, and neural networks.",
    icon: "📚",
    tags: ["Beginner", "Theory", "Practical"],
    status: "Launching 2026",
    category: "AI Courses"
  },
  {
    id: "llm-mastery",
    name: "LLM Mastery Program",
    description: "Advanced course on large language models, fine-tuning, and deployment strategies.",
    icon: "🚀",
    tags: ["Advanced", "LLMs", "Fine-tuning"],
    status: "Launching 2026",
    category: "AI Courses"
  },
  {
    id: "ai-engineering",
    name: "AI Engineering Workshop",
    description: "Hands-on workshop covering AI system design, MLOps, and production deployment.",
    icon: "⚙️",
    tags: ["Engineering", "MLOps", "Production"],
    status: "Launching 2026",
    category: "AI Courses"
  }
]

export default function Projects() {
  const categories = ["All", "AI Projects", "AI Applications", "AI Courses"]
  const [selectedCategory, setSelectedCategory] = useState("All")

  const filteredProjects = selectedCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === selectedCategory)

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'Live': return 'bg-green-100 text-green-800'
      case 'In Development': return 'bg-yellow-100 text-yellow-800'
      case 'Dataset Prep': return 'bg-blue-100 text-blue-800'
      case 'Planned': return 'bg-gray-100 text-gray-800'
      case 'Exploring': return 'bg-purple-100 text-purple-800'
      case 'Launching 2026': return 'bg-indigo-100 text-indigo-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl font-bold mb-6">
            Our AI Portfolio
          </h1>
          <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto px-4">
            From custom language models to practical applications and educational courses
          </p>
        </div>
      </section>

      {/* Category Filter */}
      <section className="py-12 bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((category) => (
              <button
                key={category}
                onClick={() => setSelectedCategory(category)}
                className={`px-6 py-3 rounded-full font-medium transition-all duration-300 ${
                  selectedCategory === category
                    ? 'bg-blue-600 text-white shadow-lg'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                {category}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
            {filteredProjects.map((project) => (
              <div key={project.id} className="bg-white rounded-xl shadow-lg p-6 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 border-l-4 border-blue-500">
                <div className="flex items-center justify-between mb-4">
                  <div className="text-3xl">{project.icon}</div>
                  <span className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(project.status)}`}>
                    {project.status}
                  </span>
                </div>
                
                <h3 className="text-xl font-bold text-gray-900 mb-3">{project.name}</h3>
                <p className="text-gray-600 mb-4 text-sm leading-relaxed">{project.description}</p>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tags.map((tag) => (
                    <span 
                      key={tag}
                      className="px-2 py-1 bg-blue-50 text-blue-700 text-xs rounded-full font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
                
                <div className="pt-3 border-t border-gray-100">
                  {project.category === "AI Courses" ? (
                    <button className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg text-sm font-medium transition-all duration-300 hover:bg-indigo-700 hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                      Coming Soon
                    </button>
                  ) : project.category === "AI Projects" ? (
                    <Link
                      href="/suna-models"
                      className="block w-full bg-blue-600 text-white py-2 px-4 rounded-lg text-sm font-medium text-center transition-all duration-300 hover:bg-blue-700 hover:shadow-lg"
                    >
                      Learn More
                    </Link>
                  ) : (
                    <Link
                      href={`/projects/${project.id}`}
                      className="block w-full bg-green-600 text-white py-2 px-4 rounded-lg text-sm font-medium text-center transition-all duration-300 hover:bg-green-700 hover:shadow-lg"
                    >
                      View Details
                    </Link>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold text-gray-900 mb-6">
            Ready to Explore Our AI Portfolio?
          </h2>
          <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
            Whether you're interested in our models, applications, or upcoming courses, we're building the future of AI
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/suna-models"
              className="bg-blue-600 text-white hover:bg-blue-700 font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              Explore Models
            </Link>
            <Link
              href="/contact"
              className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold py-4 px-8 rounded-lg text-lg transition-all duration-300"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
