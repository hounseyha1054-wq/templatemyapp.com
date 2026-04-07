// src/pages/home.jsx
import { Link } from "react-router-dom";
import { ArrowRight, Sparkles, Users, Zap } from "lucide-react";

export default function Home() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white">
      
      {/* Hero Section */}
      <div className="relative pt-20 pb-32 px-6 overflow-hidden">
        <div className="max-w-5xl mx-auto text-center">
          
          <div 
            data-aos="fade-down" 
            className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-5 py-2 rounded-full mb-6 border border-white/20"
          >
            <Sparkles className="text-yellow-400" size={20} />
            <span className="text-sm font-medium">Welcome to the Future</span>
          </div>

          <h1 
            data-aos="fade-up" 
            data-aos-delay="100"
            className="text-6xl md:text-7xl font-bold tracking-tight leading-tight mb-6"
          >
            Build Something
            <span className="bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"> Amazing</span>
          </h1>

          <p 
            data-aos="fade-up" 
            data-aos-delay="200"
            className="text-xl md:text-2xl text-gray-400 max-w-2xl mx-auto mb-10"
          >
            A modern React app with beautiful design, smooth navigation, 
            and powerful features.
          </p>

          <div 
            data-aos="fade-up" 
            data-aos-delay="300"
            className="flex flex-col sm:flex-row gap-4 justify-center"
          >
            <Link 
              to="/about" 
              className="group bg-white text-black px-8 py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 hover:bg-gray-100 transition-all duration-300 shadow-xl"
            >
              Explore More
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
          </div>
        </div>
      </div>

      {/* Features Section */}
      <div className="py-20 px-6 bg-gray-950">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-16">
            <h2 data-aos="fade-up" className="text-4xl font-bold mb-4">Why Choose Us?</h2>
            <p data-aos="fade-up" data-aos-delay="100" className="text-gray-400 text-lg">Everything you need to succeed</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            <div data-aos="fade-up" data-aos-delay="100" className="bg-gray-900/50 border border-white/10 rounded-3xl p-8 hover:border-blue-500/50 transition-all group">
              <div className="w-14 h-14 bg-blue-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="text-blue-400" size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Lightning Fast</h3>
              <p className="text-gray-400 leading-relaxed">Instant navigation with React Router.</p>
            </div>

            <div data-aos="fade-up" data-aos-delay="200" className="bg-gray-900/50 border border-white/10 rounded-3xl p-8 hover:border-purple-500/50 transition-all group">
              <div className="w-14 h-14 bg-purple-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Users className="text-purple-400" size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Beautiful Design</h3>
              <p className="text-gray-400 leading-relaxed">Modern UI with smooth animations.</p>
            </div>

            <div data-aos="fade-up" data-aos-delay="300" className="bg-gray-900/50 border border-white/10 rounded-3xl p-8 hover:border-emerald-500/50 transition-all group">
              <div className="w-14 h-14 bg-emerald-500/10 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="text-emerald-400" size={32} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Easy to Use</h3>
              <p className="text-gray-400 leading-relaxed">Clean and scalable code structure.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}