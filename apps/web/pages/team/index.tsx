import Link from 'next/link'
import Image from 'next/image'

export default function Team() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 via-blue-50 to-indigo-50">
      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-blue-900 via-blue-800 to-indigo-900 text-white py-24 overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-800/20 to-indigo-800/20"></div>
        
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-5xl sm:text-6xl font-bold mb-8 bg-gradient-to-r from-white to-blue-100 bg-clip-text text-transparent">
            Meet Our Lab Members
          </h1>
          <p className="text-xl sm:text-2xl text-blue-100 max-w-4xl mx-auto px-4 leading-relaxed">
            Passionate AI builders, researchers, and learners who collaborate remotely 
            to push the boundaries of artificial intelligence
          </p>
        </div>
      </section>

      {/* Team Grid */}
      <section className="py-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-5xl font-bold text-gray-900 mb-6">Our Lab Community</h2>
            <div className="w-24 h-1 bg-gradient-to-r from-blue-500 to-purple-500 mx-auto mb-8"></div>
            <p className="text-2xl text-gray-600 max-w-3xl mx-auto leading-relaxed">
              Meet the passionate builders, researchers, and learners who make our lab thrive
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {/* Tejas Pawar Card */}
            <div className="group bg-white rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-gray-100 relative overflow-hidden">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-blue-50 to-purple-50 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative">
                <div className="text-center mb-6">
                  {/* Profile Image with Glow Effect */}
                  <div className="relative w-28 h-28 mx-auto mb-2">
                    <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
                    <div className="relative w-28 h-28 overflow-hidden rounded-full">
                      <Image
                        src="/images/team/tejas-pawar.jpg"
                        alt="Tejas Pawar"
                        width={112}
                        height={112}
                        className="w-full h-full object-cover rounded-full ring-4 ring-white/20 shadow-2xl group-hover:ring-blue-200 transition-all duration-500 group-hover:scale-105"
                        priority
                      />
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-blue-600 transition-colors">
                    Tejas Pawar
                  </h3>
                  <p className="text-blue-600 font-semibold mb-1 text-base">Director & AI Engineer</p>
                  <p className="text-gray-500 text-sm mb-4">Newark, DE, USA</p>
                </div>
                
                {/* Skills Tags */}
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {['LLMs', 'RAG', 'FastAPI', 'Docker'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-blue-100 text-blue-700 text-xs font-medium rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-col gap-3">
                  <Link 
                    href="/portfolio"
                    className="group/btn bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:from-blue-700 hover:to-blue-800 hover:shadow-lg hover:scale-105 text-center"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      View Portfolio
                    </span>
                  </Link>
                </div>
              </div>
            </div>

            {/* Add Me as Member Card */}
            <div className="group bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl shadow-xl p-8 hover:shadow-2xl transition-all duration-500 hover:-translate-y-3 border border-purple-100 relative overflow-hidden">
              {/* Background Gradient */}
              <div className="absolute inset-0 bg-gradient-to-br from-purple-100 to-pink-100 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              
              <div className="relative">
                <div className="text-center mb-6">
                  {/* Icon with Glow Effect */}
                  <div className="relative w-28 h-28 mx-auto mb-2">
                    <div className="absolute inset-0 bg-gradient-to-r from-purple-400 to-pink-500 rounded-full blur-xl opacity-30 group-hover:opacity-60 transition-opacity duration-500"></div>
                    <div className="relative w-28 h-28 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center shadow-2xl group-hover:scale-105 transition-transform duration-500">
                      <svg className="w-12 h-12 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
                      </svg>
                    </div>
                  </div>
                  
                  <h3 className="text-2xl font-bold text-gray-900 mb-1 group-hover:text-purple-600 transition-colors">
                    Join Our Lab
                  </h3>
                  <p className="text-purple-600 font-semibold mb-1 text-base">Become a Member</p>
                  <p className="text-gray-500 text-sm mb-4">Ready to contribute?</p>
                </div>
                
                {/* Skills Tags */}
                <div className="flex flex-wrap justify-center gap-2 mb-6">
                  {['AI/ML', 'Research', 'Building', 'Learning'].map((skill) => (
                    <span key={skill} className="px-3 py-1 bg-purple-100 text-purple-700 text-xs font-medium rounded-full">
                      {skill}
                    </span>
                  ))}
                </div>
                
                <div className="flex flex-col gap-3">
                  <Link 
                    href="/contact"
                    className="group/btn bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-xl font-semibold transition-all duration-300 hover:from-purple-700 hover:to-pink-700 hover:shadow-lg hover:scale-105 text-center"
                  >
                    <span className="flex items-center justify-center gap-2">
                      <svg className="w-4 h-4 transition-transform group-hover/btn:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                      </svg>
                      Get in Touch
                    </span>
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-indigo-800 text-white relative overflow-hidden">
        {/* Background Pattern */}
        <div className="absolute inset-0 bg-gradient-to-br from-blue-800/20 to-indigo-800/20"></div>
        
        <div className="relative max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-5xl font-bold mb-6">
            Join Our Lab
          </h2>
          <p className="text-2xl text-blue-100 mb-10 max-w-3xl mx-auto leading-relaxed">
            Ready to build, learn, and share? We're always looking for passionate AI enthusiasts to join our community
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link 
              href="/contact"
              className="group bg-white text-blue-600 hover:bg-blue-50 font-bold py-5 px-10 rounded-xl text-lg transition-all duration-300 hover:shadow-lg hover:scale-105"
            >
              Get in Touch
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
