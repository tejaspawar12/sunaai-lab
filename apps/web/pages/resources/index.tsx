import Link from 'next/link'

export default function Resources() {
  const categories = [
    { name: "Technical Guides", count: 0, icon: "📚" },
    { name: "Research Papers", count: 0, icon: "🔬" },
    { name: "Tutorials", count: 0, icon: "🎓" },
    { name: "Case Studies", count: 0, icon: "📊" },
    { name: "Industry Insights", count: 0, icon: "💡" },
    { name: "Best Practices", count: 0, icon: "✅" }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                     <h1 className="text-4xl sm:text-5xl font-bold mb-6">Lab Resources & Knowledge</h1>
           <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto px-4">
             Everything we build, learn, and share - from project breakdowns to tutorials 
             and research insights
           </p>
        </div>
      </section>

      {/* Categories Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Explore by Category</h2>
            <p className="text-lg text-gray-600">Find the resources that match your interests and expertise level</p>
          </div>
          
                     <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6">
            {categories.map((category, index) => (
              <Link 
                key={index}
                href={`/resources/category/${category.name.toLowerCase().replace(/\s+/g, '-')}`}
                className="bg-gray-50 hover:bg-blue-50 rounded-lg p-6 text-center transition-colors group"
              >
                <div className="text-3xl mb-3 group-hover:scale-110 transition-transform">{category.icon}</div>
                <h3 className="font-semibold text-gray-900 mb-2">{category.name}</h3>
                <p className="text-sm text-gray-600">{category.count} resources</p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Coming Soon Message */}
      <section className="py-20 bg-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <div className="bg-blue-50 rounded-lg p-12">
            <div className="text-6xl mb-6">🚧</div>
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Content Coming Soon</h2>
            <p className="text-lg text-gray-600 mb-6 max-w-2xl mx-auto">
              We're building our resource library with real, authentic content from SuNaAI-Lab members. 
              Check back soon for tutorials, case studies, and research papers that reflect our actual work.
            </p>
            <div className="text-sm text-gray-500">
              Want to contribute? <Link href="/contact" className="text-blue-600 hover:text-blue-800 font-medium">Get in touch</Link> to share your knowledge!
            </div>
          </div>
        </div>
      </section>

      {/* Newsletter Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Stay Updated
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Get notified when we publish new resources and content from our lab
          </p>
          <div className="max-w-md mx-auto">
            <div className="flex gap-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="flex-1 px-4 py-3 rounded-lg text-gray-900 focus:outline-none focus:ring-2 focus:ring-blue-300"
              />
              <button className="bg-white text-blue-600 hover:bg-blue-50 font-bold px-6 py-3 rounded-lg transition-colors">
                Subscribe
              </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
