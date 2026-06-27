"use client";
import Link from 'next/link';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: { 
      opacity: 1,
      transition: { staggerChildren: 0.2, delayChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  return (
    <section className="relative min-h-[85vh] flex items-center justify-center bg-white border-b border-slate-200">
      <div className="container-custom relative z-10 pt-16 md:pt-0">
        <motion.div 
          className="text-center max-w-4xl mx-auto"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <motion.div variants={itemVariants} className="mb-6">
            <span className="inline-block px-4 py-1.5 rounded-full bg-white text-primary text-xs font-bold tracking-wide uppercase border border-orange-200">
              Admission Open (From 28th May 2026)
            </span>
          </motion.div>
          
          <motion.h1 variants={itemVariants} className="text-3xl md:text-5xl lg:text-6xl font-extrabold text-slate-900 tracking-tight leading-tight mb-6">
            <span className="block mb-2">अब हल्द्वानी नहीं जाना पड़ेगा!</span>
            <span className="text-primary">HALDUCHAUR</span> में ही अब सपना होगा साकार
          </motion.h1>
          
          <motion.p variants={itemVariants} className="mt-4 text-lg md:text-xl text-slate-600 font-medium leading-relaxed max-w-2xl mx-auto">
            DISCIPLINE SE DIRECTION, DIRECTION SE SELECTION. <br/>
            YAHAN SAPNE NAHI, <span className="font-bold text-slate-900">SELECTION TAIYAAR HOTE HAIN!</span>
          </motion.p>

          <motion.div variants={itemVariants} className="mt-10 flex flex-col sm:flex-row gap-4 justify-center items-center">
            <a href="tel:9457425096" className="w-full sm:w-auto px-8 py-3.5 bg-primary hover:bg-orange-600 text-white rounded font-bold shadow-md transition-colors text-sm uppercase tracking-wide">
              Register Now
            </a>
            <Link href="#seminar" className="w-full sm:w-auto px-8 py-3.5 bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 rounded font-bold shadow-sm transition-colors text-sm uppercase tracking-wide">
              Free Seminar Details
            </Link>
          </motion.div>

          <motion.div variants={itemVariants} className="mt-16 grid grid-cols-1 md:grid-cols-2 gap-6 text-left max-w-3xl mx-auto">
            <div className="pro-card p-6">
              <h3 className="font-bold text-lg text-slate-900">First 21 Students</h3>
              <p className="text-slate-600 text-sm mt-1">Get Free Books & Notes immediately upon registration.</p>
            </div>
            <div className="pro-card p-6">
              <h3 className="font-bold text-lg text-slate-900">11 Days Free</h3>
              <p className="text-slate-600 text-sm mt-1">Scholarship test preparation with expert guidance.</p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}