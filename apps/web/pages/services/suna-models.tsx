import Link from 'next/link'
import Head from 'next/head'

export default function SuNaModels() {
  const models = [
    {
      name: "SuNaAI-Instruct-7B",
      type: "General-purpose instruction model",
      base: "LLaMA 3–8B",
      useCase: "Academic Q&A, RAG agents, content summarization",
      status: "🚧 Fine-tuning",
      launchDate: "Oct 2025",
      color: "yellow"
    },
    {
      name: "SuNaAI-Tutor-7B",
      type: "Socratic tutor with step-by-step reasoning",
      base: "Qwen2–7B",
      useCase: "Adaptive learning, personalized tutoring",
      status: "📊 Dataset prep",
      launchDate: "Nov 2025",
      color: "blue"
    },
    {
      name: "SuNaAI-Code-7B",
      type: "Lightweight coding assistant",
      base: "Code LLaMA or DeepSeek-Coder",
      useCase: "Python + Web dev + Data science notebooks",
      status: "🧪 Planned",
      launchDate: "TBD",
      color: "gray"
    },
    {
      name: "SuNaAI-Mini-1.3B",
      type: "On-device small model for edge apps",
      base: "Phi-2 or TinyLlama",
      useCase: "AR apps, mobile agents, offline inference",
      status: "🧪 Exploring",
      launchDate: "TBD",
      color: "purple"
    }
  ]

  const getStatusColor = (color: string) => {
    switch (color) {
      case 'yellow': return 'bg-yellow-100 text-yellow-800'
      case 'blue': return 'bg-blue-100 text-blue-800'
      case 'gray': return 'bg-gray-100 text-gray-800'
      case 'purple': return 'bg-purple-100 text-purple-800'
      default: return 'bg-gray-100 text-gray-800'
    }
  }

  return (
    <>
      <Head>
        <title>SuNa-Models | Custom Language Models | SuNaAI Lab</title>
        <meta name="description" content="Custom language models fine-tuned for education, creativity, and real-world applications. SuNaAI Lab's specialized LLMs for academic Q&A, tutoring, coding, and edge computing." />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-24 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-br from-blue-800/20 to-indigo-800/20"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-8">
              <div className="text-6xl mb-6">🧠</div>
              <h1 className="text-5xl sm:text-6xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Custom Language Models (LLMs)
              </h1>
              <p className="text-xl sm:text-2xl text-blue-100 max-w-4xl mx-auto leading-relaxed">
                Fine-tuned for education, creativity, and real-world applications
              </p>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/"
                className="group bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-blue-600 font-bold py-4 px-8 rounded-xl transition-all duration-300 border border-white/20 hover:border-white hover:shadow-lg hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" />
                  </svg>
                  Back to Home
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* Overview Section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Overview</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"></div>
            </div>
            
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-3xl shadow-2xl p-12 border border-blue-100">
              <div className="max-w-4xl mx-auto text-center space-y-6">
                <p className="text-xl text-gray-700 leading-relaxed">
                  At SuNaAI Lab, we're developing custom LLMs fine-tuned for real-world domains such as education, personalized tutoring, structured feedback, and AR/3D interactions.
                </p>
                <p className="text-xl text-gray-700 leading-relaxed">
                  Our models are lightweight, explainable, and built with alignment and efficiency in mind — optimized for use by instructors, students, developers, and researchers.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Models Grid Section */}
        <section className="py-20 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Available Soon</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Our specialized models are in development and will be launching soon
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              {models.map((model, index) => (
                <div key={index} className="group bg-white rounded-2xl shadow-lg p-8 border border-gray-100 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 transform hover:scale-[1.02]">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-2xl font-bold text-gray-900">🔷 {model.name}</h3>
                    <span className={`px-4 py-2 rounded-full text-sm font-medium ${getStatusColor(model.color)}`}>
                      {model.status}
                    </span>
                  </div>
                  
                  <div className="space-y-4 mb-6">
                    <div className="flex items-start">
                      <span className="font-semibold text-gray-700 min-w-[60px]">Type:</span>
                      <span className="text-gray-600 ml-3">{model.type}</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-semibold text-gray-700 min-w-[60px]">Base:</span>
                      <span className="text-gray-600 ml-3">{model.base}</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-semibold text-gray-700 min-w-[60px]">Use Case:</span>
                      <span className="text-gray-600 ml-3">{model.useCase}</span>
                    </div>
                    <div className="flex items-start">
                      <span className="font-semibold text-gray-700 min-w-[60px]">Launch:</span>
                      <span className="text-gray-600 ml-3">{model.launchDate}</span>
                    </div>
                  </div>
                  
                  <div className="pt-4 border-t border-gray-100">
                    <button className="w-full bg-gradient-to-r from-blue-600 to-purple-600 text-white py-3 px-6 rounded-xl font-semibold transition-all duration-300 hover:from-blue-700 hover:to-purple-700 hover:shadow-lg hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                      {model.status === "🚧 Fine-tuning" || model.status === "📊 Dataset prep" ? "Coming Soon" : "Under Development"}
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Model Specifications Table */}
        <section className="py-20 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-bold text-gray-900 mb-6">Model Specifications</h2>
              <p className="text-xl text-gray-600 max-w-3xl mx-auto">
                Detailed technical specifications for power users and developers
              </p>
            </div>
            
            <div className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gradient-to-r from-blue-50 to-indigo-50">
                    <tr>
                      <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Model Name</th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Base Model</th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Params</th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Domain</th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Target Use</th>
                      <th className="text-left py-4 px-6 font-semibold text-gray-900 border-b border-gray-200">Status</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-medium text-gray-900">SuNaAI-Instruct-7B</td>
                      <td className="py-4 px-6 text-gray-600">LLaMA 3–8B</td>
                      <td className="py-4 px-6 text-gray-600">7B</td>
                      <td className="py-4 px-6 text-gray-600">General Q&A</td>
                      <td className="py-4 px-6 text-gray-600">ProfAI, StudyBots</td>
                      <td className="py-4 px-6"><span className="bg-yellow-100 text-yellow-800 px-3 py-1 rounded-full text-sm font-medium">Fine-tuning</span></td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-medium text-gray-900">SuNaAI-Tutor-7B</td>
                      <td className="py-4 px-6 text-gray-600">Qwen2–7B</td>
                      <td className="py-4 px-6 text-gray-600">7B</td>
                      <td className="py-4 px-6 text-gray-600">EdTech</td>
                      <td className="py-4 px-6 text-gray-600">Socratic feedback</td>
                      <td className="py-4 px-6"><span className="bg-blue-100 text-blue-800 px-3 py-1 rounded-full text-sm font-medium">Dataset prep</span></td>
                    </tr>
                    <tr className="border-b border-gray-100 hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-medium text-gray-900">SuNaAI-Code-7B</td>
                      <td className="py-4 px-6 text-gray-600">Code LLaMA</td>
                      <td className="py-4 px-6 text-gray-600">7B</td>
                      <td className="py-4 px-6 text-gray-600">Code/NLP</td>
                      <td className="py-4 px-6 text-gray-600">Dev assist</td>
                      <td className="py-4 px-6"><span className="bg-gray-100 text-gray-800 px-3 py-1 rounded-full text-sm font-medium">Planned</span></td>
                    </tr>
                    <tr className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6 font-medium text-gray-900">SuNaAI-Mini-1.3B</td>
                      <td className="py-4 px-6 text-gray-600">Phi-2 / TinyL</td>
                      <td className="py-4 px-6 text-gray-600">1.3B</td>
                      <td className="py-4 px-6 text-gray-600">Edge/Offline</td>
                      <td className="py-4 px-6 text-gray-600">Mobile, AR agents</td>
                      <td className="py-4 px-6"><span className="bg-purple-100 text-purple-800 px-3 py-1 rounded-full text-sm font-medium">Exploring</span></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        </section>

        {/* Future Roadmap Section */}
        <section className="py-20 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold mb-8">🚀 Future Roadmap</h2>
            <p className="text-xl text-blue-100 mb-12 max-w-4xl mx-auto leading-relaxed">
              We're actively building the SuNaAI model ecosystem — including model registry, live demos, and developer integrations.
            </p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              <div className="space-y-4 text-left">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🔗</span>
                  <span className="text-lg">Public API access to SuNaAI LLMs</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🤖</span>
                  <span className="text-lg">Open-source LoRA adapters on Hugging Face</span>
                </div>
              </div>
              <div className="space-y-4 text-left">
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🧪</span>
                  <span className="text-lg">Live playgrounds for interactive testing</span>
                </div>
                <div className="flex items-center space-x-3">
                  <span className="text-2xl">🚀</span>
                  <span className="text-lg">LoRA upload & fine-tuning as a service (Beta: Dec 2025)</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* CTA Section */}
        <section className="py-20 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-4xl font-bold text-gray-900 mb-6">Ready to Explore Our Models?</h2>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto">
              Stay updated on our model development progress and be among the first to try our specialized LLMs
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700 font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Get Early Access
              </Link>
              <Link
                href="/"
                className="border-2 border-blue-600 text-blue-600 hover:bg-blue-600 hover:text-white font-bold py-4 px-8 rounded-xl text-lg transition-all duration-300"
              >
                Back to Home
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
