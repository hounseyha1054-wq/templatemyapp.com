// src/pages/about.jsx
import { Users, Target, Award, Heart } from "lucide-react";

export default function About() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white pt-16">
      <div className="max-w-5xl mx-auto px-6 py-20">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 
            data-aos="fade-down"
            className="text-6xl font-bold mb-4"
          >
            About Us
          </h1>
          <p 
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-2xl text-gray-400 max-w-2xl mx-auto"
          >
            We create beautiful digital experiences with modern web technologies
          </p>
        </div>

        {/* Story Section */}
        <div className="grid md:grid-cols-2 gap-12 items-center mb-24">
          
          {/* Left - Text */}
          <div data-aos="fade-right" data-aos-delay="200">
            <h2 className="text-4xl font-semibold mb-6">Our Story</h2>
            <p className="text-gray-300 leading-relaxed text-lg mb-6">
              Founded with a passion for clean design and smooth user experiences, 
              we believe every website should feel fast, beautiful, and intuitive.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg">
              Using the latest technologies like React, React Router, and Tailwind CSS, 
              we build applications that not only look great but also perform exceptionally well.
            </p>
          </div>

          {/* Right - Icon Card */}
          <div 
            data-aos="fade-left" 
            data-aos-delay="300"
            className="bg-gray-800/50 border border-white/10 rounded-3xl p-10"
          >
            <div className="flex justify-center mb-8">
              <div 
                className="w-32 h-32 bg-gradient-to-br from-blue-500 to-purple-600 rounded-2xl flex items-center justify-center"
                data-aos="zoom-in"
                data-aos-delay="400"
              >
                <Heart className="w-16 h-16 text-white" />
              </div>
            </div>
            <p 
              className="text-center text-gray-400 italic"
              data-aos="fade-up"
              data-aos-delay="500"
            >
              "Crafted with love, powered by React"
            </p>
          </div>
        </div>

        {/* Values / Features */}
        <div className="mb-20">
          <h2 
            data-aos="fade-up"
            className="text-4xl font-semibold text-center mb-12"
          >
            Our Values
          </h2>
          
          <div className="grid md:grid-cols-3 gap-8">
            {/* Value 1 */}
            <div 
              data-aos="fade-up"
              data-aos-delay="100"
              className="text-center p-8 bg-gray-900/50 rounded-3xl border border-white/10 hover:border-blue-500/50 transition-all group"
            >
              <div className="mx-auto mb-6">
                <Target className="mx-auto text-blue-400" size={48} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Purpose</h3>
              <p className="text-gray-400">
                Creating meaningful digital products that solve real problems.
              </p>
            </div>

            {/* Value 2 */}
            <div 
              data-aos="fade-up"
              data-aos-delay="200"
              className="text-center p-8 bg-gray-900/50 rounded-3xl border border-white/10 hover:border-purple-500/50 transition-all group"
            >
              <div className="mx-auto mb-6">
                <Award className="mx-auto text-purple-400" size={48} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Excellence</h3>
              <p className="text-gray-400">
                Attention to every detail — from code to user interface.
              </p>
            </div>

            {/* Value 3 */}
            <div 
              data-aos="fade-up"
              data-aos-delay="300"
              className="text-center p-8 bg-gray-900/50 rounded-3xl border border-white/10 hover:border-emerald-500/50 transition-all group"
            >
              <div className="mx-auto mb-6">
                <Users className="mx-auto text-emerald-400" size={48} />
              </div>
              <h3 className="text-2xl font-semibold mb-3">Community</h3>
              <p className="text-gray-400">
                Building for people, with people.
              </p>
            </div>
          </div>
        </div>

      </div>
    </div>
  );
}