"use client";
import { motion } from 'framer-motion';

export default function FeaturesSection() {
  const features = [
    "सभी विषयों की मजबूत नींव (Strong Foundation in all subjects)",
    "नियमित टेस्ट सीरीज और डाउट सेशन (Regular Test Series & Doubt Sessions)",
    "पर्सनालाइज्ड ध्यान और प्रगति रिपोर्ट (Personalized Attention & Progress Report)",
    "डिसिप्लिन, मोटिवेशन और मजबूत मार्गदर्शन (Discipline, Motivation & Strong Guidance)",
  ];

  return (
    <section id="features" className="section-padding bg-white border-b border-slate-200">
      <div className="container-custom">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          
          <motion.div 
            className="space-y-6"
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6 }}
          >
            <div className="inline-block px-3 py-1 rounded bg-white text-slate-700 font-bold text-xs uppercase tracking-widest border border-slate-300">
              Why Choose Us?
            </div>
            <h2 className="text-2xl md:text-4xl font-bold text-slate-900 leading-tight">
              उत्कृष्ट शिक्षा <br/>
              <span className="text-primary">प्रतियोगिता और अकादमिक दोनों के लिए</span>
            </h2>
            <p className="text-base text-slate-600 leading-relaxed">
              ताकि आपका बच्चा बचपन से ही टेक्नोलॉजी के साथ बढ़े! 
              दिन की 3 फ्री डेमो क्लास देखिए, समझिए, फिर निर्णय लीजिए! 
              <span className="block mt-4 font-bold text-slate-800">हमारा वादा, आपका भरोसा ! दिन में अपने बच्चे में सुधार देखें!</span>
            </p>

            <ul className="space-y-3 mt-6">
              {features.map((feature, idx) => (
                <li key={idx} className="flex items-start gap-3">
                  <div className="flex-shrink-0 w-5 h-5 rounded-full bg-white flex items-center justify-center mt-0.5 border border-orange-200">
                    <svg className="w-3 h-3 text-primary" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="3" d="M5 13l4 4L19 7"></path></svg>
                  </div>
                  <span className="text-sm text-slate-700 font-medium">{feature}</span>
                </li>
              ))}
            </ul>
          </motion.div>

          <motion.div 
            className="pro-card p-8"
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-100px" }}
            transition={{ duration: 0.6, delay: 0.2 }}
          >
            <h3 className="text-xl font-bold text-center mb-6 text-slate-900">Admission Highlights</h3>
            
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 rounded-lg bg-white border border-slate-200">
                <div className="w-10 h-10 flex-shrink-0 bg-white border border-orange-200 rounded-full flex items-center justify-center text-xl">🎓</div>
                <div>
                  <h4 className="font-bold text-sm text-slate-900">अनुभवी फैकल्टी</h4>
                  <p className="text-xs text-slate-500">विश्वविद्यालय प्रोफेसर की गाइडेंस</p>
                </div>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
}
