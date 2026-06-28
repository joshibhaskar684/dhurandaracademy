"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

const allTestimonials = [
  {
    id: 1,
    name: "Rahul Sharma",
    role: "Sainik School Selected (Class 6th)",
    text: "The guidance at Dhurandhar Academy completely transformed my approach. The mock tests and expert faculty helped me crack the Sainik School entrance exam with confidence!",
    rating: 5,
  },
  {
    id: 2,
    name: "Anjali Negi",
    role: "Class 12th Board Topper",
    text: "I was struggling with Physics and Chemistry, but the experienced professors here cleared my concepts from the roots. Highly recommend it to all serious students.",
    rating: 5,
  },
  {
    id: 3,
    name: "Vikas Joshi",
    role: "Parent of 8th Class Student",
    text: "We used to send our son to Haldwani every day. Now we have top-tier education right here in Halduchaur. The discipline and environment are incredible.",
    rating: 5,
  },
  {
    id: 4,
    name: "Neha Bisht",
    role: "Class 10th Student",
    text: "The doubt clearing sessions are amazing. Teachers never get tired of explaining concepts until everyone in the class understands them completely.",
    rating: 5,
  },
  {
    id: 5,
    name: "Karan Singh",
    role: "RIMC Aspirant",
    text: "Preparing for RIMC requires a highly focused strategy and Dhurandhar Academy provided exactly that. The study material is concise and extremely effective.",
    rating: 5,
  },
  {
    id: 6,
    name: "Sunita Bhatt",
    role: "Parent",
    text: "The regular parent-teacher meetings and progress tracking help us stay informed about our child's performance. Very professional academy.",
    rating: 4,
  },
  {
    id: 7,
    name: "Amit Kumar",
    role: "Navodaya Vidyalaya Selected",
    text: "I owe my selection to the continuous motivation and rigorous practice tests conducted here. Thank you Deepak Sir and team!",
    rating: 5,
  },
  {
    id: 8,
    name: "Pooja Pandey",
    role: "Class 11th Science",
    text: "The foundational classes made my transition from 10th to 11th Science so much easier. The faculty is highly qualified and supportive.",
    rating: 5,
  }
];

export default function TestimonialsPage() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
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
            Success Stories
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Student <span className="text-primary">Testimonials</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Discover how Dhurandhar Academy is transforming the educational landscape in Halduchaur through dedication, discipline, and direction.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          {allTestimonials.map((t) => (
            <motion.div key={t.id} variants={itemVariants} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-primary/50 hover:shadow-md transition-all flex flex-col h-full">
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-orange-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-slate-700 italic flex-grow mb-8 leading-relaxed">"{t.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center font-bold text-primary border border-orange-200 shrink-0">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-500 font-medium">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="text-center bg-white p-10 rounded-2xl border border-slate-200 shadow-sm"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.5 }}
        >
          <h3 className="text-2xl font-bold text-slate-900 mb-4">Ready to start your journey?</h3>
          <p className="text-slate-600 mb-8 max-w-xl mx-auto">Join thousands of successful students who found their direction at Dhurandhar Academy.</p>
          <Link href="/#programs" className="inline-block bg-primary hover:bg-orange-600 text-white font-bold py-3 px-8 rounded shadow-md transition-colors uppercase tracking-wide text-sm">
            Explore Programs
          </Link>
        </motion.div>

      </div>
    </div>
  );
}
