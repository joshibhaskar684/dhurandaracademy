"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';
import { openEnrollModal } from '@/Components/Shared/EnrollModal';

const allPrograms = [
  {
    id: 1,
    title: "Foundation Batch",
    classes: "Class 3rd to 8th",
    description: "Building strong fundamentals in Mathematics, Science, and English. Focus on conceptual clarity and regular assessments to prepare students for higher classes.",
    features: ["Daily Practice Papers", "Weekly Tests", "Doubt Clearing Sessions", "Parent-Teacher Meetings"],
    icon: "📚"
  },
  {
    id: 2,
    title: "Pre-Board Target",
    classes: "Class 9th & 10th",
    description: "Intensive preparation for Board Exams. We cover the entire NCERT syllabus rigorously, supplemented with previous year questions and mock tests.",
    features: ["NCERT Coverage", "Mock Board Exams", "Chapter-wise Notes", "Career Counseling"],
    icon: "🎯"
  },
  {
    id: 3,
    title: "Science Special (PCM/PCB)",
    classes: "Class 11th & 12th",
    description: "Specialized coaching for Physics, Chemistry, Mathematics, and Biology. Aligned with both Board Exams and foundational competitive exam prep (JEE/NEET).",
    features: ["Expert Faculty", "Lab Practical Theory", "Advanced Study Material", "Performance Tracking"],
    icon: "🔬"
  },
  {
    id: 4,
    title: "Commerce & Humanities",
    classes: "Class 11th & 12th",
    description: "Comprehensive guidance for Accounts, Economics, Business Studies, and Humanities subjects to ensure top scores in board examinations.",
    features: ["Case Study Analysis", "Answer Writing Practice", "Current Affairs", "Guest Lectures"],
    icon: "📊"
  },
  {
    id: 5,
    title: "Sainik/RIMC Entrance",
    classes: "Class 5th to 8th",
    description: "Rigorous training for Sainik School, Navodaya Vidyalaya, and RIMC entrance exams. Includes physical fitness guidance and mental ability training.",
    features: ["Reasoning & Aptitude", "GK & Current Affairs", "Mock Interviews", "Physical Fitness Tips"],
    icon: "🎖️"
  },
  {
    id: 6,
    title: "NDA Foundation",
    classes: "Class 11th, 12th & Droppers",
    description: "Dedicated preparation for National Defence Academy written exam. Focus on Mathematics, General Ability Test, and SSB Interview orientation.",
    features: ["SSB Guidance", "Extensive GAT Prep", "Shortcuts in Maths", "Previous Year Papers"],
    icon: "🦅"
  }
];

export default function ProgramsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } }
  };

  return (
    <div className="bg-slate-50 min-h-screen py-16 pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-3 py-1 rounded bg-white text-primary font-bold text-xs uppercase tracking-widest border border-orange-200 mb-4">
            Our Offerings
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Academic <span className="text-primary">Programs</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Comprehensive learning programs tailored for every academic milestone, from foundation building to competitive excellence.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {allPrograms.map((program) => (
            <motion.div 
              key={program.id} 
              variants={itemVariants} 
              className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-md hover:border-primary/50 transition-all flex flex-col h-full group"
            >
              <div className="p-6 border-b border-slate-100 bg-slate-50/50 flex justify-between items-start">
                <div>
                  <div className="text-xs font-bold text-slate-500 uppercase tracking-widest mb-1">{program.classes}</div>
                  <h3 className="font-bold text-xl text-slate-900 group-hover:text-primary transition-colors">{program.title}</h3>
                </div>
                <div className="text-3xl bg-white w-12 h-12 rounded-full flex items-center justify-center shadow-sm border border-slate-100 shrink-0">
                  {program.icon}
                </div>
              </div>
              
              <div className="p-6 flex-grow flex flex-col">
                <p className="text-slate-600 text-sm leading-relaxed mb-6 flex-grow">
                  {program.description}
                </p>
                
                <div className="mb-6">
                  <h4 className="text-xs font-bold text-slate-900 uppercase tracking-wider mb-3">Key Features:</h4>
                  <ul className="space-y-2">
                    {program.features.map((feature, idx) => (
                      <li key={idx} className="flex items-start gap-2 text-sm text-slate-600">
                        <svg className="w-4 h-4 text-green-500 mt-0.5 shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 13l4 4L19 7" />
                        </svg>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
                
                <button 
                  onClick={openEnrollModal} 
                  className="w-full block text-center bg-white border border-primary text-primary hover:bg-primary hover:text-white font-bold py-2.5 px-4 rounded shadow-sm transition-colors text-sm uppercase tracking-wide mt-auto"
                >
                  Enroll in Program
                </button>
              </div>
            </motion.div>
          ))}
        </motion.div>

      </div>
    </div>
  );
}
