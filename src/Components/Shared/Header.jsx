"use client";
import Link from 'next/link';
import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { openEnrollModal } from './EnrollModal';

export default function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="fixed w-full top-0 z-50 bg-white shadow-md border-b border-slate-200 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div className="flex-shrink-0 flex items-center gap-3">
            {/* Professional Logo Icon */}
            <div className="w-10 h-10 bg-primary rounded flex items-center justify-center font-bold text-lg text-white shadow-sm">
              DA
            </div>
            <div>
              <Link href="/" className="font-bold text-xl tracking-tight flex flex-col leading-tight text-slate-900">
                <span className="text-primary">Dhurandhar</span>
                <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">Academy & Classes</span>
              </Link>
            </div>
          </div>
          
          <nav className="hidden md:flex space-x-8">
            <Link href="/programs" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Programs</Link>
            <Link href="/faculty" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Faculty</Link>
            <Link href="/results" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Results</Link>
            <Link href="/testimonials" className="text-sm font-semibold text-slate-600 hover:text-primary transition-colors">Testimonials</Link>
          </nav>
          
          <div className="hidden md:flex items-center space-x-6">
            <button onClick={openEnrollModal} className="bg-primary hover:bg-orange-600 text-white px-6 py-2 rounded font-semibold shadow transition-colors text-sm">
              Enroll Now
            </button>
          </div>

          <div className="md:hidden flex items-center">
            <button onClick={() => setIsOpen(!isOpen)} className="text-slate-600 hover:text-primary p-2 focus:outline-none">
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu with Framer Motion */}
      <AnimatePresence>
        {isOpen && (
          <motion.div 
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white border-t border-slate-200 overflow-hidden"
          >
            <div className="px-4 pt-2 pb-6 space-y-1 sm:px-6">
              <Link onClick={() => setIsOpen(false)} href="/programs" className="block px-3 py-3 rounded-md text-sm font-semibold text-slate-700 hover:bg-slate-100">Programs</Link>
              <Link onClick={() => setIsOpen(false)} href="/faculty" className="block px-3 py-3 rounded-md text-sm font-semibold text-slate-700 hover:bg-slate-100">Faculty</Link>
              <Link onClick={() => setIsOpen(false)} href="/results" className="block px-3 py-3 rounded-md text-sm font-semibold text-slate-700 hover:bg-slate-100">Results</Link>
              <Link onClick={() => setIsOpen(false)} href="/testimonials" className="block px-3 py-3 rounded-md text-sm font-semibold text-slate-700 hover:bg-slate-100">Testimonials</Link>
              <button onClick={(e) => { setIsOpen(false); openEnrollModal(e); }} className="block mt-4 text-center bg-primary text-white px-6 py-3 rounded font-bold shadow w-full">Enroll Now</button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
