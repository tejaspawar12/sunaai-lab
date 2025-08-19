import { useState } from 'react'
import Link from 'next/link'

export default function Contact() {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  })

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    // Handle form submission here
    console.log('Form submitted:', formData)
  }

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const contactMethods = [
    {
      icon: "📧",
      title: "Email",
      description: "Send us a message anytime",
      contact: "hello@sunaai.lab",
      link: "mailto:hello@sunaai.lab"
    },
    {
      icon: "💬",
      title: "Discord",
      description: "Join our community chat",
      contact: "@sunaai-lab",
      link: "#"
    },
    {
      icon: "🐙",
      title: "GitHub",
      description: "Check out our projects",
      contact: "github.com/sunaai-lab",
      link: "#"
    },
    {
      icon: "📝",
      title: "Notion",
      description: "Access our lab workspace",
      contact: "notion.so/sunaai-lab",
      link: "#"
    }
  ]

  const joinReasons = [
    {
      icon: "🚧",
      title: "Build Cool Stuff",
      description: "Work on AI projects that excite you, from experiments to full demos"
    },
    {
      icon: "📚",
      title: "Learn & Share",
      description: "Access tutorials, case studies, and share your knowledge with the community"
    },
    {
      icon: "🤝",
      title: "Collaborate",
      description: "Connect with other AI enthusiasts, get feedback, and work on group projects"
    },
    {
      icon: "🌐",
      title: "Remote & Flexible",
      description: "Contribute from anywhere, on your own schedule, with full autonomy"
    }
  ]

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-900 to-blue-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
                     <h1 className="text-4xl sm:text-5xl font-bold mb-6">Get in Touch</h1>
           <p className="text-lg sm:text-xl text-blue-100 max-w-3xl mx-auto px-4">
             Ready to join our collaborative AI lab? Have questions about our projects? 
             Want to contribute? Let's talk!
           </p>
        </div>
      </section>

      {/* Contact Methods */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Connect With Us</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Multiple ways to reach out and join our AI lab community
            </p>
          </div>
          
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
             {contactMethods.map((method, index) => (
              <div key={index} className="text-center p-6 bg-gray-50 rounded-lg hover:bg-blue-50 transition-colors">
                <div className="text-4xl mb-4">{method.icon}</div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{method.title}</h3>
                <p className="text-gray-600 mb-4">{method.description}</p>
                <a 
                  href={method.link}
                  className="text-blue-600 hover:text-blue-800 font-medium hover:underline"
                >
                  {method.contact}
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Send Us a Message</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              Tell us about yourself, your interests, or ask any questions about joining our lab
            </p>
          </div>
          
          <div className="bg-white rounded-lg shadow-lg p-8">
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label htmlFor="name" className="block text-sm font-medium text-gray-700 mb-2">
                    Name
                  </label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Your name"
                  />
                </div>
                
                <div>
                  <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="your.email@example.com"
                  />
                </div>
              </div>
              
              <div>
                <label htmlFor="subject" className="block text-sm font-medium text-gray-700 mb-2">
                  Subject
                </label>
                <select
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                >
                  <option value="">Select a subject</option>
                  <option value="join-lab">I want to join the lab</option>
                  <option value="collaborate">I want to collaborate on a project</option>
                  <option value="question">I have a question</option>
                  <option value="feedback">I have feedback</option>
                  <option value="other">Other</option>
                </select>
              </div>
              
              <div>
                <label htmlFor="message" className="block text-sm font-medium text-gray-700 mb-2">
                  Message
                </label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={6}
                  className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  placeholder="Tell us about yourself, your interests, or what you'd like to discuss..."
                />
              </div>
              
              <div className="text-center">
                <button
                  type="submit"
                  className="bg-blue-600 text-white hover:bg-blue-700 font-bold py-4 px-8 rounded-lg text-lg transition-colors"
                >
                  Send Message
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* Why Join Section */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Why Join SuNaAI-Lab?</h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto">
              We're not a startup or formal institution - just passionate AI builders sharing knowledge
            </p>
          </div>
          
                     <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
             {joinReasons.map((reason, index) => (
              <div key={index} className="text-center p-6">
                <div className="text-4xl mb-4">{reason.icon}</div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{reason.title}</h3>
                <p className="text-gray-600">{reason.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Section */}
      <section className="py-20">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Frequently Asked Questions</h2>
            <p className="text-xl text-gray-600">Common questions about joining our lab</p>
          </div>
          
          <div className="space-y-6">
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Do I need to be an expert to join?</h3>
              <p className="text-gray-600">
                Not at all! We welcome AI enthusiasts at all levels. Whether you're just starting out or have years of experience, 
                there's a place for you in our community.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">How much time do I need to commit?</h3>
              <p className="text-gray-600">
                It's completely up to you! Some members contribute daily, others weekly. We believe in flexible, 
                self-driven participation that fits your schedule.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">What kind of projects can I work on?</h3>
              <p className="text-gray-600">
                Anything AI-related! From building chatbots and computer vision tools to researching new techniques 
                or creating educational content. You choose what excites you.
              </p>
            </div>
            
            <div className="bg-white rounded-lg shadow-lg p-6">
              <h3 className="text-lg font-semibold text-gray-900 mb-2">Is this a paid position?</h3>
              <p className="text-gray-600">
                Currently, we're a collaborative community, not a company. We focus on learning, building, 
                and sharing knowledge. Some projects may evolve into commercial opportunities.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-blue-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-4xl font-bold mb-4">
            Ready to Start Building?
          </h2>
          <p className="text-xl text-blue-100 mb-8 max-w-2xl mx-auto">
            Join our remote, collaborative AI lab and be part of something special
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link 
              href="/projects"
              className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              View Our Projects
            </Link>
            <Link 
              href="/resources"
              className="border-2 border-white text-white hover:bg-white hover:text-blue-600 font-bold py-4 px-8 rounded-lg text-lg transition-colors"
            >
              Explore Resources
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}
