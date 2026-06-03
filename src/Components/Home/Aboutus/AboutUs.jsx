'use client';

import { useEffect } from 'react';
import AOS from 'aos';
import 'aos/dist/aos.css';

export default function AboutUs() {
  useEffect(() => {
    AOS.init({
      duration: 800,
      easing: 'ease-out-cubic',
      once: true,
      offset: 100,
    });
  }, []);

  const values = [
    {
      title: 'Discipline',
      description: 'The foundation of all success. We instill military-grade discipline that translates to every aspect of life.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: 'Resilience',
      description: 'Pushing past perceived limits. Our training ensures you bend but never break under extreme physical and mental stress.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M13 10V3L4 14h7v7l9-11h-7z" />
        </svg>
      ),
    },
    {
      title: 'Honor',
      description: 'Doing the right thing, even when it is hard. We forge character that is fit for the armed forces.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: 'Excellence',
      description: 'Settling for nothing less than your absolute best. We build champions, leaders, and elite defenders.',
      icon: (
        <svg className="w-8 h-8" fill="none" viewBox="0 0 24 24" stroke="currentColor">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M5 3v4M3 5h4M6 17v4m-2-2h4m5-16l2.286 6.857L21 12l-5.714 2.143L13 21l-2.286-6.857L5 12l5.714-2.143L13 3z" />
        </svg>
      ),
    }
  ];

  const team = [
    {
      name: 'Capt. Vikram Singh (Retd.)',
      role: 'Founder & Chief Instructor',
      image: 'https://images.unsplash.com/photo-1564564321837-a57b7070ac4f?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Priya Sharma',
      role: 'Head of Physical Conditioning',
      image: 'https://images.unsplash.com/photo-1594381898411-846e7d193883?q=80&w=800&auto=format&fit=crop',
    },
    {
      name: 'Major Anil Kumar',
      role: 'Tactical & SSB Mentor',
      image: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=800&auto=format&fit=crop',
    }
  ];

  return (
    <div className="bg-gray-900 text-white min-h-screen font-sans antialiased selection:bg-orange-500 selection:text-white">
      
      {/* Page Header */}
      <section className="relative py-24 md:py-32 bg-gray-950 overflow-hidden border-b border-gray-800">
        <div className="absolute inset-0 z-0 opacity-20 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-orange-600/40 via-gray-900 to-gray-900"></div>
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <h1 data-aos="fade-up" className="text-4xl md:text-6xl font-black mb-6">
            About <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-red-600">Dhurandar</span>
          </h1>
          <p data-aos="fade-up" data-aos-delay="100" className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto font-light">
            More than just an academy. We are a proving ground where ambition meets sweat, and raw potential is forged into elite capability.
          </p>
        </div>
      </section>

      {/* The Story Section */}
      <section className="py-20 md:py-32 container mx-auto px-6 md:px-12">
        <div className="flex flex-col md:flex-row items-center gap-12 lg:gap-20">
          <div data-aos="fade-right" className="w-full md:w-1/2">
            <div className="relative rounded-2xl overflow-hidden shadow-[0_0_40px_rgba(249,115,22,0.15)] group">
              <div className="absolute inset-0 bg-orange-500/20 group-hover:bg-transparent transition-colors duration-500 z-10"></div>
              <img 
                src="https://images.unsplash.com/photo-1599058917212-d750089bc07e?q=80&w=1200&auto=format&fit=crop" 
                alt="Cadets training" 
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700"
              />
            </div>
          </div>
          <div data-aos="fade-left" className="w-full md:w-1/2 space-y-6">
            <h2 className="text-3xl md:text-4xl font-bold">Forged by Veterans. <br />Built for <span className="text-orange-500">Champions.</span></h2>
            <p className="text-gray-300 leading-relaxed text-lg font-light">
              Founded in 2018 by retired defence personnel, Dhurandar Academy was born out of a stark realization: standard fitness regimes do not prepare candidates for the grueling physical and psychological demands of the armed forces.
            </p>
            <p className="text-gray-300 leading-relaxed text-lg font-light">
              We bridge the gap between civilian comfort and military readiness. Our curriculum integrates combat conditioning, obstacle navigation, SSB interview prep, and rigorous written exam coaching—delivering a 360-degree transformation.
            </p>
            <div className="pt-4 flex gap-8 border-t border-gray-800">
              <div>
                <h4 className="text-4xl font-black text-white">8+</h4>
                <p className="text-sm text-orange-500 mt-1 uppercase tracking-widest font-bold">Years Active</p>
              </div>
              <div>
                <h4 className="text-4xl font-black text-white">10k+</h4>
                <p className="text-sm text-orange-500 mt-1 uppercase tracking-widest font-bold">Hours Trained</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Values Section */}
      <section className="py-20 bg-gray-800/50 border-y border-gray-800">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 data-aos="fade-up" className="text-3xl md:text-5xl font-bold mb-4">Our Core Values</h2>
            <p data-aos="fade-up" data-aos-delay="100" className="text-gray-400 text-lg">The four pillars that dictate how we train, how we think, and how we live.</p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <div 
                key={index}
                data-aos="fade-up"
                data-aos-delay={index * 100}
                className="bg-gray-900 p-8 rounded-xl border border-gray-700 hover:border-orange-500/50 transition-colors duration-300 group"
              >
                <div className="text-orange-500 mb-6 bg-orange-500/10 w-16 h-16 rounded-lg flex items-center justify-center group-hover:bg-orange-500 group-hover:text-white transition-colors duration-300">
                  {value.icon}
                </div>
                <h3 className="text-xl font-bold mb-3 text-white">{value.title}</h3>
                <p className="text-gray-400 leading-relaxed font-light">{value.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Our Team Section */}
      <section className="py-20 md:py-32 container mx-auto px-6 md:px-12">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 data-aos="fade-up" className="text-3xl md:text-5xl font-bold mb-4">Meet The <span className="text-orange-500">Instructors</span></h2>
          <p data-aos="fade-up" data-aos-delay="100" className="text-gray-400 text-lg">Learn directly from those who have walked the path, survived the grind, and worn the uniform.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10 max-w-6xl mx-auto">
          {team.map((member, index) => (
            <div 
              key={index} 
              data-aos="fade-up" 
              data-aos-delay={100 + (index * 100)}
              className="group cursor-pointer"
            >
              <div className="relative overflow-hidden rounded-xl mb-6 aspect-[4/5]">
                <img 
                  src={member.image} 
                  alt={member.name} 
                  className="w-full h-full object-cover object-top grayscale group-hover:grayscale-0 transition-all duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/40 to-transparent opacity-80"></div>
                <div className="absolute bottom-0 left-0 p-6 w-full translate-y-4 group-hover:translate-y-0 transition-transform duration-300">
                  <div className="w-8 h-1 bg-orange-500 mb-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                  <h3 className="text-2xl font-bold text-white mb-1">{member.name}</h3>
                  <p className="text-orange-400 font-medium text-sm tracking-wide">{member.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 bg-orange-600"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-gray-900 to-transparent z-10 w-3/4"></div>
        <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-20 z-0"></div>
        
        <div className="container mx-auto px-6 md:px-12 relative z-20 flex flex-col md:flex-row items-center justify-between">
          <div data-aos="fade-right" className="max-w-2xl mb-10 md:mb-0">
            <h2 className="text-4xl md:text-5xl font-black mb-4">Ready to test your limits?</h2>
            <p className="text-xl text-gray-200 font-light">Join the ranks of our elite alumni. Enrollment for the next batch is now open.</p>
          </div>
          <div data-aos="fade-left">
            <button className="px-8 py-4 bg-white text-gray-900 font-bold rounded-lg text-lg hover:bg-gray-200 hover:shadow-[0_0_30px_rgba(255,255,255,0.4)] transition-all duration-300 transform hover:-translate-y-1">
              Apply For Admission
            </button>
          </div>
        </div>
      </section>

    </div>
  );
}