"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function ResultSection() {
  const results = [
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
    }
  ];

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="results" className="section-padding bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-3 py-1 rounded bg-orange-100 text-primary font-bold text-xs uppercase tracking-widest border border-orange-200 mb-4">
            Proven Track Record
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
            Incredible <span className="text-primary">Transformations</span>
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            See the dramatic improvements in our students' performance. From average scores to top rankers, our methodology delivers real results.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-5xl mx-auto mb-12">
          {results.map((result, idx) => (
            <motion.div 
              key={result.id} 
              variants={itemVariants}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, margin: "-50px" }}
              className="bg-slate-50 rounded-2xl shadow-sm border border-slate-200 p-6 sm:p-8 hover:shadow-md transition-shadow relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 bg-primary text-white text-xs font-bold px-4 py-1.5 rounded-bl-xl shadow-sm">
                {result.achievement}
              </div>
              
              <div className="flex items-center gap-4 mb-8">
                <div className="w-14 h-14 bg-white border-2 border-slate-200 rounded-full flex items-center justify-center font-bold text-primary text-xl shadow-sm shrink-0">
                  {result.name.charAt(0)}
                </div>
                <div>
                  <h3 className="font-bold text-lg text-slate-900">{result.name}</h3>
                  <p className="text-xs text-slate-500 font-semibold">{result.studentClass}</p>
                </div>
              </div>

              <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-4">
                <div className="bg-white border border-red-100 p-4 rounded-xl text-center shadow-sm">
                  <div className="text-xs font-bold text-red-400 uppercase tracking-widest mb-2">Before</div>
                  <div className="font-semibold text-slate-700 text-sm sm:text-base">{result.beforeMarks}</div>
                </div>

                <div className="flex items-center justify-center text-slate-300">
                  <svg className="w-6 h-6 sm:w-8 sm:h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M14 5l7 7m0 0l-7 7m7-7H3" />
                  </svg>
                </div>

                <div className="bg-primary/5 border border-primary/20 p-4 rounded-xl text-center shadow-sm relative">
                  <div className="text-xs font-bold text-primary uppercase tracking-widest mb-2">After</div>
                  <div className="font-bold text-slate-900 text-sm sm:text-base">{result.afterMarks}</div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div 
          className="text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link href="/results" className="inline-block bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold py-3 px-8 rounded shadow-sm transition-colors uppercase tracking-wide text-sm">
            View All Results
          </Link>
        </motion.div>
        
      </div>
    </section>
  );
}
