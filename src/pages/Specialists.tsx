import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Calendar, Award, GraduationCap, ChevronRight, Star, Bone, Heart, Activity, Stethoscope, Baby, Scissors, FlaskConical, Ear, Brain, Eye, Dna, Spline, Utensils, Dumbbell, Smile, Radio, FlaskRound, User } from 'lucide-react';
import { Link } from 'react-router-dom';
import drPriyanka from '../assets/images/doctors/dr priyanka.jpg';
import drGaurav from '../assets/images/doctors/Gaurav Bhargava.png';

const deptIcons: Record<string, React.ElementType> = {
  'Anaesthesiology': FlaskConical,
  'Cardiology (Non - interventional)': Heart,
  'Critical Care': Activity,
  'Dermatology and Venereology': Smile,
  'Emergency Medicine': Radio,
  'General Medicine': Stethoscope,
  'General Surgery (Laparoscopic Surgery)': Scissors,
  'Nephrology': FlaskConical,
  'Neurology': Brain,
  'Obstetrics & Gynaecology': Heart,
  'Ophthalmology': Eye,
  'Orthopedic Surgery': Bone,
  'Otorhinolaryngology': Ear,
  'Paediatrics': Baby,
  'Plastic and Reconstructive Surgery': Spline,
  'Respiratory Medicine': Activity,
  'Urology': FlaskConical,
  '2D Echo': Activity,
  'ECG': Activity,
  'Pulmonary Function Test': Activity,
  'Spirometry': Activity,
  'Ultrasound': Radio,
  'X-Ray': Radio,
  'Dispensary': FlaskRound,
  'Blood Transfusion Service': Heart,
  'Dietetics': Utensils,
  'Physiotherapy': Dumbbell,
  'Rehabilitation': Dumbbell
};

interface Doctor {
  name: string;
  specialty: string;
  qualifications: string;
  achievements: string;
  department: string;
  image?: string;
}

const featuredDoctors: Doctor[] = [
  {
    name: "Dr. Priyanka Bhargava",
    specialty: "Obstetrics & Gynaecology",
    qualifications: "MBBS, MS (Obs & Gyn)",
    achievements: "She is one of the best gynaecologist in Kanpur. Known for her amazing specialization at this profession, she has been contributing a lot towards the health of all the female across the city and beyond.",
    department: "Obstetrics & Gynaecology",
    image: drPriyanka
  },
  {
    name: "Dr. Gaurav Bhargava",
    specialty: "Orthopedic Surgery & Rehabilitation",
    qualifications: "MBBS, MS (Ortho)",
    achievements: "He is the best known Orthopaedist in Kanpur. A well known knee replacement surgeon, he leaves no stone unturned in taking care of his patients.",
    department: "Orthopedic Surgery",
    image: drGaurav
  },
  {
    name: "Dr. R.R. Bhargava",
    specialty: "Emergency Medicine & Respiratory Medicine",
    qualifications: "MBBS, MD",
    achievements: "He is the best known MD Chest in Kanpur. He has been providing comprehensive medical services in our city since many years now.",
    department: "Respiratory Medicine"
  }
];

const otherDoctors: Doctor[] = [
  { name: "Dr. Sarab Jeet Kaur", specialty: "Anaesthesiology", qualifications: "MBBS, MD (Anaesthesia)", achievements: "Experienced consultant in anaesthesiology and critical care.", department: "Anaesthesiology" },
  { name: "Dr. Swati Gupta", specialty: "Cardiology (Non - interventional)", qualifications: "MBBS, MD (Cardiology)", achievements: "Expert in non-interventional cardiology and cardiac patient care.", department: "Cardiology (Non - interventional)" },
  { name: "Dr. N K Gupta", specialty: "Critical Care", qualifications: "MBBS, MD (Critical Care)", achievements: "Dedicated specialist in critical care and emergency management.", department: "Critical Care" },
  { name: "Dr. Ruchika Tripathi", specialty: "Dermatology and Venereology", qualifications: "MBBS, MD (Dermatology)", achievements: "Specializing in skin care, aesthetic dermatology, and venereology.", department: "Dermatology and Venereology" },
  { name: "Dr. R R Bhargava", specialty: "Emergency Medicine & Respiratory Medicine", qualifications: "MBBS, MD", achievements: "Leading chest physician and emergency medicine expert with years of experience.", department: "Emergency Medicine" },
  { name: "Dr. A K Verma", specialty: "General Medicine", qualifications: "MBBS, MD", achievements: "Senior general physician providing comprehensive internal medicine care.", department: "General Medicine" },
  { name: "Dr. Vaibhav Gupta", specialty: "General Surgery (Laparoscopic Surgery)", qualifications: "MBBS, MS (Surgery)", achievements: "Expert general and advanced laparoscopic surgeon.", department: "General Surgery (Laparoscopic Surgery)" },
  { name: "Dr. Anand", specialty: "Nephrology", qualifications: "MBBS, MD", achievements: "Nephrology specialist providing expert renal care.", department: "Nephrology" },
  { name: "Dr. Sameer Govil", specialty: "Nephrology", qualifications: "MBBS, MD", achievements: "Renowned nephrologist specializing in kidney disorders and dialysis.", department: "Nephrology" },
  { name: "Dr. Ashish Sharma", specialty: "Neurology", qualifications: "MBBS, MCh (Neuro - Surgeon)", achievements: "Expert neurosurgeon handling complex brain and spine surgeries.", department: "Neurology" },
  { name: "Dr. Sumit Kumar", specialty: "Neurology", qualifications: "MBBS, DM (Neurology)", achievements: "Specialist neurologist focused on neurological disorders and diagnostics.", department: "Neurology" },
  { name: "Dr. Praduman Agarwal", specialty: "Ophthalmology", qualifications: "MBBS, MS (Ophthalmology)", achievements: "Expert eye surgeon and ophthalmologist.", department: "Ophthalmology" },
  { name: "Dr. Raj Gupta", specialty: "Otorhinolaryngology (ENT)", qualifications: "MBBS, MS (ENT)", achievements: "Specialist ENT surgeon.", department: "Otorhinolaryngology" },
  { name: "Dr. Samarth Vohra", specialty: "Paediatrics", qualifications: "MBBS, DCH", achievements: "Dedicated pediatrician providing compassionate child healthcare.", department: "Paediatrics" },
  { name: "Dr. Pradeep Tandon", specialty: "Plastic and Reconstructive Surgery", qualifications: "MBBS, MCh (Plastic Surgery)", achievements: "Expert plastic and reconstructive surgeon.", department: "Plastic and Reconstructive Surgery" },
  { name: "Dr. Manish Kumar", specialty: "Urology", qualifications: "MBBS, MS, MCh (Urology)", achievements: "Specialist urological surgeon.", department: "Urology" },
  { name: "Dr. Khursheed Alam", specialty: "Physiotherapy", qualifications: "BPT, MPT", achievements: "Expert physiotherapist specializing in rehabilitation and pain management.", department: "Physiotherapy" }
];

const Specialists = () => {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen bg-medical-bg"
    >
      <Helmet>
        <title>Our Specialists - Bhargava Medical & Trauma Center</title>
        <meta name="description" content="View all our medical specialists at Bhargava Medical & Trauma Center. Expert doctors across all departments." />
      </Helmet>

      <div className="fixed inset-0 pointer-events-none z-0">
        <div className="absolute top-0 -right-1/4 w-1/2 h-1/2 bg-medical-royal/5 blur-[120px] rounded-full" />
        <div className="absolute bottom-0 -left-1/4 w-1/2 h-1/2 bg-medical-navy/5 blur-[120px] rounded-full" />
      </div>

      <div className="relative z-10">
        {/* Header */}
        <section className="py-24 relative overflow-hidden bg-gradient-to-br from-[#071B34] via-cyan-800 to-cyan-900">
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(212,169,95,0.08),transparent_40%)]" />
          <div className="section-container relative z-10 text-center">
            <span className="text-white uppercase tracking-[0.3em] font-bold text-sm mb-4 block">Our Team</span>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight tracking-tight"
            >
              View All <span className="text-white">Specialists</span>
            </motion.h1>
            <p className="text-white/80 text-xl font-medium max-w-3xl mx-auto leading-relaxed">
              Meet our complete team of expert doctors dedicated to providing world-class healthcare.
            </p>
          </div>
        </section>

        {/* Featured Doctors */}
        <section className="py-24 bg-medical-warmWhite">
          <div className="section-container">
            <div className="text-center mb-16">
              <span className="text-medical-royal uppercase tracking-[0.3em] font-bold text-sm mb-4 block">Leading Consultants</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-medical-navy mb-6">Our Senior Specialists</h2>
              <p className="text-medical-muted text-lg max-w-2xl mx-auto">
                Our most experienced doctors leading their respective departments
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
              {featuredDoctors.map((doc, idx) => {
                const DeptIcon = deptIcons[doc.department] || Award;
                return (
                <div
                  key={doc.name}
                  className="bg-white rounded-3xl border-2 border-medical-royal/20 p-8 flex flex-col h-full group hover:shadow-xl hover:border-medical-royal/40 transition-all duration-500 relative overflow-hidden shadow-sm"
                >
                  <div className="absolute top-0 right-0 w-24 h-24 bg-medical-royal/5 rounded-bl-[3rem]" />
                  <div className="absolute top-3 right-3">
                    <Star size={18} className="text-medical-royal fill-medical-royal" />
                  </div>

                  <div className="mb-8">
                    <Link to={`/doctors#${doc.department.toLowerCase().replace(/\s+/g, '-')}`} className="block w-fit">
                      <div className="w-32 h-32 rounded-full bg-medical-royal/10 flex items-center justify-center text-medical-royal mb-6 overflow-hidden border-2 border-medical-royal/20 hover:border-medical-royal transition-all duration-500 cursor-pointer">
                        {doc.image ? (
                          <img src={doc.image} alt={doc.name} className="w-full h-full object-cover" style={doc.name === "Dr. Priyanka Bhargava" ? { objectPosition: 'center 20%' } : undefined} />
                        ) : (
                          <User size={48} />
                        )}
                      </div>
                    </Link>
                    <h3 className="text-2xl font-serif font-bold text-medical-navy mb-2">
                      {doc.name}
                    </h3>
                    <p className="text-medical-royal font-bold text-xs uppercase tracking-[0.25em]">
                      {doc.specialty}
                    </p>
                    <div className="mt-2">
                      <Link to={`/doctors#${doc.department.toLowerCase().replace(/\s+/g, '-')}`} className="inline-block px-3 py-1 rounded-full bg-medical-royal/5 text-[10px] font-bold text-medical-royal uppercase tracking-wider border border-medical-royal/10 hover:bg-medical-royal hover:text-white transition-all duration-300">
                        {doc.department}
                      </Link>
                    </div>
                  </div>

                  <div className="space-y-5 mb-8 flex-grow">
                    <div className="flex items-center gap-3 text-[14px] text-medical-muted">
                      <GraduationCap size={20} className="text-medical-royal shrink-0" />
                      <span className="font-bold text-medical-navy">{doc.qualifications}</span>
                    </div>
                    <div className="p-5 rounded-2xl bg-medical-bg border border-medical-border/60">
                      <p className="text-medical-muted text-[14px] italic leading-relaxed font-medium">
                        "{doc.achievements}"
                      </p>
                    </div>
                  </div>

                  <Link to="/appointment" className="inline-flex items-center gap-2 text-medical-royal font-bold text-xs uppercase tracking-[0.25em] border-2 border-medical-royal/30 rounded-xl px-6 py-3 hover:bg-medical-royal hover:text-white hover:border-medical-royal transition-all duration-300 group/btn w-fit">
                    Consult Specialist <ChevronRight size={18} className="group-hover/btn:translate-x-1.5 transition-transform" />
                  </Link>
                </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* All Other Doctors */}
        <section className="py-24 bg-medical-bg">
          <div className="section-container">
            <div className="text-center mb-16">
              <span className="text-medical-royal uppercase tracking-[0.3em] font-bold text-sm mb-4 block">Full Team</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-medical-navy mb-6">All Specialists</h2>
              <p className="text-medical-muted text-lg max-w-2xl mx-auto">
                Our complete team of medical professionals across all departments
              </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {otherDoctors.map((doc) => {
                const DeptIcon = deptIcons[doc.department] || Award;
                return (
                <div
                  key={doc.name}
                  className="bg-white rounded-2xl border-2 border-medical-border p-6 flex flex-col h-full group hover:shadow-lg hover:border-medical-royal/30 transition-all duration-500 shadow-sm"
                >
                  <div className="mb-6">
                    <Link to={`/doctors#${doc.department.toLowerCase().replace(/\s+/g, '-')}`} className="block w-fit">
                      <div className="w-12 h-12 rounded-xl bg-medical-bg flex items-center justify-center text-medical-royal mb-4 hover:bg-medical-royal hover:text-white transition-all duration-500 border border-medical-border cursor-pointer">
                        <DeptIcon size={24} />
                      </div>
                    </Link>
                    <h3 className="text-lg font-serif font-bold text-medical-navy mb-1">
                      {doc.name}
                    </h3>
                    <p className="text-medical-royal font-bold text-[10px] uppercase tracking-[0.2em] mb-2">
                      {doc.specialty}
                    </p>
                    <Link to={`/doctors#${doc.department.toLowerCase().replace(/\s+/g, '-')}`} className="inline-block px-2.5 py-0.5 rounded-full bg-medical-royal/5 text-[9px] font-bold text-medical-royal uppercase tracking-wider border border-medical-royal/10 hover:bg-medical-royal hover:text-white transition-all duration-300">
                      {doc.department}
                    </Link>
                  </div>

                  <div className="space-y-4 mb-6 flex-grow">
                    <div className="flex items-center gap-2.5 text-[13px] text-medical-muted">
                      <GraduationCap size={16} className="text-medical-royal shrink-0" />
                      <span className="font-bold text-medical-navy">{doc.qualifications}</span>
                    </div>
                    <div className="p-4 rounded-xl bg-medical-bg border border-medical-border/60">
                      <p className="text-medical-muted text-[12px] italic leading-relaxed font-medium line-clamp-3">
                        "{doc.achievements}"
                      </p>
                    </div>
                  </div>

                  <Link to="/appointment" className="inline-flex items-center gap-2 text-medical-royal font-bold text-[11px] uppercase tracking-[0.2em] border-2 border-medical-royal/30 rounded-xl px-5 py-2.5 hover:bg-medical-royal hover:text-white hover:border-medical-royal transition-all duration-300 group/btn w-fit">
                    Book Appointment <ChevronRight size={16} className="group-hover/btn:translate-x-1 transition-transform" />
                  </Link>
                </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Appointment CTA */}
        <section className="py-24 bg-medical-warmWhite">
          <div className="section-container">
            <div className="bg-medical-navy rounded-[4rem] p-16 md:p-32 text-center relative overflow-hidden shadow-sm border border-medical-border">
              <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,rgba(212,169,95,0.1),transparent_60%)]" />
              
              <div className="relative z-10 max-w-4xl mx-auto">
                <h2 className="text-5xl md:text-8xl font-serif font-bold text-white mb-10 leading-tight tracking-tight">Expertise You Can <br /><span className="text-white">Trust</span></h2>
                <p className="text-white/80 text-xl font-medium mb-16 max-w-2xl mx-auto leading-relaxed">
                  Our specialists bring decades of experience and a passion for healing to every patient they serve.
                </p>
                <div className="flex flex-wrap justify-center gap-10">
                  <Link to="/appointment" className="btn-primary !px-16 !py-6 text-xl shadow-sm">
                    <Calendar size={22} />
                    Book Appointment
                  </Link>
                  <Link to="/contact" className="btn-secondary !bg-medical-bg !border-medical-border !text-medical-navy hover:!bg-white hover:!text-medical-navy !px-16 !py-6 text-xl">
                    Contact Hospital
                  </Link>
                </div>
              </div>
            </div>
          </div>
        </section>
      </div>
    </motion.div>
  );
};

export default Specialists;
