// src/router/components/LayoutPage.jsx
import { useState } from "react";
import { Link } from "react-router-dom";
import { Search, User, LogIn, X } from "lucide-react";

function LayoutPage() {
  const [showLogin, setShowLogin] = useState(false);
  const [showSignup, setShowSignup] = useState(false);

  return (
    <>
      <nav className="bg-gray-900 text-white sticky top-0 z-50 shadow-lg">
        <div className="max-w-7xl mx-auto px-6 py-4">
          <div className="flex items-center justify-between">

            {/* Logo */}
            <div data-aos="fade-right">
              <Link 
                to="/" 
                className="text-2xl font-bold tracking-tight hover:text-blue-400 transition-colors"
              >
                MyApp
              </Link>
            </div>

            {/* Navigation Links */}
            <ul className="hidden md:flex items-center space-x-8 text-lg">
              <li data-aos="fade-down" data-aos-delay="100">
                <Link to="/" className="hover:text-blue-400 transition-colors duration-200 font-medium">Home</Link>
              </li>
              <li data-aos="fade-down" data-aos-delay="150">
                <Link to="/about" className="hover:text-blue-400 transition-colors duration-200 font-medium">About</Link>
              </li>
              <li data-aos="fade-down" data-aos-delay="200">
                <Link to="/contact" className="hover:text-blue-400 transition-colors duration-200 font-medium">Contact</Link>
              </li>
            </ul>

            {/* Search Bar */}
            <div className="flex-1 max-w-md mx-8 hidden md:block" data-aos="fade-down" data-aos-delay="250">
              <div className="relative group">
                <input
                  type="text"
                  placeholder="Search..."
                  className="w-full bg-gray-800 text-white placeholder-gray-400 rounded-full py-2.5 pl-12 pr-5 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
                />
                <Search 
                  className="absolute left-4 top-3 text-gray-400 group-focus-within:text-blue-400 transition-colors" 
                  size={20} 
                />
              </div>
            </div>

            {/* Right Side - Auth Buttons */}
            <div className="flex items-center gap-3" data-aos="fade-left">
              <button 
                onClick={() => setShowLogin(true)}
                className="hidden sm:flex items-center gap-2 px-5 py-2 text-sm font-medium hover:bg-gray-800 rounded-full transition-colors text-white"
              >
                <LogIn size={18} />
                Login
              </button>

              <button 
                onClick={() => setShowSignup(true)}
                className="bg-blue-600 hover:bg-blue-700 px-6 py-2 text-sm font-semibold rounded-full transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-xl text-white"
              >
                <User size={18} />
                Sign Up
              </button>

              {/* Mobile Menu Button */}
              <button className="md:hidden p-2 text-white">
                <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              </button>
            </div>

          </div>
        </div>
      </nav>

      {/* ====================== LOGIN MODAL ====================== */}
      {showLogin && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4">
          <div 
            data-aos="zoom-in"
            data-aos-duration="300"
            className="bg-gray-900 rounded-3xl w-full max-w-md p-8 relative border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowLogin(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X size={28} />
            </button>

            <h2 
              data-aos="fade-up"
              className="text-3xl font-bold text-center mb-8 text-white"
            >
              Welcome Back
            </h2>

            <form className="space-y-6">
              <div data-aos="fade-up" data-aos-delay="100">
                <label className="block text-sm font-medium mb-2 text-white">Email</label>
                <input 
                  type="email" 
                  className="w-full bg-gray-800 border border-white/20 rounded-2xl px-5 py-3 focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                  placeholder="you@example.com"
                />
              </div>

              <div data-aos="fade-up" data-aos-delay="200">
                <label className="block text-sm font-medium mb-2 text-white">Password</label>
                <input 
                  type="password" 
                  className="w-full bg-gray-800 border border-white/20 rounded-2xl px-5 py-3 focus:outline-none focus:border-blue-500 text-white placeholder-gray-400"
                  placeholder="••••••••"
                />
              </div>

              <button 
                type="submit"
                data-aos="fade-up"
                data-aos-delay="300"
                className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-semibold text-lg transition-all text-white"
              >
                Login
              </button>
            </form>

            <p className="text-center text-gray-400 mt-6">
              Don't have an account?{" "}
              <button 
                onClick={() => { setShowLogin(false); setShowSignup(true); }}
                className="text-blue-400 hover:underline font-medium"
              >
                Sign up
              </button>
            </p>
          </div>
        </div>
      )}

      {/* ====================== SIGN UP MODAL ====================== */}
      {showSignup && (
        <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-[100] p-4">
          <div 
            data-aos="zoom-in"
            data-aos-duration="300"
            className="bg-gray-900 rounded-3xl w-full max-w-md p-8 relative border border-white/10"
            onClick={(e) => e.stopPropagation()}
          >
            <button 
              onClick={() => setShowSignup(false)}
              className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
            >
              <X size={28} />
            </button>

            <h2 
              data-aos="fade-up"
              className="text-3xl font-bold text-center mb-8 text-white"
            >
              Create Account
            </h2>

            <form className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div data-aos="fade-up" data-aos-delay="100">
                  <label className="block text-sm font-medium mb-2 text-white">First Name</label>
                  <input type="text" className="w-full bg-gray-800 border border-white/20 rounded-2xl px-5 py-3 focus:outline-none focus:border-blue-500 text-white placeholder-gray-400" placeholder="John" />
                </div>
                <div data-aos="fade-up" data-aos-delay="150">
                  <label className="block text-sm font-medium mb-2 text-white">Last Name</label>
                  <input type="text" className="w-full bg-gray-800 border border-white/20 rounded-2xl px-5 py-3 focus:outline-none focus:border-blue-500 text-white placeholder-gray-400" placeholder="Doe" />
                </div>
              </div>

              <div data-aos="fade-up" data-aos-delay="200">
                <label className="block text-sm font-medium mb-2 text-white">Email</label>
                <input type="email" className="w-full bg-gray-800 border border-white/20 rounded-2xl px-5 py-3 focus:outline-none focus:border-blue-500 text-white placeholder-gray-400" placeholder="you@example.com" />
              </div>

              <div data-aos="fade-up" data-aos-delay="250">
                <label className="block text-sm font-medium mb-2 text-white">Password</label>
                <input type="password" className="w-full bg-gray-800 border border-white/20 rounded-2xl px-5 py-3 focus:outline-none focus:border-blue-500 text-white placeholder-gray-400" placeholder="Create password" />
              </div>

              <button 
                type="submit"
                data-aos="fade-up"
                data-aos-delay="300"
                className="w-full bg-blue-600 hover:bg-blue-700 py-4 rounded-2xl font-semibold text-lg transition-all text-white"
              >
                Sign Up
              </button>
            </form>

            <p className="text-center text-gray-400 mt-6">
              Already have an account?{" "}
              <button 
                onClick={() => { setShowSignup(false); setShowLogin(true); }}
                className="text-blue-400 hover:underline font-medium"
              >
                Login
              </button>
            </p>
          </div>
        </div>
      )}
    </>
  );
}

export default LayoutPage;