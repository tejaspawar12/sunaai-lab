import Link from 'next/link'
import Head from 'next/head'
import Image from 'next/image'

export default function Portfolio() {
  return (
    <>
      <Head>
        <title>Tejas Pawar — Portfolio | SuNaAI Lab</title>
        <meta name="description" content="Tejas Pawar - Master's Student in Data Science, AI Builder, Research Assistant, and Director of SuNaAI Lab" />
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>

      <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
        {/* Hero Section */}
        <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-24 overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-800/20 to-indigo-800/20"></div>
          
          <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="mb-12">
              {/* Profile Image with Glow Effect */}
              <div className="relative w-40 h-40 mx-auto mb-8">
                <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-xl opacity-30 animate-pulse"></div>
                <div className="relative w-40 h-40">
                  <Image
                    src="/images/team/tejas-pawar.jpg"
                    alt="Tejas Pawar"
                    width={160}
                    height={160}
                    className="rounded-full object-cover ring-4 ring-white/20 shadow-2xl"
                    priority
                  />
                </div>
              </div>
              
              <h1 className="text-6xl sm:text-7xl font-bold mb-6 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
                Tejas Pawar
              </h1>
              <p className="text-2xl sm:text-3xl text-blue-100 mb-6 font-medium">
                Master's Student in Data Science | AI Builder | Research Assistant
              </p>
              <p className="text-xl text-blue-200 max-w-4xl mx-auto mb-10 leading-relaxed">
                "Exploring Generative AI, Agentic AI, and building real-world AI products."
              </p>
            </div>
            
            {/* Quick Links */}
            <div className="flex flex-wrap justify-center gap-4 mb-10">
              <a
                href="https://www.linkedin.com/in/pawar-tejas123/"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition-all duration-300 border border-white/20 hover:border-white hover:shadow-lg hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/></svg>
                  LinkedIn
                </span>
              </a>
              <a
                href="https://github.com/tejaspawar12"
                target="_blank"
                rel="noopener noreferrer"
                className="group bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition-all duration-300 border border-white/20 hover:border-white hover:shadow-lg hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/></svg>
                  GitHub
                </span>
              </a>
              <a
                href="mailto:tejas@udel.edu"
                className="group bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-blue-600 px-8 py-4 rounded-xl font-semibold transition-all duration-300 border border-white/20 hover:border-white hover:shadow-lg hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 4.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" /></svg>
                  Email
                </span>
              </a>
            </div>
            
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/team"
                className="group bg-white/10 backdrop-blur-sm text-white hover:bg-white hover:text-blue-600 font-bold py-4 px-8 rounded-xl transition-all duration-300 border border-white/20 hover:border-white hover:shadow-lg hover:scale-105"
              >
                <span className="flex items-center gap-2">
                  <svg className="w-5 h-5 transition-transform group-hover:-translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 19l-7-7m0 0l7-7m-7 7h18" /></svg>
                  Back to Team
                </span>
              </Link>
            </div>
          </div>
        </section>

        {/* About Me Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 via-white to-blue-50 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 to-indigo-50/30"></div>
          
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">About Me</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-12"></div>
            </div>
            
            {/* Main About Content */}
            <div className="bg-white rounded-3xl shadow-2xl p-12 mb-12 border border-gray-100 transform hover:scale-[1.02] transition-all duration-500">
              <div className="text-center mb-12">
                <h3 className="text-3xl font-bold text-gray-900 mb-4">
                  About Tejas Pawar
                </h3>
                <p className="text-xl text-blue-600 font-semibold mb-6">
                  Director of SuNaAI Lab | Graduate Student in Data Science, University of Delaware
                </p>
                <div className="w-32 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto"></div>
              </div>
              
              <div className="max-w-4xl mx-auto space-y-8">
                <p className="text-xl text-gray-700 leading-relaxed text-center">
                  I'm Tejas Pawar — an AI builder and researcher passionate about Generative AI, NLP, and agentic systems. I created SuNaAI Lab as a space where ideas move fast, experiments turn into projects, and knowledge is shared openly.
                </p>
                
                <p className="text-xl text-gray-700 leading-relaxed text-center">
                  My work explores how LLMs, semantic search, and memory-augmented systems can be transformed into real-world applications. From natural language understanding and dialogue systems to cloud-native AI deployment, I focus on creating tools that are not only technically sound but also impactful for learners, researchers, and industries.
                </p>
              </div>
            </div>
            
            {/* Roles Section */}
            <div className="text-center mb-12">
              <h3 className="text-3xl font-bold text-gray-900 mb-8">At SuNaAI Lab, I wear many hats:</h3>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
              {/* Engineer */}
              <div className="group bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 12a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Engineer</h4>
                <p className="text-gray-700 text-center leading-relaxed">
                  Building and deploying AI projects with modern stacks (FastAPI, Docker, AWS/GCP).
                </p>
              </div>
              
              {/* Software Developer */}
              <div className="group bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border border-purple-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9.75 17L9 20l-1 1h8l-1-1-.75-3M3 13h18M5 17h14a2 2 0 002-2V5a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Software Developer</h4>
                <p className="text-gray-700 text-center leading-relaxed">
                  Architect and sole builder of the SuNaAI Lab website and platform.
                </p>
              </div>
              
              {/* Researcher */}
              <div className="group bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border border-green-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Researcher</h4>
                <p className="text-gray-700 text-center leading-relaxed">
                  Experimenting with NLP pipelines, retrieval systems, and multi-agent workflows.
                </p>
              </div>
              
              {/* Educator */}
              <div className="group bg-gradient-to-br from-orange-50 to-orange-100 rounded-2xl p-8 border border-orange-200 hover:shadow-xl transition-all duration-500 hover:-translate-y-2 hover:scale-105">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 mx-auto group-hover:scale-110 transition-transform">
                  <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                  </svg>
                </div>
                <h4 className="text-xl font-bold text-gray-900 mb-3 text-center">Educator</h4>
                <p className="text-gray-700 text-center leading-relaxed">
                  Sharing insights through blogs, posts, and collaborative learning.
                </p>
              </div>
            </div>
            
            {/* Vision Statement */}
            <div className="bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 rounded-3xl p-12 text-center text-white relative overflow-hidden transform hover:scale-[1.02] transition-all duration-500">
              <div className="absolute inset-0 bg-gradient-to-br from-blue-800/20 to-indigo-800/20"></div>
              <div className="relative">
                <div className="text-4xl mb-6">🌟</div>
                <p className="text-2xl font-medium leading-relaxed max-w-4xl mx-auto">
                  For me, SuNaAI Lab is more than a project — it's a vision for an open, experimental AI space where passion, curiosity, and innovation come together.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Experience Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Experience</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-12"></div>
            </div>
            
            <div className="space-y-8 max-w-4xl mx-auto">
              <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-[1.02]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-blue-600 transition-colors">Graduate Assistant</h3>
                  <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold text-sm">2025–Present</span>
                </div>
                <p className="text-blue-600 font-semibold mb-4 text-lg">University of Delaware – IT Academic Technology Services</p>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  As a Graduate Assistant, I contribute to the UD StudyAiDE project (<a href="https://ats.udel.edu/udstudyaide" target="_blank" rel="noopener noreferrer" className="text-blue-600 hover:text-blue-800 underline">ats.udel.edu/udstudyaide</a>), an AI-powered platform designed to enhance teaching and learning at scale.
                </p>
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">My responsibilities include:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">Developing agentic AI systems that enable autonomous and intelligent support for academic use cases.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">Fine-tuning large language models (LLMs) to specialize them for education-focused tasks such as summarization, topic review, and personalized assistance.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">Leveraging AWS Bedrock services to deploy, scale, and manage LLM-based applications in a secure cloud environment.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-blue-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">Building and maintaining backend workflows that ensure smooth integration of AI capabilities into the StudyAiDE ecosystem.</span>
                    </li>
                  </ul>
                  <p className="text-gray-700 text-lg leading-relaxed mt-6 pt-4 border-t border-blue-200">
                    This role allows me to apply Generative AI, NLP, and cloud-native deployment in a production-level academic platform, shaping how AI can be used responsibly in higher education.
                  </p>
                </div>
              </div>
              
              <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-[1.02]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-orange-600 transition-colors">Machine Learning Intern</h3>
                  <span className="inline-block bg-orange-100 text-orange-800 px-4 py-2 rounded-full font-semibold text-sm">Mar 2023 – Jul 2024</span>
                </div>
                <p className="text-orange-600 font-semibold mb-4 text-lg">LogicMo Systems Pvt. Ltd.</p>
                <p className="text-gray-700 text-lg leading-relaxed mb-6">
                  During my internship at LogicMo Systems, I worked on a computer vision project where I focused on solving challenges related to video and image data processing.
                </p>
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-800 mb-3">Key contributions:</h4>
                  <ul className="space-y-3">
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">Designed and trained computer vision models to analyze video streams and image datasets for object detection, classification, and feature extraction.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">Implemented end-to-end ML pipelines, including preprocessing (frame extraction, noise reduction, normalization) and feature engineering.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">Optimized model performance through fine-tuning, hyperparameter tuning, and evaluation using standard CV benchmarks.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">Applied PyTorch deep learning frameworks to deploy robust vision solutions.</span>
                    </li>
                    <li className="flex items-start">
                      <span className="text-orange-500 mr-3 mt-1">•</span>
                      <span className="text-gray-700">Documented workflows and experimental results, ensuring reproducibility and clarity for future engineering teams.</span>
                    </li>
                  </ul>
                  <p className="text-gray-700 text-lg leading-relaxed mt-6 pt-4 border-t border-orange-200">
                    This role gave me strong practical exposure to computer vision, deep learning, and applied ML engineering, preparing me to tackle real-world AI challenges with unstructured multimedia data.
                  </p>
                </div>
              </div>
              
              <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-[1.02]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-green-600 transition-colors">AI Hackathon Participant</h3>
                  <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold text-sm">Aug 2025</span>
                </div>
                <p className="text-green-600 font-semibold mb-4 text-lg">HensStreet Hacks 2025</p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Won Creativity & Originality Prize 🏆 for AR + GenAI project
                </p>
              </div>
              
              <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-[1.02]">
                <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-6">
                  <h3 className="text-2xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors">Independent AI Researcher</h3>
                  <span className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-semibold text-sm">2025–Present</span>
                </div>
                <p className="text-purple-600 font-semibold mb-4 text-lg">SuNaAI Lab</p>
                <p className="text-gray-700 text-lg leading-relaxed">
                  Building M-Maze (memory-augmented assistant), DebateGPT (AI debate system), AR cybertext, and other AI research projects
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Education Section */}
        <section className="py-24 bg-white">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Education</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-12"></div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {/* MS Data Science */}
              <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-2xl p-8 border border-blue-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 transform hover:scale-105">
                <div className="flex items-center justify-center mb-6">
                  <Image
                    src="/images/universities/udel.svg"
                    alt="University of Delaware"
                    width={80}
                    height={80}
                    className="rounded-full"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Master of Science in Data Science</h3>
                  <span className="inline-block bg-blue-100 text-blue-800 px-4 py-2 rounded-full font-semibold text-sm mb-4">2024-2026</span>
                  <p className="text-blue-600 font-semibold text-lg">University of Delaware</p>
                  <p className="text-gray-600 text-sm mt-2">Newark, DE, USA</p>
                </div>
              </div>
              
              {/* BE Electronics and Telecommunication */}
              <div className="bg-gradient-to-br from-purple-50 to-pink-50 rounded-2xl p-8 border border-purple-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 transform hover:scale-105">
                <div className="flex items-center justify-center mb-6">
                  <Image
                    src="/images/universities/sppu.svg"
                    alt="Savitribai Phule Pune University"
                    width={80}
                    height={80}
                    className="rounded-full"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Bachelor of Engineering in Electronics & Telecommunication</h3>
                  <span className="inline-block bg-purple-100 text-purple-800 px-4 py-2 rounded-full font-semibold text-sm mb-4">2020-2024</span>
                  <p className="text-purple-600 font-semibold text-lg">Savitribai Phule Pune University</p>
                  <p className="text-gray-600 text-sm mt-2">Pune, Maharashtra, India</p>
                </div>
              </div>
              
              {/* BE Honors Data Science */}
              <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-2xl p-8 border border-green-100 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 transform hover:scale-105">
                <div className="flex items-center justify-center mb-6">
                  <Image
                    src="/images/universities/sppu.svg"
                    alt="Savitribai Phule Pune University"
                    width={80}
                    height={80}
                    className="rounded-full"
                  />
                </div>
                <div className="text-center">
                  <h3 className="text-2xl font-bold text-gray-900 mb-3">Bachelor of Engineering Honors in Data Science</h3>
                  <span className="inline-block bg-green-100 text-green-800 px-4 py-2 rounded-full font-semibold text-sm mb-4">2022-2024</span>
                  <p className="text-green-600 font-semibold text-lg">Savitribai Phule Pune University</p>
                  <p className="text-gray-600 text-sm mt-2">Pune, Maharashtra, India</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Projects Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Projects</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-12"></div>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-[1.02]">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-purple-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-2xl text-white">🧠</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-purple-600 transition-colors">M-Maze</h3>
                <p className="text-purple-600 font-semibold mb-4 text-lg">Memory-augmented AI assistant using Qdrant & agentic AI</p>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Advanced AI system with long-term memory capabilities and intelligent agent workflows.
                </p>
              </div>
              
              <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-[1.02]">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-green-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-2xl text-white">🎤</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-green-600 transition-colors">DebateGPT</h3>
                <p className="text-green-600 font-semibold mb-4 text-lg">Voice-based AI debate platform (AWS Bedrock + Polly + Transcribe)</p>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Interactive debate system leveraging AWS services for natural language processing and speech synthesis.
                </p>
              </div>
              
              <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-[1.02]">
                <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-orange-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-4xl text-white">🥽</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-orange-600 transition-colors">AR Hackathon Project</h3>
                <p className="text-orange-600 font-semibold mb-4 text-lg">Real-time 3D cybertext generator using LLM + Blender + A-Frame</p>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Award-winning project combining generative AI with augmented reality for immersive text experiences.
                </p>
              </div>
              
              <div className="group bg-white rounded-2xl shadow-lg p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-[1.02]">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-blue-600 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <span className="text-2xl text-white">🌐</span>
                </div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3 group-hover:text-blue-600 transition-colors">SuNaAI Lab Platform</h3>
                <p className="text-blue-600 font-semibold mb-4 text-lg">Collaborative AI lab website and project hub</p>
                <p className="text-gray-600 mb-6 text-lg leading-relaxed">
                  Modern web platform built with Next.js, Tailwind CSS, and Docker for showcasing AI research and projects.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Skills Section */}
        <section className="py-24 bg-white">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Skills</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-12"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-2xl p-8 border border-blue-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 transform hover:scale-105">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-blue-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-lg">🤖</span>
                  </div>
                  AI & Data Science
                </h3>
                <div className="space-y-3">
                  {['LLMs', 'RAG', 'Fine-tuning', 'Agentic AI', 'NLP', 'AR/VR AI'].map((skill) => (
                    <div key={skill} className="flex items-center">
                      <div className="w-2 h-2 bg-blue-500 rounded-full mr-3"></div>
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-2xl p-8 border border-purple-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 transform hover:scale-105">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-purple-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-lg">💻</span>
                  </div>
                  Programming
                </h3>
                <div className="space-y-3">
                  {['Python', 'PHP', 'JavaScript', 'SQL'].map((skill) => (
                    <div key={skill} className="flex items-center">
                      <div className="w-2 h-2 bg-purple-500 rounded-full mr-3"></div>
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-2xl p-8 border border-green-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1 transform hover:scale-105">
                <h3 className="text-2xl font-bold text-gray-900 mb-6 flex items-center gap-3">
                  <div className="w-8 h-8 bg-green-500 rounded-lg flex items-center justify-center">
                    <span className="text-white text-lg">🛠️</span>
                  </div>
                  Frameworks/Tools
                </h3>
                <div className="space-y-3">
                  {['FastAPI', 'Flask', 'Docker', 'AWS (Bedrock, S3, Lambda)', 'GCP (Vertex AI)'].map((skill) => (
                    <div key={skill} className="flex items-center">
                      <div className="w-2 h-2 bg-green-500 rounded-full mr-3"></div>
                      <span className="text-gray-700 font-medium">{skill}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Achievements Section */}
        <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
          <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center mb-20">
              <h2 className="text-5xl font-bold text-gray-900 mb-6">Achievements</h2>
              <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-12"></div>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-105">
                <div className="text-6xl mb-6">🏆</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Creativity & Originality Prize</h3>
                <p className="text-blue-600 font-semibold mb-2 text-lg">HensStreet Hacks 2025</p>
                <p className="text-gray-600">Won for AR + GenAI project</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-105">
                <div className="text-6xl mb-6">🎤</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Project Presentations</h3>
                <p className="text-blue-600 font-semibold mb-2 text-lg">AI Makerspace, University of Delaware</p>
                <p className="text-gray-600">Presented projects and research findings</p>
              </div>
              
              <div className="bg-white rounded-2xl shadow-lg p-8 text-center hover:shadow-2xl transition-all duration-500 hover:-translate-y-2 border border-gray-100 transform hover:scale-105">
                <div className="text-6xl mb-6">🌐</div>
                <h3 className="text-2xl font-bold text-gray-900 mb-3">Founded SuNaAI Lab</h3>
                <p className="text-blue-600 font-semibold mb-2 text-lg">Collaborative AI Lab</p>
                <p className="text-gray-600">Created a space for AI projects and research collaboration</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 bg-gradient-to-br from-blue-800/20 to-indigo-800/20"></div>
          
          <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <h2 className="text-5xl font-bold mb-6">
              Let's Connect
            </h2>
            <p className="text-2xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
              Interested in AI research, collaboration, or just want to chat about technology?
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center">
              <Link
                href="/contact"
                className="group bg-white text-blue-600 hover:bg-blue-50 font-bold py-5 px-10 rounded-xl text-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Get in Touch
              </Link>
              <Link
                href="/team"
                className="group border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold py-5 px-10 rounded-xl text-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
              >
                Back to Team
              </Link>
            </div>
          </div>
        </section>
      </div>
    </>
  )
}
