"use client";
import { motion } from 'framer-motion';

export default function SeminarSection() {
  const staggerContainer = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemFade = {
    hidden: { opacity: 0, y: 10 },
    visible: { opacity: 1, y: 0 }
  };

  return (
    <section id="seminar" className="section-padding bg-white text-slate-900 border-b border-slate-200">
      <div className="container-custom">
        <motion.div 
          className="pro-card bg-white border-slate-200 p-8 md:p-12 text-center"
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.5 }}
        >
          <div className="inline-block px-4 py-1.5 rounded-full bg-white text-orange-600 font-bold tracking-widest text-xs uppercase mb-6 border border-orange-200">
            Sunday Special Free Seminar
          </div>

          <h2 className="text-2xl md:text-4xl font-bold mb-4 leading-tight text-slate-900">
            पढ़ाई के साथ SKILLS, CONFIDENCE और <br className="hidden md:block" /> 
            <span className="text-primary">CAREER DIRECTION</span>
          </h2>

          <p className="text-base text-slate-600 mb-10 max-w-2xl mx-auto">
            Class 3rd to 12th Students के लिए। 24 तारीख, Sunday, Timing: 4-8 PM <br />
            <strong className="text-slate-900 mt-2 block">Top Rank Holders ko Scholarship! Focus on Results.</strong>
          </p>

          <motion.div 
            className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-10 text-left"
            variants={staggerContainer}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
          >
            <motion.div variants={itemFade} className="bg-white p-5 rounded-lg border border-slate-200">
              <div className="text-2xl mb-3">🎭</div>
              <h3 className="font-bold text-base mb-2 text-slate-900">Cultural Program</h3>
              <ul className="text-xs text-slate-500 space-y-1">
                <li>• Nukkad Natak</li>
                <li>• Music Performance</li>
                <li>• Student Talent Show</li>
              </ul>
            </motion.div>

            <motion.div variants={itemFade} className="bg-white p-5 rounded-lg border border-slate-200">
              <div className="text-2xl mb-3">🗣️</div>
              <h3 className="font-bold text-base mb-2 text-slate-900">Expert Talk</h3>
              <ul className="text-xs text-slate-500 space-y-1">
                <li>• Defence Career Guidance</li>
                <li>• Fitness & Discipline</li>
                <li>• Parents Career Talk</li>
              </ul>
            </motion.div>




          </motion.div>

          <div className="flex flex-col md:flex-row items-center justify-between bg-white p-5 rounded-lg border border-orange-200">
            <div className="text-left mb-4 md:mb-0">
              <p className="font-bold text-base text-slate-900">FREE ENTRY | LIMITED SEATS</p>
              <p className="text-xs text-slate-600 mt-1">Venue: Near Railway Fatak, Gayatri Medical Store First Floor, Halduchaur</p>
            </div>
            <a href="tel:7455892299" className="whitespace-nowrap px-6 py-2.5 bg-primary text-white font-bold rounded hover:bg-orange-600 transition-colors shadow text-sm">
              Call: 7455892299
            </a>
          </div>
          
        </motion.div>
      </div>
    </section>
  );
}
