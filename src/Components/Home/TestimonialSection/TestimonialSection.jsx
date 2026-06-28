"use client";
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function TestimonialSection() {
  const testimonials = [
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
    }
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2
      }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  return (
    <section id="testimonials" className="section-padding bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <div className="inline-block px-3 py-1 rounded bg-white text-primary font-bold text-xs uppercase tracking-widest border border-orange-200 mb-4">
            Success Stories
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 leading-tight">
            What Our <span className="text-primary">Students</span> Say
          </h2>
          <p className="mt-4 text-slate-600 max-w-2xl mx-auto">
            Don't just take our word for it. Hear directly from the students and parents who have experienced the Dhurandhar difference.
          </p>
        </motion.div>

        <motion.div 
          className="grid grid-cols-1 md:grid-cols-3 gap-8"
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {testimonials.map((t) => (
            <motion.div key={t.id} variants={itemVariants} className="bg-white p-8 rounded-2xl shadow-sm border border-slate-200 hover:border-primary/50 transition-colors flex flex-col h-full">
              <div className="flex gap-1 mb-6">
                {[...Array(t.rating)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-orange-400 fill-current" viewBox="0 0 20 20"><path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" /></svg>
                ))}
              </div>
              <p className="text-slate-600 italic flex-grow mb-6">"{t.text}"</p>
              <div className="flex items-center gap-4 mt-auto">
                <div className="w-12 h-12 bg-orange-100 rounded-full flex items-center justify-center font-bold text-primary border border-orange-200">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <h4 className="font-bold text-slate-900 text-sm">{t.name}</h4>
                  <p className="text-xs text-slate-500">{t.role}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div 
          className="mt-16 text-center"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <Link href="/testimonials" className="inline-block bg-white hover:bg-slate-50 text-slate-900 border border-slate-300 font-bold py-3 px-8 rounded shadow-sm transition-colors uppercase tracking-wide text-sm">
            View All Testimonials
          </Link>
        </motion.div>
        
      </div>
    </section>
  );
}
