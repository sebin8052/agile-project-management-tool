

import { useState, useEffect } from "react"
import { useNavigate } from "react-router-dom" // ?? Added proper React Router import
import { ArrowRight, CheckCircle, Users, BarChart3, Zap, Star, PlayCircle, Menu, X } from "lucide-react"

const HomePage = () => {
  const navigate = useNavigate() // ?? Using proper React Router navigation
  
  // ?? Navigation handler functions
  const handleNavigation = (route) => {
    navigate(route) // ?? Navigate to actual routes
  }

  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isVisible, setIsVisible] = useState({})

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setIsVisible((prev) => ({
              ...prev,
              [entry.target.id]: true,
            }))
          }
        })
      },
      { threshold: 0.1 },
    )

    const elements = document.querySelectorAll("[data-animate]")
    elements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  // ?? HERO SECTION DATA
  const features = [
    "Create unlimited workspaces",
    "Collaborate with your team",
    "Track project progress",
    "Manage tasks efficiently",
  ]

  const stats = [
    { number: "50K+", label: "Teams using AgileForge" },
    { number: "2M+", label: "Projects completed" },
    { number: "99.9%", label: "Uptime guarantee" },
    { number: "24/7", label: "Customer support" },
  ]

  // ?? TESTIMONIALS DATA
  const testimonials = [
    {
      name: "Sarah Chen",
      role: "Product Manager",
      company: "TechStart Inc.",
      image: "👩‍💼",
      quote: "AgileForge transformed how our team collaborates. Project delivery improved by 40%!",
    },
    {
      name: "Mike Johnson",
      role: "Engineering Lead",
      company: "DevCorp",
      image: "👨‍💻",
      quote: "The workspace system is intuitive. Our developers love the clean interface.",
    },
    {
      name: "Lisa Park",
      role: "Startup Founder",
      company: "InnovateLab",
      image: "👩‍🚀",
      quote: "From idea to launch, AgileForge kept our team organized and focused.",
    },
  ]

  return (
    <div className="min-h-screen bg-white">
      {/* ?? NAVIGATION HEADER */}
      <nav className="bg-white shadow-sm sticky top-0 z-50 animate-in slide-in-from-top duration-500">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-2 group">
              <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center transform group-hover:scale-110 transition-transform duration-300 group-hover:rotate-12">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="text-xl font-bold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
                AgileForge
              </span>
              <span className="text-purple-600 text-sm font-medium animate-pulse">Pro</span>
            </div>

            <div className="hidden md:flex items-center space-x-8">
              <a
                href="#features"
                className="text-gray-600 hover:text-purple-600 transition-all duration-300 hover:scale-105 relative group"
              >
                Features
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a
                href="#pricing"
                className="text-gray-600 hover:text-purple-600 transition-all duration-300 hover:scale-105 relative group"
              >
                Pricing
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
              </a>
              <a
                href="#about"
                className="text-gray-600 hover:text-purple-600 transition-all duration-300 hover:scale-105 relative group"
              >
                About
                <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-purple-600 group-hover:w-full transition-all duration-300"></span>
              </a>
              {/* ?? SIGN IN BUTTON */}
              <button
                onClick={() => handleNavigation("/login")}
                className="text-purple-600 hover:text-purple-700 font-medium transition-all duration-300 hover:scale-105"
              >
                Sign In
              </button>
              {/* ?? GET STARTED (REGISTER) BUTTON */}
              <button
                onClick={() => handleNavigation("/register")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all duration-300 hover:scale-105 hover:shadow-lg transform"
              >
                Get Started
              </button>
            </div>

            <button
              className="md:hidden transform transition-transform duration-300 hover:scale-110"
              onClick={() => setIsMenuOpen(!isMenuOpen)}
            >
              <div className={`transform transition-transform duration-300 ${isMenuOpen ? "rotate-180" : ""}`}>
                {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </div>
            </button>
          </div>

          {/* ?? MOBILE MENU */}
          <div
            className={`md:hidden bg-white border-t py-4 transform transition-all duration-300 ${isMenuOpen ? "opacity-100 translate-y-0" : "opacity-0 -translate-y-4 pointer-events-none"}`}
          >
            <div className="flex flex-col space-y-4">
              <a
                href="#features"
                className="text-gray-600 hover:text-purple-600 transition-all duration-300 hover:translate-x-2"
              >
                Features
              </a>
              <a
                href="#pricing"
                className="text-gray-600 hover:text-purple-600 transition-all duration-300 hover:translate-x-2"
              >
                Pricing
              </a>
              <a
                href="#about"
                className="text-gray-600 hover:text-purple-600 transition-all duration-300 hover:translate-x-2"
              >
                About
              </a>
              {/* ?? MOBILE SIGN IN */}
              <button
                onClick={() => handleNavigation("/login")}
                className="text-left text-purple-600 hover:text-purple-700 font-medium transition-all duration-300 hover:translate-x-2"
              >
                Sign In
              </button>
              {/* ?? MOBILE GET STARTED */}
              <button
                onClick={() => handleNavigation("/register")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-2 rounded-lg hover:opacity-90 transition-all duration-300 text-left hover:scale-105"
              >
                Get Started
              </button>
            </div>
          </div>
        </div>
      </nav>

      {/* ?? HERO SECTION */}
      <section className="bg-gradient-to-br from-purple-50 via-white to-pink-50 py-20 relative overflow-hidden">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-br from-purple-400/20 to-pink-400/20 rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-br from-pink-400/20 to-purple-400/20 rounded-full blur-3xl animate-pulse delay-1000"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <div className="text-center mb-16">
            <h1 className="text-5xl md:text-6xl font-bold text-gray-900 mb-6 animate-in fade-in slide-in-from-bottom duration-1000">
              Build Amazing Projects
              <span className="block text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
                Together
              </span>
            </h1>
            <p className="text-xl text-gray-600 mb-8 max-w-3xl mx-auto animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
              Create workspaces, manage projects, and collaborate with your team like never before. AgileForge brings
              everything you need into one beautiful platform.
            </p>

            {/* ?? CTA BUTTONS */}
            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mb-12 animate-in fade-in slide-in-from-bottom duration-1000 delay-700">
              <button
                onClick={() => handleNavigation("/register")}
                className="bg-gradient-to-r from-purple-600 to-pink-600 text-white px-8 py-4 rounded-xl font-semibold text-lg hover:opacity-90 transition-all duration-300 flex items-center space-x-2 shadow-lg hover:shadow-xl transform hover:scale-105 hover:-translate-y-1 group"
              >
                <span>Start Free Trial</span>
                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
              </button>
              <button className="flex items-center space-x-2 text-purple-600 font-semibold text-lg hover:text-purple-700 transition-all duration-300 hover:scale-105 group">
                <PlayCircle className="w-6 h-6 group-hover:scale-110 transition-transform duration-300" />
                <span>Watch Demo</span>
              </button>
            </div>

            {/* ?? FEATURE CHECKLIST */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-2xl mx-auto">
              {features.map((feature, index) => (
                <div
                  key={index}
                  className={`flex items-center space-x-2 text-sm text-gray-700 animate-in fade-in slide-in-from-bottom duration-500 hover:scale-105 transition-transform`}
                  style={{ animationDelay: `${900 + index * 100}ms` }}
                >
                  <CheckCircle className="w-4 h-4 text-green-500 flex-shrink-0 animate-pulse" />
                  <span>{feature}</span>
                </div>
              ))}
            </div>
          </div>

          {/* ?? HERO MOCKUP */}
          <div className="relative max-w-5xl mx-auto animate-in fade-in slide-in-from-bottom duration-1000 delay-1000">
            <div className="bg-white rounded-2xl shadow-2xl overflow-hidden border hover:shadow-3xl transition-all duration-500 transform hover:scale-[1.02] hover:-translate-y-2">
              <div className="bg-gray-100 px-4 py-3 flex items-center space-x-2">
                <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                <div className="w-3 h-3 bg-yellow-400 rounded-full animate-pulse delay-100"></div>
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse delay-200"></div>
                <div className="flex-1 text-center">
                  <span className="text-sm text-gray-600">agileforge.com/dashboard</span>
                </div>
              </div>
              <div className="p-8 bg-gradient-to-br from-purple-600 to-pink-600 relative overflow-hidden">
                <div className="absolute inset-0 opacity-10">
                  <div className="absolute top-4 left-4 w-2 h-2 bg-white rounded-full animate-ping"></div>
                  <div className="absolute top-8 right-8 w-1 h-1 bg-white rounded-full animate-ping delay-500"></div>
                  <div className="absolute bottom-4 left-8 w-1.5 h-1.5 bg-white rounded-full animate-ping delay-1000"></div>
                </div>

                <div className="text-white text-center relative">
                  <h3 className="text-2xl font-bold mb-4">Your Workspace Dashboard</h3>
                  <p className="text-purple-100 mb-6">See your projects, team, and progress at a glance</p>
                  <div className="grid grid-cols-3 gap-4">
                    <div className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group">
                      <BarChart3 className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform duration-300" />
                      <div className="text-sm">Analytics</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group delay-100">
                      <Users className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform duration-300" />
                      <div className="text-sm">Team</div>
                    </div>
                    <div className="bg-white/10 rounded-lg p-4 hover:bg-white/20 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 group delay-200">
                      <Zap className="w-8 h-8 mb-2 group-hover:scale-110 transition-transform duration-300" />
                      <div className="text-sm">Projects</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ?? STATS SECTION */}
      <section className="py-16 bg-white" id="stats" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <div
                key={index}
                className={`text-center group hover:scale-110 transition-all duration-500 ${isVisible.stats ? "animate-in fade-in slide-in-from-bottom" : "opacity-0"}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="text-3xl md:text-4xl font-bold text-purple-600 mb-2 group-hover:text-pink-600 transition-colors duration-300">
                  {stat.number}
                </div>
                <div className="text-gray-600 group-hover:text-gray-800 transition-colors duration-300">
                  {stat.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ?? FEATURES SECTION */}
      <section id="features" className="py-20 bg-gray-50" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 ${isVisible.features ? "animate-in fade-in slide-in-from-bottom duration-1000" : "opacity-0"}`}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Everything you need to manage projects</h2>
            <p className="text-xl text-gray-600">Powerful features designed for modern teams</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div
              className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group ${isVisible.features ? "animate-in fade-in slide-in-from-left duration-1000" : "opacity-0"}`}
            >
              <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-purple-200 group-hover:scale-110 transition-all duration-300">
                <Users className="w-6 h-6 text-purple-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-semibold mb-4 group-hover:text-purple-600 transition-colors duration-300">
                Team Collaboration
              </h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                Create workspaces, invite team members, and collaborate in real-time with built-in chat and video calls.
              </p>
            </div>

            <div
              className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group ${isVisible.features ? "animate-in fade-in slide-in-from-bottom duration-1000 delay-200" : "opacity-0"}`}
            >
              <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-blue-200 group-hover:scale-110 transition-all duration-300">
                <BarChart3 className="w-6 h-6 text-blue-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-semibold mb-4 group-hover:text-blue-600 transition-colors duration-300">
                Project Analytics
              </h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                Track progress, monitor team performance, and get insights with detailed analytics and reporting.
              </p>
            </div>

            <div
              className={`bg-white rounded-xl p-8 shadow-lg hover:shadow-2xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group ${isVisible.features ? "animate-in fade-in slide-in-from-right duration-1000 delay-400" : "opacity-0"}`}
            >
              <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mb-6 group-hover:bg-green-200 group-hover:scale-110 transition-all duration-300">
                <Zap className="w-6 h-6 text-green-600 group-hover:scale-110 transition-transform duration-300" />
              </div>
              <h3 className="text-xl font-semibold mb-4 group-hover:text-green-600 transition-colors duration-300">
                Agile Workflows
              </h3>
              <p className="text-gray-600 group-hover:text-gray-700 transition-colors duration-300">
                Sprint planning, kanban boards, story management - everything you need for agile development.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ?? TESTIMONIALS SECTION */}
      <section className="py-20 bg-white" id="testimonials" data-animate>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div
            className={`text-center mb-16 ${isVisible.testimonials ? "animate-in fade-in slide-in-from-bottom duration-1000" : "opacity-0"}`}
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">Loved by teams worldwide</h2>
            <div className="flex justify-center items-center space-x-1 mb-4">
              {[1, 2, 3, 4, 5].map((star) => (
                <Star
                  key={star}
                  className={`w-5 h-5 text-yellow-400 fill-current hover:scale-125 transition-transform duration-300`}
                  style={{ animationDelay: `${star * 100}ms` }}
                />
              ))}
              <span className="ml-2 text-gray-600">4.9/5 from 10,000+ reviews</span>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <div
                key={index}
                className={`bg-gray-50 rounded-xl p-8 hover:bg-white hover:shadow-xl transition-all duration-500 transform hover:scale-105 hover:-translate-y-2 group ${isVisible.testimonials ? "animate-in fade-in slide-in-from-bottom duration-1000" : "opacity-0"}`}
                style={{ animationDelay: `${index * 200}ms` }}
              >
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-4 group-hover:scale-110 transition-transform duration-300">
                    {testimonial.image}
                  </span>
                  <div>
                    <div className="font-semibold group-hover:text-purple-600 transition-colors duration-300">
                      {testimonial.name}
                    </div>
                    <div className="text-sm text-gray-600">{testimonial.role}</div>
                    <div className="text-sm text-purple-600 group-hover:text-pink-600 transition-colors duration-300">
                      {testimonial.company}
                    </div>
                  </div>
                </div>
                <p className="text-gray-700 italic group-hover:text-gray-800 transition-colors duration-300">
                  "{testimonial.quote}"
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ?? CTA SECTION */}
      <section className="py-20 bg-gradient-to-r from-purple-600 to-pink-600 relative overflow-hidden">
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-ping"></div>
          <div className="absolute bottom-10 right-10 w-16 h-16 bg-white/10 rounded-full animate-ping delay-1000"></div>
          <div className="absolute top-1/2 left-1/4 w-12 h-12 bg-white/5 rounded-full animate-pulse"></div>
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative">
          <h2 className="text-4xl font-bold text-white mb-4 animate-in fade-in slide-in-from-bottom duration-1000">
            Ready to transform your workflow?
          </h2>
          <p className="text-xl text-purple-100 mb-8 animate-in fade-in slide-in-from-bottom duration-1000 delay-300">
            Join thousands of teams already using AgileForge
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate-in fade-in slide-in-from-bottom duration-1000 delay-500">
            <button
              onClick={() => handleNavigation("/register")}
              className="bg-white text-purple-600 px-8 py-4 rounded-xl font-semibold text-lg hover:bg-gray-100 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1 shadow-lg hover:shadow-xl"
            >
              Start Your Free Trial
            </button>
            <button
              onClick={() => handleNavigation("/login")}
              className="border-2 border-white text-white px-8 py-4 rounded-xl font-semibold text-lg hover:bg-white hover:text-purple-600 transition-all duration-300 transform hover:scale-105 hover:-translate-y-1"
            >
              Sign In
            </button>
          </div>
        </div>
      </section>

      {/* ?? FOOTER */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="group">
              <div className="flex items-center space-x-2 mb-4">
                <div className="w-8 h-8 bg-gradient-to-br from-purple-600 to-pink-600 rounded-lg flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                  <span className="text-white font-bold text-sm">A</span>
                </div>
                <span className="text-xl font-bold group-hover:text-purple-400 transition-colors duration-300">
                  AgileForge Pro
                </span>
              </div>
              <p className="text-gray-400 group-hover:text-gray-300 transition-colors duration-300">
                The modern project management platform for ambitious teams.
              </p>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Product</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Features</div>
                <div className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Pricing</div>
                <div className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Updates</div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Company</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">About</div>
                <div className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Careers</div>
                <div className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Contact</div>
              </div>
            </div>

            <div>
              <h3 className="font-semibold mb-4">Support</h3>
              <div className="space-y-2 text-gray-400">
                <div className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Help Center</div>
                <div className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Documentation</div>
                <div className="hover:text-purple-400 transition-colors duration-300 cursor-pointer">Community</div>
              </div>
            </div>
          </div>

          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2025 AgileForge Pro. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  )
}

export default HomePage