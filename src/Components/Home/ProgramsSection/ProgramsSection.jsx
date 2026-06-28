"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ProgramsSection() {
  const programs = [
    {
      title: "3rd to 8th Classes",
      subtitle: "Sainik School, Navodaya Vidyalaya, RIMC",
      description: "Building a strong foundation for competitive entrance exams alongside school academics.",
      icon: "🏫"
    },
    {
      title: "9th to 12th Classes",
      subtitle: "Foundation / Academic Course",
      description: "Dedicated preparation for Board Exams and early foundation for competitive exams.",
      icon: "📚"
    },
    {
      title: "Defence Preparation",
      subtitle: "Physical | Written | Interview",
      description: "Complete preparation for defence services with personality development and fitness training.",
      icon: "🛡️"
    }
  ];

  return (
    <section id="programs" className="section-padding bg-white border-b border-slate-200">
      <div className="container-custom">
        <motion.div 
          className="text-center mb-12"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="text-2xl md:text-4xl font-bold text-slate-900 mb-3">
            Our <span className="text-primary">Programs</span>
          </h2>
          <p className="text-base text-slate-600 max-w-2xl mx-auto">
            हमारे यहाँ COMPETITION के साथ SCHOOL ACADEMIC की तैयारी भी JAD SE कराई जाती है!
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {programs.map((program, index) => (
            <motion.div 
              key={index} 
              className="pro-card p-6 flex flex-col h-full hover:border-primary hover:shadow-lg"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-50px" }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <div className="text-4xl mb-4">{program.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 mb-1">{program.title}</h3>
              <h4 className="text-xs font-bold text-primary uppercase tracking-wide mb-3">{program.subtitle}</h4>
              <p className="text-slate-600 text-sm leading-relaxed flex-grow">
                {program.description}
              </p>
            </motion.div>
          ))}
        </div>
        
        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link href="/programs" className="inline-block bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold py-3 px-8 rounded shadow-sm transition-colors uppercase tracking-wide text-sm">
            View All Programs
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
