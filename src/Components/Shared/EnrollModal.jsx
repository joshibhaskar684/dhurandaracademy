"use client";
import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import axios from 'axios';

export const modalManager = {
  open: null
};

export const openEnrollModal = (e) => {
  if (e) e.preventDefault();
  if (modalManager.open) {
    modalManager.open();
  } else {
    console.warn("Modal not mounted yet.");
  }
};

export default function EnrollModal() {
  const [isOpen, setIsOpen] = useState(false);
  const [status, setStatus] = useState('idle'); // idle, submitting, success
  
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    studentClass: '',
    mainstream: '',
    program: '',
    address: '',
    message: ''
  });

  useEffect(() => {
    modalManager.open = () => setIsOpen(true);
    return () => { modalManager.open = null; };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('submitting');
    
    try {
      // API call via axios
      const response = await axios.post('/api/enroll', formData);
      
      if (response.status === 201) {
        setStatus('success');
        setTimeout(() => {
          closeModal();
        }, 2000);
      } else {
        console.error('Failed to submit enrollment');
        setStatus('idle');
      }
    } catch (error) {
      console.error('Enrollment error:', error);
      setStatus('idle');
    }
  };

  const closeModal = () => {
    setIsOpen(false);
    setStatus('idle');
    setFormData({ name: '', email: '', phone: '', studentClass: '', mainstream: '', program: '', address: '', message: '' });
  };

  const needsMainstream = formData.studentClass === '11th' || formData.studentClass === '12th';

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 sm:p-6 overflow-y-auto bg-slate-900/60 backdrop-blur-sm">
          <motion.div 
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            transition={{ duration: 0.2 }}
            className="bg-white rounded-xl shadow-2xl w-full max-w-lg my-auto relative flex flex-col max-h-[90vh]"
          >
            {/* Header */}
            <div className="p-5 border-b border-slate-200 flex justify-between items-center sticky top-0 bg-white rounded-t-xl z-10 shrink-0">
              <h2 className="text-xl font-bold text-slate-900">Enrollment Application</h2>
              <button 
                onClick={closeModal}
                className="w-8 h-8 flex items-center justify-center rounded-full bg-slate-100 text-slate-500 hover:bg-slate-200 hover:text-slate-700 transition-colors"
              >
                ✕
              </button>
            </div>

            {/* Body */}
            <div className="p-5 overflow-y-auto grow">
              {status === 'success' ? (
                <div className="text-center py-10">
                  <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4 text-3xl">✓</div>
                  <h3 className="text-xl font-bold text-slate-900 mb-2">Request Submitted!</h3>
                  <p className="text-slate-600">Thank you for your interest. Our team will contact you shortly.</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Full Name *</label>
                    <input required type="text" name="name" value={formData.name} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Enter student's name" />
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Email Address</label>
                      <input type="email" name="email" value={formData.email} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="Email (optional)" />
                    </div>
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Phone Number *</label>
                      <input required type="tel" name="phone" value={formData.phone} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="10-digit number" />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="block text-sm font-semibold text-slate-700 mb-1">Class *</label>
                      <select required name="studentClass" value={formData.studentClass} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white">
                        <option value="">Select Class</option>
                        <option value="3rd">3rd</option>
                        <option value="4th">4th</option>
                        <option value="5th">5th</option>
                        <option value="6th">6th</option>
                        <option value="7th">7th</option>
                        <option value="8th">8th</option>
                        <option value="9th">9th</option>
                        <option value="10th">10th</option>
                        <option value="11th">11th</option>
                        <option value="12th">12th</option>
                        <option value="Passout">Passout / Dropper</option>
                      </select>
                    </div>
                    
                    <AnimatePresence mode="popLayout">
                      {needsMainstream && (
                        <motion.div
                          initial={{ opacity: 0, scale: 0.9 }}
                          animate={{ opacity: 1, scale: 1 }}
                          exit={{ opacity: 0, scale: 0.9 }}
                        >
                          <label className="block text-sm font-semibold text-slate-700 mb-1">Mainstream *</label>
                          <select required name="mainstream" value={formData.mainstream} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white">
                            <option value="">Select Stream</option>
                            <option value="PCM">PCM (Science)</option>
                            <option value="PCB">PCB (Science)</option>
                            <option value="Commerce">Commerce</option>
                            <option value="Arts">Arts / Humanities</option>
                          </select>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Program *</label>
                    <select required name="program" value={formData.program} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary bg-white">
                      <option value="">Select Program</option>
                      <option value="Foundation Batch (3rd to 8th)">Foundation Batch (3rd to 8th)</option>
                      <option value="Pre-Board Target (9th & 10th)">Pre-Board Target (9th & 10th)</option>
                      <option value="Science Special (PCM/PCB)">Science Special (PCM/PCB)</option>
                      <option value="Commerce & Humanities">Commerce & Humanities</option>
                      <option value="Sainik/RIMC Entrance">Sainik/RIMC Entrance</option>
                      <option value="NDA Foundation">NDA Foundation</option>
                    </select>
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Address *</label>
                    <input required type="text" name="address" value={formData.address} onChange={handleChange} className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary" placeholder="City, Area" />
                  </div>

                  <div>
                    <label className="block text-sm font-semibold text-slate-700 mb-1">Message / Query (Optional)</label>
                    <textarea name="message" value={formData.message} onChange={handleChange} rows="2" className="w-full px-3 py-2 border border-slate-300 rounded focus:outline-none focus:border-primary focus:ring-1 focus:ring-primary resize-none" placeholder="Any specific questions?"></textarea>
                  </div>

                </form>
              )}
            </div>

            {/* Footer */}
            {status !== 'success' && (
              <div className="p-5 border-t border-slate-200 bg-slate-50 rounded-b-xl sticky bottom-0 shrink-0">
                <button 
                  onClick={handleSubmit}
                  disabled={status === 'submitting'}
                  className="w-full py-3 bg-primary hover:bg-orange-600 text-white font-bold rounded shadow transition-colors disabled:opacity-70 flex justify-center items-center"
                >
                  {status === 'submitting' ? 'Submitting...' : 'Submit Enrollment Request'}
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
