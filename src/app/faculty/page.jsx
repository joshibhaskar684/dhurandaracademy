"use client";
import { motion } from 'framer-motion';
import { useState } from 'react';

const facultyList = [
  {
    id: 1,
    name: "Dr Saurabh Saklani",
    designation: "Assistant Professor",
    institution: "Baddi University, Makhnumajra, Solan",
    experience: "",
    specialization: "",
  },
  {
    id: 2,
    name: "Dr Anchal",
    designation: "Research Scholar",
    institution: "Graphic Era Hill University",
    experience: "4 Years",
    specialization: "",
  },
  {
    id: 3,
    name: "Vikas Bhatt",
    designation: "Associate Professor",
    institution: "KIET Deemed to be University, Ghaziabad",
    experience: "13 Years",
    specialization: "Pharmaceutics",
    details: "National Young Scientist of the Year 2024"
  },
  {
    id: 4,
    name: "Dr. Bintu Sharma",
    designation: "PhD Research Scholar",
    institution: "IIT BHU Varanasi",
    experience: "4 Years",
    specialization: "Pharmaceutical Engineering & Technology",
  },
  {
    id: 5,
    name: "Dr. Naresh Kumar Rangra",
    designation: "Associate Professor",
    institution: "Chitkara University School of Pharmacy",
    experience: "10+ Years",
    specialization: "",
  },
  {
    id: 6,
    name: "Dr. Rohit Bhatia",
    designation: "Associate Professor and Head",
    institution: "Chitkara College of Pharmacy",
    experience: "13 Years",
    specialization: "Medicinal Chemistry, Analytical Chemistry, CADD",
  },
  {
    id: 7,
    name: "Counselling Expert",
    designation: "Assistant Professor",
    institution: "Surajmal University",
    experience: "3+ Years",
    specialization: "",
  },
  {
    id: 8,
    name: "Counselling Expert",
    designation: "Assistant Professor",
    institution: "Surajmal College of Pharmacy",
    experience: "5+ Years (Experience in CDRI Lucknow)",
    specialization: "Pharmaceutical Chemistry",
  },
  {
    id: 9,
    name: "Counselling Expert",
    designation: "Assistant Professor",
    institution: "Surajmal University",
    experience: "7+ Years",
    specialization: "",
  },
  {
    id: 10,
    name: "Counselling Expert",
    designation: "Assistant Professor",
    institution: "ICFAI School of Pharmaceutical Sciences",
    experience: "7+ Years",
    specialization: "",
  },
  {
    id: 11,
    name: "Counselling Expert",
    designation: "Assistant Professor",
    institution: "Assam Don Bosco University",
    experience: "1.5 Years in teaching",
    specialization: "Pharmaceutical Chemistry",
  },
  {
    id: 12,
    name: "Dr Nikita Khera",
    designation: "Assistant Professor",
    institution: "PharmD, Rajpura",
    experience: "3 Years",
    specialization: "Pharmacotherapeutics and Clinical Pharmacy",
  },
  {
    id: 13,
    name: "Counselling Expert",
    designation: "Freelancer / Reel Creator",
    institution: "",
    experience: "3 Years",
    specialization: "Advertising and Marketing",
  },
  {
    id: 14,
    name: "Counselling Expert",
    designation: "Assistant Professor",
    institution: "Paramedical in Surajmal University",
    experience: "5 Years",
    specialization: "",
  },
  {
    id: 15,
    name: "Counselling Expert",
    designation: "Medical Professional",
    institution: "",
    experience: "7 Years",
    specialization: "Medical Surgical Nursing",
  },
  {
    id: 16,
    name: "Counselling Expert",
    designation: "Assistant Professor",
    institution: "Surajmal University",
    experience: "7+ Years",
    specialization: "Graduation in ZBC, Master in psychology",
  },
  {
    id: 17,
    name: "Counselling Expert",
    designation: "Pharmacy Officer",
    institution: "CGHS under ministry of health and family welfare, GoI",
    experience: "2 Years",
    specialization: "Master’s in Pharmacy (Pharmacology)",
  },
  {
    id: 18,
    name: "Counselling Expert",
    designation: "Teaching Expert",
    institution: "Red Fort International Public School, Rishikesh",
    experience: "5 Years in Teaching",
    specialization: "M. A., B. Ed (15 years in Kumaun University)",
  },
  {
    id: 19,
    name: "Academy Teacher",
    designation: "Counsellor & Tally Instructor",
    institution: "Lal Bahadur Institute",
    experience: "2 Years in Counsellor Dept.",
    specialization: "B.Com, Basic Computer & Tally",
    details: "Class 10th & 12th (CBSE)",
    category: "academic"
  }
];

export default function FacultyPage() {
  const counsellingFaculty = facultyList.filter(f => f.category !== "academic");
  const academicFaculty = facultyList.filter(f => f.category === "academic");

  return (
    <div className="bg-slate-50 min-h-screen py-16 pt-28">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        <motion.div 
          className="text-center mb-16"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 mb-4 tracking-tight">
            Our <span className="text-primary">Faculty</span>
          </h1>
          <p className="text-lg text-slate-600 max-w-2xl mx-auto">
            Expert guidance from experienced professors, scholars, and industry professionals dedicated to directing your path to success.
          </p>
        </motion.div>

        {/* Academic Faculty Section */}
        <div className="mb-20">
          <motion.h2 
            className="text-3xl font-extrabold text-slate-900 mb-8 border-b-2 border-orange-200 inline-block pb-2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Academic Faculty
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {academicFaculty.map((faculty, index) => (
              <FacultyCard key={faculty.id} faculty={faculty} index={index} />
            ))}
          </div>
        </div>

        {/* Counselling Faculty Section */}
        <div>
          <motion.h2 
            className="text-3xl font-extrabold text-slate-900 mb-8 border-b-2 border-orange-200 inline-block pb-2"
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            Counselling Faculty
          </motion.h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {counsellingFaculty.map((faculty, index) => (
              <FacultyCard key={faculty.id} faculty={faculty} index={index} />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}

function FacultyCard({ faculty, index }) {
  // Try to load an image like /faculty/1.jpg, if it fails, fallback to generic avatar.
  const [imgSrc, setImgSrc] = useState(`/faculty/${faculty.id}.jpg`);
  
  return (
    <motion.div 
      className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden hover:shadow-lg hover:border-primary transition-all duration-300 flex flex-col h-full"
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-50px" }}
      transition={{ duration: 0.5, delay: (index % 3) * 0.1 }}
    >
      <div className="relative w-full h-64 bg-slate-100 flex items-center justify-center overflow-hidden border-b border-slate-100">
        <img 
          src={imgSrc} 
          alt={faculty.name}
          className="object-cover w-full h-full"
          onError={() => {
            // Replace with a generic placeholder URL or a solid color
            setImgSrc('https://ui-avatars.com/api/?name=' + encodeURIComponent(faculty.name) + '&background=f97316&color=fff&size=400');
          }}
        />
      </div>
      
      <div className="p-6 flex flex-col flex-grow">
        <h3 className="text-xl font-bold text-slate-900">{faculty.name}</h3>
        <p className="text-primary font-semibold text-sm mb-3 uppercase tracking-wider">{faculty.designation}</p>
        
        <div className="space-y-2 mt-auto text-sm text-slate-600">
          {faculty.institution && (
            <div className="flex items-start gap-2">
              <span className="text-slate-400 mt-0.5">🎓</span>
              <span>{faculty.institution}</span>
            </div>
          )}
          {faculty.specialization && (
            <div className="flex items-start gap-2">
              <span className="text-slate-400 mt-0.5">🔬</span>
              <span>{faculty.specialization}</span>
            </div>
          )}
          {faculty.experience && (
            <div className="flex items-start gap-2">
              <span className="text-slate-400 mt-0.5">⏳</span>
              <span>{faculty.experience} Experience</span>
            </div>
          )}
          {faculty.details && (
            <div className="mt-4 pt-4 border-t border-slate-100">
              <p className="font-medium text-slate-800 text-xs italic">🏆 {faculty.details}</p>
            </div>
          )}
        </div>
      </div>
    </motion.div>
  );
}
