"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

const allResults = [
  {
    id: 1,
    name: "Aryan Bisht",
    studentClass: "Class 12th PCM",
    beforeMarks: "62% in Pre-Boards",
    afterMarks: "95.2% in Final Boards",
    achievement: "State Top 10 Rank",
  },
  {
    id: 2,
    name: "Priya Joshi",
    studentClass: "Class 10th",
    beforeMarks: "Struggling with Maths (45%)",
    afterMarks: "Scored 98/100 in Maths",
    achievement: "School Topper",
  },
  {
    id: 3,
    name: "Karan Singh",
    studentClass: "Class 8th (Sainik Prep)",
    beforeMarks: "Failed Mock Tests",
    afterMarks: "Cleared Entrance Exam",
    achievement: "Sainik School Selected",
  },
  {
    id: 4,
    name: "Neha Pandey",
    studentClass: "Class 11th Science",
    beforeMarks: "Physics Score: 30%",
    afterMarks: "Physics Score: 85%",
    achievement: "Highest Improvement",
  },
  {
    id: 5,
    name: "Rahul Bhatt",
    studentClass: "Dropper (NDA Prep)",
    beforeMarks: "Screened Out in SSB",
    afterMarks: "Recommended from 11 SSB",
    achievement: "NDA Selected",
  },
  {
    id: 6,
    name: "Anjali Negi",
    studentClass: "Class 12th PCB",
    beforeMarks: "NEET Mock Score: 250",
    afterMarks: "NEET Final Score: 640",
    achievement: "Govt Medical College",
  }
];

export default function ResultsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, scale: 0.95 },
    visible: { opacity: 1, scale: 1, transition: { duration: 0.5 } }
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
            Proven Track Record
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Our <span className="text-primary">Results</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Real students. Real transformations. See how Dhurandhar Academy helps students overcome their weaknesses and achieve their highest potential.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {allResults.map((result) => (
            <motion.div 
              key={result.id} 
              variants={itemVariants} 
              className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:border-primary/50 hover:shadow-md transition-all relative overflow-hidden flex flex-col"
            >
              <div className="absolute top-0 right-0 bg-primary text-white text-[10px] sm:text-xs font-bold px-3 py-1 rounded-bl-xl shadow-sm">
                {result.achievement}
              </div>
              
              <div className="flex items-center gap-4 mb-6">
                <div className="w-12 h-12 bg-slate-50 border border-slate-200 rounded-full flex items-center justify-center font-bold text-primary text-lg shadow-sm shrink-0">
                  {result.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-base">{result.name}</h4>
                  <p className="text-xs text-slate-500 font-semibold">{result.studentClass}</p>
                </div>
              </div>

              <div className="flex-grow flex flex-col justify-center">
                <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-2 sm:gap-4">
                  <div className="bg-slate-50 border border-red-100 p-3 rounded-lg text-center shadow-sm">
                    <div className="text-[10px] font-bold text-red-400 uppercase tracking-widest mb-1">Before</div>
                    <div className="font-medium text-slate-600 text-xs sm:text-sm">{result.beforeMarks}</div>
                  </div>

                  <div className="flex items-center justify-center text-slate-300 shrink-0">
                    <svg className="w-5 h-5 sm:w-6 sm:h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                    </svg>
                  </div>

                  <div className="bg-orange-50 border border-orange-200 p-3 rounded-lg text-center shadow-sm relative">
                    <div className="text-[10px] font-bold text-primary uppercase tracking-widest mb-1">After</div>
                    <div className="font-bold text-slate-900 text-xs sm:text-sm">{result.afterMarks}</div>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center bg-white p-10 rounded-2xl border border-slate-200 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.3 }}
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-4">You could be our next success story!</h3>
          <p className="text-slate-600 mb-8 max-w-xl mx-auto">Don't wait for your marks to drop. Get the right guidance at the right time.</p>
          <Link href="/#programs" className="inline-block bg-primary hover:bg-orange-600 text-white font-bold py-3 px-8 rounded shadow-md transition-colors uppercase tracking-wide text-sm">
            Explore Programs
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
