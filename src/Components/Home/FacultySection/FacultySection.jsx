"use client";
import { motion } from 'framer-motion';

export default function FacultySection() {
  return (
    <section id="faculty" className="section-padding bg-white border-b border-slate-200">
      <div className="container-custom">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-3">
            Special Guidance Under <span className="text-primary">Professors Team</span>
          </h2>
          <p className="text-base text-slate-600">
            BOTH COMBINATIONS HELP IN CRACKING EXAMS!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          
          <motion.div 
            className="pro-card p-8 flex flex-col items-center text-center"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="w-24 h-24 bg-white text-slate-500 rounded-full flex items-center justify-center text-2xl font-bold mb-6 border-2 border-slate-200">
              DSB
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">Deepak Singh Bisht</h3>
            <p className="text-sm font-semibold text-primary mb-4">Assistant Professor</p>
            
            <div className="space-y-2 text-xs text-slate-600 w-full">
              <p className="bg-white py-1.5 px-3 rounded border border-slate-200 w-full block">Specialization in Chemistry</p>
              <p className="bg-white py-1.5 px-3 rounded border border-slate-200 w-full block">4+ Highly Experienced Faculty</p>
              <div className="mt-4 pt-4 border-t border-slate-200">
                <span className="text-primary font-bold tracking-widest uppercase">DIRECTION</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            className="pro-card p-8 flex flex-col items-center text-center h-full justify-center"
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.3 }}
          >
            <div className="w-24 h-24 bg-white text-slate-500 rounded-full flex items-center justify-center text-3xl font-bold mb-6 border-2 border-slate-200">
              21
            </div>
            <h3 className="text-xl font-bold text-slate-900 mb-1">Young Faculty</h3>
            <p className="text-sm font-semibold text-primary mb-4">Energetic & Dedicated Team</p>
            
            <div className="mt-auto pt-4 border-t border-slate-200 w-full">
              <span className="text-primary font-bold tracking-widest uppercase">ENERGY</span>
            </div>
          </motion.div>

        </div>

        <motion.div 
          className="mt-12 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <a href="/faculty" className="inline-block bg-primary hover:bg-orange-600 text-white font-bold py-3 px-8 rounded shadow-md transition-colors uppercase tracking-wide text-sm">
            View All Counselling Faculty
          </a>
        </motion.div>
      </div>
    </section>
  );
}
