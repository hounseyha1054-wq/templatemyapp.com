// src/pages/contact.jsx
import { Mail, Phone, MapPin, Send } from "lucide-react";

export default function Contact() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-950 to-black text-white pt-16 pb-20">
      <div className="max-w-4xl mx-auto px-6">
        
        {/* Header */}
        <div className="text-center mb-16">
          <h1 
            data-aos="fade-down"
            className="text-6xl font-bold mb-4"
          >
            Get In Touch
          </h1>
          <p 
            data-aos="fade-up"
            data-aos-delay="100"
            className="text-xl text-gray-400"
          >
            We'd love to hear from you
          </p>
        </div>

        <div className="grid md:grid-cols-5 gap-10">
          
          {/* Contact Info */}
          <div className="md:col-span-2 space-y-10">
            <div>
              <h3 
                data-aos="fade-right"
                className="text-2xl font-semibold mb-8"
              >
                Contact Information
              </h3>
              
              <div className="space-y-8">
                {/* Email */}
                <div 
                  data-aos="fade-right"
                  data-aos-delay="100"
                  className="flex gap-5"
                >
                  <div className="w-12 h-12 bg-blue-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Mail className="text-blue-400" size={26} />
                  </div>
                  <div>
                    <p className="font-medium">Email</p>
                    <a 
                      href="mailto:hounseyha1054@gmail.com" 
                      className="text-gray-400 hover:text-white transition-colors"
                    >
                      hounseyha1054@gmail.com
                    </a>
                  </div>
                </div>

                {/* Phone */}
                <div 
                  data-aos="fade-right"
                  data-aos-delay="200"
                  className="flex gap-5"
                >
                  <div className="w-12 h-12 bg-purple-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <Phone className="text-purple-400" size={26} />
                  </div>
                  <div>
                    <p className="font-medium">Phone</p>
                    <p className="text-gray-400">+855 16903850</p>
                  </div>
                </div>

                {/* Location */}
                <div 
                  data-aos="fade-right"
                  data-aos-delay="300"
                  className="flex gap-5"
                >
                  <div className="w-12 h-12 bg-emerald-500/10 rounded-2xl flex items-center justify-center flex-shrink-0">
                    <MapPin className="text-emerald-400" size={26} />
                  </div>
                  <div>
                    <p className="font-medium">Location</p>
                    <p className="text-gray-400">Phnom Penh, Cambodia</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Contact Form */}
          <div 
            data-aos="fade-left"
            data-aos-delay="200"
            className="md:col-span-3 bg-gray-900/60 border border-white/10 rounded-3xl p-10"
          >
            <form className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div data-aos="fade-up" data-aos-delay="300">
                  <label className="block text-sm font-medium mb-2">First Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-800 border border-white/20 rounded-2xl px-5 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="John"
                  />
                </div>
                <div data-aos="fade-up" data-aos-delay="400">
                  <label className="block text-sm font-medium mb-2">Last Name</label>
                  <input 
                    type="text" 
                    className="w-full bg-gray-800 border border-white/20 rounded-2xl px-5 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                    placeholder="Doe"
                  />
                </div>
              </div>

              <div data-aos="fade-up" data-aos-delay="500">
                <label className="block text-sm font-medium mb-2">Email Address</label>
                <input 
                  type="email" 
                  className="w-full bg-gray-800 border border-white/20 rounded-2xl px-5 py-3 focus:outline-none focus:border-blue-500 transition-colors"
                  placeholder="you@example.com"
                />
              </div>

              <div data-aos="fade-up" data-aos-delay="600">
                <label className="block text-sm font-medium mb-2">Message</label>
                <textarea 
                  rows="6"
                  className="w-full bg-gray-800 border border-white/20 rounded-3xl px-5 py-4 focus:outline-none focus:border-blue-500 transition-colors resize-y"
                  placeholder="How can we help you today?"
                ></textarea>
              </div>

              <button 
                type="submit"
                data-aos="fade-up"
                data-aos-delay="700"
                className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-semibold text-lg flex items-center justify-center gap-3 transition-all duration-200 active:scale-95"
              >
                Send Message
                <Send size={22} />
              </button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
}