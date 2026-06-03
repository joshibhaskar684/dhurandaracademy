'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function HeroSection() {
  useEffect(() => {
    // Initialize AOS animations
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true, // Ensures the animation happens only once
      offset: 50,
    });
  }, []);

  return (
    <section className="relative h-screen w-full flex flex-col items-center justify-center overflow-hidden bg-gray-900 font-sans antialiased text-white selection:bg-orange-500 selection:text-white">
      
      {/* Background Zoom Animation Styles */}
      <style jsx>{`
        @keyframes backgroundZoom {
          0% { transform: scale(1); }
          100% { transform: scale(1.1); }
        }
        .animate-bg-zoom {
          animation: backgroundZoom 25s linear infinite alternate;
        }
      `}</style>

      {/* Animated Background Image & Overlays */}
      <div className="absolute inset-0 z-0 overflow-hidden">
        {/* Note: Using standard img for easy copy-paste. In production, consider next/image with domains configured */}
        <img 
          src="https://images.unsplash.com/photo-1534438327276-14e5300c3a48?q=80&w=2070&auto=format&fit=crop" 
          className="w-full h-full object-cover object-center animate-bg-zoom" 
          alt="Military and Fitness Training" 
        />
             
        {/* Dark Gradient Overlays for text readability */}
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 via-gray-900/80 to-gray-900/20"></div>
        <div className="absolute inset-0 bg-black/30"></div>
      </div>

      {/* Navigation Bar (Absolute at the top) */}
      <nav 
        className="absolute top-0 left-0 w-full z-20"
        data-aos="fade-down"
      >
        <div className="container mx-auto px-6 md:px-12 py-6 flex justify-between items-center">
          {/* Logo */}
          <div className="text-2xl font-black tracking-tighter uppercase flex items-center gap-2">
            <span className="text-orange-500">
              <svg xmlns="http://www.w3.org/2000/svg" width="32" height="32" viewBox="0 0 256 256">
                <path fill="currentColor" d="M208 40H48a16 16 0 0 0-16 16v56c0 62.17 42.66 116.63 100.86 127.3a15.82 15.82 0 0 0 5.61 0C196.67 228.63 240 174.17 240 112V56a16 16 0 0 0-16-16ZM128 223.37C78.47 213.24 48 165.71 48 112V56h160v56c0 53.7-30.47 101.24-80 111.37Z"/>
                <path fill="currentColor" d="m142.36 109.11l19.57-19.56a8 8 0 0 0-11.31-11.32L131 97.8a48 48 0 1 0 11.32 11.31Z"/>
              </svg>
            </span>
            Dhurandar <span className="text-gray-300 font-light">Academy</span>
          </div>
            
          {/* Desktop Links */}
          <div className="hidden md:flex space-x-8 font-medium text-sm tracking-wide text-gray-200">
            <a href="#" className="hover:text-orange-400 transition-colors duration-300">Home</a>
            <a href="#" className="hover:text-orange-400 transition-colors duration-300">Training Programs</a>
            <a href="/about" className="hover:text-orange-400 transition-colors duration-300">About Us</a>
            <a href="#" className="hover:text-orange-400 transition-colors duration-300">Contact</a>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden text-gray-300 hover:text-white focus:outline-none">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16"></path>
            </svg>
          </button>
        </div>
      </nav>

      {/* Main Hero Content */}
      <div className="relative z-10 w-full container mx-auto px-6 md:px-12 flex flex-col justify-center h-full text-left pt-20">
        <div className="max-w-3xl">
            
          {/* Badge */}
          <div 
            data-aos="fade-up" 
            data-aos-delay="100"
            className="inline-flex items-center gap-2 py-1.5 px-4 rounded-full bg-orange-500/10 text-orange-400 text-xs sm:text-sm font-semibold tracking-widest mb-6 border border-orange-500/30 uppercase shadow-[0_0_15px_rgba(249,115,22,0.2)]"
          >
            <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
            Premier Defence & Fitness Training
          </div>
            
          {/* Headline */}
          <h1 
            data-aos="fade-up" 
            data-aos-delay="200"
            className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-black text-white leading-[1.1] mb-6"
          >
            Forge Your <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">Ultimate Form.</span>
          </h1>
            
          {/* Subheadline */}
          <p 
            data-aos="fade-up" 
            data-aos-delay="300"
            className="text-lg sm:text-xl text-gray-300 mb-10 max-w-2xl leading-relaxed font-light"
          >
            Transform your potential into power. We train the elite for the defence forces and build peak physical resilience with world-class instructors and rigorous discipline.
          </p>
            
          {/* Call to Action Buttons */}
          <div 
            data-aos="fade-up" 
            data-aos-delay="400"
            className="flex flex-col sm:flex-row gap-5"
          >
            <a href="#enroll" className="group relative px-8 py-4 bg-gradient-to-r from-orange-500 to-red-600 text-white font-bold rounded-lg overflow-hidden transition-all duration-300 transform hover:-translate-y-1 hover:shadow-[0_10px_40px_-10px_rgba(249,115,22,0.8)] text-center text-lg">
              <span className="relative z-10">Start Your Journey</span>
              <div className="absolute inset-0 h-full w-full bg-gradient-to-r from-red-600 to-orange-500 opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
            </a>
            
            <a href="#programs" className="group px-8 py-4 bg-transparent border-2 border-gray-400 text-gray-200 font-bold rounded-lg hover:border-white hover:text-white hover:bg-white/5 transition-all duration-300 text-center text-lg flex items-center justify-center gap-2">
              Explore Programs
              <svg xmlns="http://www.w3.org/2000/svg" className="w-5 h-5 transition-transform duration-300 group-hover:translate-x-1" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
              </svg>
            </a>
          </div>
            
          {/* Quick Stats */}
          <div 
            data-aos="fade-up" 
            data-aos-delay="500"
            className="mt-16 grid grid-cols-3 gap-6 pt-8 border-t border-gray-700/50 max-w-2xl"
          >
            <div>
              <h4 className="text-3xl font-black text-white">500+</h4>
              <p className="text-sm text-gray-400 mt-1 uppercase tracking-wider font-semibold">Selections</p>
            </div>
            <div>
              <h4 className="text-3xl font-black text-white">15+</h4>
              <p className="text-sm text-gray-400 mt-1 uppercase tracking-wider font-semibold">Coaches</p>
            </div>
            <div>
              <h4 className="text-3xl font-black text-white">100%</h4>
              <p className="text-sm text-gray-400 mt-1 uppercase tracking-wider font-semibold">Commitment</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}