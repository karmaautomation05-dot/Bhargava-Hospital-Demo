import { motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Calendar, Award, GraduationCap, ChevronRight, Bone, Heart, Activity, Stethoscope, Baby, Scissors, FlaskConical, Ear, Brain, Eye, Dna, Spline, Utensils, Dumbbell, Smile, Radio, FlaskRound, CircleCheck } from 'lucide-react';
import { Link, useLocation } from 'react-router-dom';
import { useState, useEffect, useLayoutEffect, useRef } from 'react';

interface Doctor {
  name: string;
  specialty: string;
  qualifications: string;
  achievements: string;
  department: string;
}

interface DeptInfo {
  name: string;
  icon: React.ElementType;
}

const departments: DeptInfo[] = [
  { name: 'Anaesthesiology', icon: FlaskConical },
  { name: 'Cardiology (Non - interventional)', icon: Heart },
  { name: 'Critical Care', icon: Activity },
  { name: 'Dermatology and Venereology', icon: Smile },
  { name: 'Emergency Medicine', icon: Radio },
  { name: 'General Medicine', icon: Stethoscope },
  { name: 'General Surgery (Laparoscopic Surgery)', icon: Scissors },
  { name: 'Nephrology', icon: FlaskConical },
  { name: 'Neurology', icon: Brain },
  { name: 'Obstetrics & Gynaecology', icon: Heart },
  { name: 'Ophthalmology', icon: Eye },
  { name: 'Orthopedic Surgery', icon: Bone },
  { name: 'Otorhinolaryngology', icon: Ear },
  { name: 'Paediatrics', icon: Baby },
  { name: 'Plastic and Reconstructive Surgery', icon: Spline },
  { name: 'Respiratory Medicine', icon: Activity },
  { name: 'Urology', icon: FlaskConical },
  { name: '2D Echo', icon: Activity },
  { name: 'ECG', icon: Activity },
  { name: 'Pulmonary Function Test', icon: Activity },
  { name: 'Spirometry', icon: Activity },
  { name: 'Ultrasound', icon: Radio },
  { name: 'X-Ray', icon: Radio },
  { name: 'Dispensary', icon: FlaskRound },
  { name: 'Blood Transfusion Service', icon: Heart },
  { name: 'Dietetics', icon: Utensils },
  { name: 'Physiotherapy', icon: Dumbbell },
  { name: 'Rehabilitation', icon: Dumbbell }
];

const doctors: Doctor[] = [
  { name: "Dr. Sarab Jeet Kaur", specialty: "Anaesthesiology", qualifications: "MBBS, MD (Anaesthesia)", achievements: "Experienced consultant in anaesthesiology and critical care.", department: "Anaesthesiology" },
  { name: "Dr. Swati Gupta", specialty: "Cardiology (Non - interventional)", qualifications: "MBBS, MD (Cardiology)", achievements: "Expert in non-interventional cardiology and cardiac patient care.", department: "Cardiology (Non - interventional)" },
  { name: "Dr. N K Gupta", specialty: "Critical Care", qualifications: "MBBS, MD (Critical Care)", achievements: "Dedicated specialist in critical care and emergency management.", department: "Critical Care" },
  { name: "Dr. Ruchika Tripathi", specialty: "Dermatology and Venereology", qualifications: "MBBS, MD (Dermatology)", achievements: "Specializing in skin care, aesthetic dermatology, and venereology.", department: "Dermatology and Venereology" },
  { name: "Dr. R R Bhargava", specialty: "Emergency Medicine & Respiratory Medicine", qualifications: "MBBS, MD", achievements: "Leading chest physician and emergency medicine expert with years of experience.", department: "Emergency Medicine" },
  { name: "Dr. R R Bhargava", specialty: "Respiratory Medicine & Emergency Medicine", qualifications: "MBBS, MD", achievements: "Providing comprehensive respiratory and pulmonary care.", department: "Respiratory Medicine" },
  { name: "Dr. A K Verma", specialty: "General Medicine", qualifications: "MBBS, MD", achievements: "Senior general physician providing comprehensive internal medicine care.", department: "General Medicine" },
  { name: "Dr. Vaibhav Gupta", specialty: "General Surgery (Laparoscopic Surgery)", qualifications: "MBBS, MS (Surgery)", achievements: "Expert general and advanced laparoscopic surgeon.", department: "General Surgery (Laparoscopic Surgery)" },
  { name: "Dr. Anand", specialty: "Nephrology", qualifications: "MBBS, MD", achievements: "Nephrology specialist providing expert renal care.", department: "Nephrology" },
  { name: "Dr. Sameer Govil", specialty: "Nephrology", qualifications: "MBBS, MD", achievements: "Renowned nephrologist specializing in kidney disorders and dialysis.", department: "Nephrology" },
  { name: "Dr. Ashish Sharma", specialty: "Neurology", qualifications: "MBBS, MCh (Neuro - Surgeon)", achievements: "Expert neurosurgeon handling complex brain and spine surgeries.", department: "Neurology" },
  { name: "Dr. Sumit Kumar", specialty: "Neurology", qualifications: "MBBS, DM (Neurology)", achievements: "Specialist neurologist focused on neurological disorders and diagnostics.", department: "Neurology" },
  { name: "Dr. Priyanka Bhargava", specialty: "Obstetrics & Gynaecology", qualifications: "MBBS, MS (Obs & Gyn)", achievements: "Leading gynaecologist and obstetrician with extensive experience in women's health.", department: "Obstetrics & Gynaecology" },
  { name: "Dr. Praduman Agarwal", specialty: "Ophthalmology", qualifications: "MBBS, MS (Ophthalmology)", achievements: "Expert eye surgeon and ophthalmologist.", department: "Ophthalmology" },
  { name: "Dr. Gaurav Bhargava", specialty: "Orthopedic Surgery & Rehabilitation", qualifications: "MBBS, MS (Ortho)", achievements: "Renowned orthopaedic and joint replacement surgeon.", department: "Orthopedic Surgery" },
  { name: "Dr. Gaurav Bhargava", specialty: "Rehabilitation & Orthopedics", qualifications: "MBBS, MS (Ortho)", achievements: "Specialist in orthopedic rehabilitation and joint recovery.", department: "Rehabilitation" },
  { name: "Dr. Raj Gupta", specialty: "Otorhinolaryngology (ENT)", qualifications: "MBBS, MS (ENT)", achievements: "Specialist ENT surgeon.", department: "Otorhinolaryngology" },
  { name: "Dr. Samarth Vohra", specialty: "Paediatrics", qualifications: "MBBS, DCH", achievements: "Dedicated pediatrician providing compassionate child healthcare.", department: "Paediatrics" },
  { name: "Dr. Pradeep Tandon", specialty: "Plastic and Reconstructive Surgery", qualifications: "MBBS, MCh (Plastic Surgery)", achievements: "Expert plastic and reconstructive surgeon.", department: "Plastic and Reconstructive Surgery" },
  { name: "Dr. Manish Kumar", specialty: "Urology", qualifications: "MBBS, MS, MCh (Urology)", achievements: "Specialist urological surgeon.", department: "Urology" },
  { name: "Dr. Khursheed Alam", specialty: "Physiotherapy", qualifications: "BPT, MPT", achievements: "Expert physiotherapist specializing in rehabilitation and pain management.", department: "Physiotherapy" }
];

const departmentServices: Record<string, string[]> = {
  "Anaesthesiology": [
    "General Anaesthesia", "Regional Anaesthesia", "Spinal Anaesthesia", "Epidural Anaesthesia", 
    "Local Anaesthesia", "Monitored Anaesthesia Care", "Pre-Anaesthesia Evaluation", 
    "Anaesthesia for General Surgery", "Anaesthesia for Orthopedic Surgery", 
    "Anaesthesia for Obstetric & Gynaecological Procedures", "Anaesthesia for Laparoscopic Surgery", 
    "Anaesthesia for Emergency Surgery", "Post-Anaesthesia Care", "Pain Management", "Perioperative Patient Monitoring"
  ],
  "Cardiology (Non - interventional)": [
    "Cardiology Consultation", "Preventive Cardiology", "Hypertension Management", "Heart Failure Management", 
    "Coronary Artery Disease Management", "Chest Pain Evaluation", "Heart Attack Management", "Arrhythmia Management", 
    "ECG", "Echocardiography", "Stress Test / TMT", "Holter Monitoring", "Ambulatory Blood Pressure Monitoring", 
    "Cardiac Risk Assessment", "Lipid & Cholesterol Management", "Pacemaker Evaluation & Follow-up", "Post-Cardiac Event Care"
  ],
  "Critical Care": [
    "Intensive Care Unit (ICU)", "Medical Intensive Care", "Surgical Intensive Care", "Critical Care Monitoring", 
    "Ventilator Support", "Non-Invasive Ventilation", "Invasive Ventilation", "Hemodynamic Monitoring", 
    "Sepsis Management", "Multiorgan Failure Management", "Acute Respiratory Failure Management", 
    "Emergency Stabilization", "Postoperative Critical Care", "Critical Care for Trauma Patients", 
    "Central Line Management", "Critical Care Consultation"
  ],
  "Dermatology and Venereology": [
    "Dermatology Consultation", "Acne Treatment", "Acne Scar Treatment", "Skin Allergy Treatment", 
    "Eczema Treatment", "Psoriasis Treatment", "Fungal Skin Infection Treatment", "Bacterial Skin Infection Treatment", 
    "Viral Skin Infection Treatment", "Hair Loss Treatment", "Dandruff / Scalp Disorders", "Pigmentation Treatment", 
    "Melasma Treatment", "Warts & Skin Tag Treatment", "Mole Evaluation", "Nail Disorders", "Skin Infection Management", 
    "Cosmetic Dermatology", "Skin Cancer Screening",
    "Sexually Transmitted Infection (STI) Evaluation", "Sexually Transmitted Disease (STD) Treatment", 
    "HIV Testing & Counselling", "Genital Infection Treatment", "Genital Ulcer Evaluation", "Genital Warts Treatment", 
    "Syphilis Diagnosis & Treatment", "Gonorrhoea Diagnosis & Treatment", "Chlamydia Management", 
    "Herpes Infection Management", "Sexual Health Consultation", "Partner Screening & Counselling", 
    "STI Screening", "Confidential Sexual Health Services"
  ],
  "Emergency Medicine": [
    "24×7 Emergency Care", "Trauma & Accident Care", "Road Traffic Accident Management", "Acute Chest Pain Management", 
    "Heart Attack Emergency Care", "Stroke Emergency Care", "Breathing Difficulty Management", "Acute Abdominal Pain Management", 
    "Poisoning Management", "Burns & Scalds Emergency Care", "Fracture & Injury Management", "Emergency Wound Care", 
    "Bleeding Control", "Emergency Resuscitation", "CPR", "Stabilization of Critically Ill Patients", 
    "Emergency Diagnostic Services", "Minor Emergency Procedures", "Ambulance / Emergency Transfer Coordination"
  ],
  "General Medicine": [
    "General Physician Consultation", "Fever Management", "Diabetes Management", "Hypertension Management", 
    "Thyroid Disorder Management", "Cholesterol Management", "Respiratory Infection Treatment", 
    "Gastrointestinal Disorder Management", "Viral & Bacterial Infection Treatment", "Dengue & Malaria Management", 
    "Anemia Management", "Lifestyle Disease Management", "Preventive Health Check-ups", "Geriatric Medicine", 
    "Chronic Disease Management", "Medical Evaluation Before Surgery", "Inpatient Medical Care"
  ],
  "General Surgery (Laparoscopic Surgery)": [
    "General Surgery Consultation", "Laparoscopic Surgery", "Appendix Surgery", "Gallbladder Surgery", 
    "Hernia Surgery", "Piles / Hemorrhoid Surgery", "Fissure Surgery", "Fistula Surgery", "Abscess Treatment", 
    "Breast Surgery", "Thyroid Surgery", "Minor Surgical Procedures", "Wound Management", 
    "Surgical Treatment of Abdominal Conditions", "Emergency General Surgery", "Open Abdominal Surgery", 
    "Laparoscopic Hernia Repair", "Laparoscopic Cholecystectomy"
  ],
  "Nephrology": [
    "Nephrology Consultation", "Chronic Kidney Disease Management", "Acute Kidney Injury Management", 
    "Kidney Stone Medical Management", "Hypertension & Kidney Disease Management", "Diabetic Kidney Disease Management", 
    "Electrolyte Disorder Management", "Kidney Function Evaluation", "Proteinuria Evaluation", "Hematuria Evaluation", 
    "Dialysis Services", "Hemodialysis", "Peritoneal Dialysis", "Dialysis Access Management", "Pre-Dialysis Care", 
    "Post-Kidney Transplant Follow-up", "Renal Diet & Lifestyle Counselling"
  ],
  "Neurology": [
    "Neurology Consultation", "Stroke Management", "Epilepsy / Seizure Management", "Headache & Migraine Treatment", 
    "Vertigo & Dizziness Evaluation", "Parkinson's Disease Management", "Dementia Evaluation & Management", 
    "Neuropathy Management", "Nerve & Muscle Disorders", "Multiple Sclerosis Management", "Movement Disorder Management", 
    "Sleep-Related Neurological Disorders", "Memory Disorder Evaluation", "Neurodiagnostic Evaluation", 
    "EEG", "EMG / Nerve Conduction Studies", "Post-Stroke Rehabilitation Coordination"
  ],
  "Obstetrics & Gynaecology": [
    "Obstetric Consultation", "Antenatal Care", "High-Risk Pregnancy Care", "Normal Delivery", "Caesarean Section", 
    "Labour & Delivery Care", "Pregnancy Ultrasound / Fetal Monitoring", "Postnatal Care", "Infertility Evaluation", 
    "Menstrual Disorder Management", "PCOS Management", "Menopause Management", "Fibroid Management", 
    "Ovarian Cyst Management", "Endometriosis Management", "Cervical Cancer Screening", "Pap Smear", 
    "Breast & Gynaecological Health Check-up", "Contraception Counselling", "Family Planning", 
    "Gynaecological Surgery", "Laparoscopic Gynaecological Surgery"
  ],
  "Ophthalmology": [
    "Eye Consultation", "Comprehensive Eye Examination", "Cataract Evaluation & Surgery", "Glaucoma Screening & Management", 
    "Diabetic Eye Screening", "Retinal Disease Management", "Eye Infection Treatment", "Dry Eye Treatment", 
    "Refractive Error Evaluation", "Spectacle Prescription", "Contact Lens Evaluation", "Corneal Disease Management", 
    "Eye Injury Treatment", "Pediatric Eye Care", "Squint Evaluation & Management", "Ocular Trauma Care", 
    "Laser Eye Procedures", "Postoperative Eye Care"
  ],
  "Paediatrics": [
    "Pediatric Consultation", "Newborn Care", "Neonatal Care", "Child Growth & Development Monitoring", 
    "Childhood Vaccination", "Fever Management", "Pediatric Infection Treatment", "Respiratory Infection Treatment", 
    "Childhood Asthma Management", "Pediatric Gastrointestinal Disorders", "Nutritional Assessment", 
    "Malnutrition Management", "Pediatric Allergy Management", "Childhood Anemia Management", 
    "Pediatric Emergency Care", "Developmental Assessment", "Adolescent Health Care", "Newborn Screening", 
    "Well-Child Check-ups"
  ],
  "Orthopedic Surgery": [
    "Orthopedic Consultation", "Joint Replacement", "Total Knee Replacement", "Total Hip Replacement", 
    "Shoulder Replacement", "Arthroscopy", "Knee Arthroscopy", "Shoulder Arthroscopy", "Sports Injury Treatment", 
    "Fracture Treatment", "Trauma & Accident Orthopedics", "Ligament Injury Treatment", "ACL Reconstruction", 
    "Meniscus Injury Treatment", "Arthritis Management", "Back & Neck Pain Management", "Spine Care", 
    "Bone & Joint Infection Management", "Pediatric Orthopedics", "Deformity Correction", "Orthopedic Trauma Surgery", 
    "Joint Preservation", "Orthoplasty / Reconstructive Orthopedic Procedures", "Postoperative Orthopedic Care"
  ],
  "Otorhinolaryngology": [
    "ENT Consultation", "Ear Infection Treatment", "Hearing Loss Evaluation", "Hearing Tests / Audiometry", 
    "Tinnitus Management", "Sinusitis Treatment", "Nasal Allergy Treatment", "Deviated Nasal Septum Treatment", 
    "Tonsillitis Treatment", "Tonsillectomy", "Adenoidectomy", "Snoring & Sleep Apnea Evaluation", 
    "Voice & Throat Disorders", "Swallowing Disorders", "Vertigo Evaluation", "Ear Surgery", 
    "Nose & Sinus Surgery", "Throat Surgery", "Foreign Body Removal", "Head & Neck Disorder Evaluation"
  ],
  "Plastic and Reconstructive Surgery": [
    "Plastic Surgery Consultation", "Reconstructive Surgery", "Burn Reconstruction", "Scar Revision", 
    "Wound Reconstruction", "Trauma Reconstruction", "Hand Reconstruction", "Facial Reconstruction", 
    "Skin Grafting", "Flap Surgery", "Post-Burn Contracture Release", "Cleft Lip & Palate Surgery", 
    "Soft Tissue Reconstruction", "Congenital Deformity Correction", "Maxillofacial Reconstruction", 
    "Post-Cancer Reconstruction"
  ],
  "Respiratory Medicine": [
    "Pulmonology Consultation", "Asthma Management", "COPD Management", "Pneumonia Treatment", 
    "Tuberculosis Evaluation & Management", "Chronic Cough Evaluation", "Breathlessness Evaluation", 
    "Sleep Apnea Evaluation", "Pulmonary Infection Treatment", "Interstitial Lung Disease Management", 
    "Pleural Disease Management", "Smoking-Related Lung Disease Management", "Pulmonary Function Test / Spirometry", 
    "Oxygen Therapy", "Non-Invasive Ventilation", "Respiratory Failure Management", "Sleep Disorder Evaluation"
  ],
  "Urology": [
    "Urology Consultation", "Kidney Stone Treatment", "Ureteric Stone Treatment", "Urinary Tract Infection Management", 
    "Prostate Disorder Management", "Enlarged Prostate / BPH Treatment", "Urinary Incontinence Management", 
    "Blood in Urine Evaluation", "Male Sexual Health", "Erectile Dysfunction Management", "Male Infertility Evaluation", 
    "Kidney & Bladder Disorders", "Urological Cancer Evaluation", "Urological Surgery", "Endoscopic Urological Procedures", 
    "Cystoscopy", "Ureteroscopy", "TURP", "Catheterization & Urinary Care"
  ],
  "2D Echo": ["2D Echocardiography", "Cardiac Imaging", "Heart Chamber & Valve Evaluation"],
  "ECG": ["Electrocardiogram (ECG)", "Heart Rhythm Analysis", "Immediate Cardiac Screening"],
  "Pulmonary Function Test": ["PFT / Spirometry", "Lung Capacity Assessment", "Airflow Obstruction Evaluation"],
  "Spirometry": ["Spirometry Test", "Lung Function Measurement", "Respiratory Screening"],
  "Ultrasound": ["Diagnostic Ultrasound", "Abdominal Ultrasound", "Pelvic & Obstetric Ultrasound", "Vascular Ultrasound"],
  "X-Ray": ["Digital X-Ray", "Chest Radiography", "Orthopedic X-Ray Imaging", "Emergency Radiography"],
  "Dispensary": ["In-House Pharmacy", "Prescription Dispensing", "Surgical & Medical Supplies", "24/7 Medication Access"],
  "Blood Transfusion Service": ["Blood Transfusion", "Safe Blood Storage & Typing", "Cross-matching Services", "Emergency Blood Rhesus Support"],
  "Dietetics": [
    "Dietetics Consultation", "Medical Nutrition Therapy", "Weight Management Diet", "Diabetic Diet Planning", 
    "Renal Diet Counselling", "Post-Surgery Nutrition", "Pediatric Nutrition Counselling", "Cardiac Diet Planning"
  ],
  "Physiotherapy": [
    "Physiotherapy Consultation", "Orthopedic Physiotherapy", "Post-Surgical Physiotherapy", "Sports Injury Rehabilitation", 
    "Joint Replacement Rehabilitation", "Fracture Rehabilitation", "Back Pain Physiotherapy", "Neck Pain Physiotherapy", 
    "Arthritis Physiotherapy", "Stroke Physiotherapy", "Neurological Physiotherapy", "Balance & Mobility Training", 
    "Strength & Conditioning", "Therapeutic Exercises", "Pain Management"
  ],
  "Rehabilitation": [
    "Post-Surgical Rehabilitation", "Orthopedic Rehabilitation", "Joint Replacement Rehabilitation", "Fracture Rehabilitation", 
    "Sports Injury Rehabilitation", "Stroke Rehabilitation", "Neurological Rehabilitation", "Cardiac Rehabilitation", 
    "Pulmonary Rehabilitation", "Trauma Rehabilitation", "Mobility & Functional Training", "Gait Training", 
    "Activities of Daily Living Training", "Strength & Conditioning", "Balance Training"
  ]
};

const Doctors = () => {
  const [activeCategory, setActiveCategory] = useState<string | null>(null);
  const location = useLocation();

  useEffect(() => {
    const hash = location.hash.replace('#', '').toLowerCase();
    if (hash) {
      const matched = departments.find(d => d.name.toLowerCase().replace(/\s+/g, '-') === hash);
      if (matched) {
        setActiveCategory(matched.name);
        setTimeout(() => {
          const el = document.getElementById('doctors-section');
          if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }, 200);
      }
    }
  }, [location]);

  const handleDeptClick = (name: string) => {
    setActiveCategory(activeCategory === name ? null : name);
    setTimeout(() => {
      const el = document.getElementById('doctors-section');
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 250);
  };

  const filteredDoctors = activeCategory
    ? doctors.filter(d => d.department === activeCategory)
    : [];

  const leftColRef = useRef<HTMLDivElement>(null);

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="pt-24 min-h-screen bg-medical-bg"
    >
      <Helmet>
        <title>Our Doctors - Bhargava Medical & Trauma Center</title>
        <meta name="description" content="Meet our complete team of expert doctors at Bhargava Medical & Trauma Center across all departments." />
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
            <span className="text-white uppercase tracking-[0.3em] font-bold text-sm mb-4 block">Specialty Clinics</span>
            <motion.h1 
              initial={{ y: 20, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              className="text-4xl sm:text-5xl md:text-7xl font-serif font-bold text-white mb-8 leading-tight tracking-tight"
            >
              Our Medical <span className="text-white">Departments</span>
            </motion.h1>
            <p className="text-white/80 text-xl font-medium max-w-3xl mx-auto leading-relaxed">
              Browse our departments and select one to view our specialist doctors
            </p>
          </div>
        </section>

        {/* Department Grid */}
        <section id="departments-section" className="py-24 bg-medical-bg">
          <div className="section-container">
            <div className="text-center mb-16">
              <span className="text-medical-royal uppercase tracking-[0.3em] font-bold text-sm mb-4 block">Departments</span>
              <h2 className="text-4xl md:text-6xl font-serif font-bold text-medical-navy mb-6">Explore Our Specialties</h2>
              <p className="text-medical-muted text-lg max-w-2xl mx-auto">
                Click a department to view its specialist doctors
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 md:gap-6">
              {departments.map((dept) => {
                const IconComponent = dept.icon;
                const isActive = activeCategory === dept.name;
                return (
                  <button
                    key={dept.name}
                    onClick={() => handleDeptClick(dept.name)}
                    className={`group relative flex flex-row items-center gap-4 p-5 rounded-2xl border-2 transition-all duration-300 shadow-sm text-left ${
                      isActive
                        ? 'bg-medical-royal text-white border-medical-royal shadow-lg shadow-medical-royal/20 scale-[1.02]'
                        : 'bg-white text-medical-navy border-medical-border hover:border-medical-royal/40 hover:shadow-md hover:-translate-y-0.5'
                    }`}
                  >
                    <div className={`w-12 h-12 shrink-0 rounded-xl flex items-center justify-center transition-all duration-300 ${
                      isActive
                        ? 'bg-white/15'
                        : 'bg-medical-royal/5 group-hover:bg-medical-royal/10'
                    }`}>
                      <IconComponent size={24} className={isActive ? 'text-white' : 'text-medical-royal'} />
                    </div>
                    <span className="text-xs sm:text-sm font-bold leading-snug tracking-wide">
                      {dept.name}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>
        </section>

        {/* Doctors Section */}
        {activeCategory && (
          <section id="doctors-section" className="py-24 bg-medical-warmWhite">
            <div className="section-container">
              <div className="flex items-center justify-between mb-16">
                <div>
                  <span className="text-medical-royal uppercase tracking-[0.3em] font-bold text-sm mb-2 block">Specialists</span>
                  <h2 className="text-4xl md:text-5xl font-serif font-bold text-medical-navy">{activeCategory}</h2>
                </div>
                <button
                  onClick={() => {
                    const el = document.getElementById('departments-section');
                    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    setTimeout(() => {
                      setActiveCategory(null);
                    }, 200);
                  }}
                  className="text-sm text-medical-muted hover:text-medical-royal font-medium transition-colors cursor-pointer"
                >
                  View All Departments
                </button>
              </div>

              <AnimatePresence mode="wait">
                <motion.div
                  key={activeCategory}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -20 }}
                  transition={{ duration: 0.4 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
                >
                  {/* Left Side: Available Doctors */}
                  <div ref={leftColRef} className="lg:col-span-6 space-y-6">
                    <h3 className="text-xl font-serif font-bold text-medical-navy mb-4 flex items-center gap-2">
                      <Award size={20} className="text-medical-royal" /> Available Specialists ({filteredDoctors.length})
                    </h3>
                    {filteredDoctors.length > 0 ? (
                      filteredDoctors.map((doc) => (
                        <div
                          key={doc.name}
                          className="bg-white rounded-3xl border-2 border-medical-border p-6 md:p-8 flex flex-col group hover:shadow-lg hover:border-medical-royal/30 transition-all duration-500 shadow-sm"
                        >
                          <div className="mb-6">
                            <div className="w-14 h-14 rounded-2xl bg-medical-bg flex items-center justify-center text-medical-royal mb-4 group-hover:bg-medical-royal group-hover:text-white transition-all duration-500 border border-medical-border">
                              <Award size={28} />
                            </div>
                            <h4 className="text-2xl font-serif font-bold text-medical-navy mb-1">
                              {doc.name}
                            </h4>
                            <p className="text-medical-royal font-bold text-xs uppercase tracking-[0.2em]">
                              {doc.specialty}
                            </p>
                          </div>

                          <div className="space-y-4 mb-6">
                            <div className="flex items-center gap-3 text-[14px] text-medical-muted">
                              <GraduationCap size={18} className="text-medical-royal shrink-0" />
                              <span className="font-bold text-medical-navy">{doc.qualifications}</span>
                            </div>
                            <div className="p-4 rounded-2xl bg-medical-bg border border-medical-border/60">
                              <p className="text-medical-muted text-[13px] italic leading-relaxed font-medium">
                                "{doc.achievements}"
                              </p>
                            </div>
                          </div>

                          <Link to="/appointment" className="inline-flex items-center gap-2 text-medical-royal font-bold text-xs uppercase tracking-[0.2em] group/btn">
                            Book Consultation <ChevronRight size={16} className="group-hover/btn:translate-x-1.5 transition-transform" />
                          </Link>
                        </div>
                      ))
                    ) : (
                      <div className="bg-white rounded-3xl border-2 border-medical-border p-8 text-center text-medical-muted">
                        <p className="font-medium">Specialists available upon consultation inquiry.</p>
                        <Link to="/appointment" className="btn-primary mt-4 inline-block text-xs py-2 px-6">
                          Book Appointment
                        </Link>
                      </div>
                    )}
                  </div>

{/* Right Side: Services Provided */}
                    <ServicesCard activeCategory={activeCategory} leftColRef={leftColRef} />
                </motion.div>
              </AnimatePresence>
            </div>
          </section>
        )}

        {/* Appointment CTA */}
        <section className="py-24 bg-medical-bg">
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

const ServicesCard = ({
  activeCategory,
  leftColRef,
}: {
  activeCategory: string;
  leftColRef: React.RefObject<HTMLDivElement | null>;
}) => {
  const servicesScrollRef = useRef<HTMLDivElement>(null);
  const [servicesCardHeight, setServicesCardHeight] = useState<number | undefined>(undefined);
  const hoveredRef = useRef(false);
  const draggingRef = useRef(false);
  const dragStartYRef = useRef(0);
  const dragStartScrollTopRef = useRef(0);

  useLayoutEffect(() => {
    const measure = () => {
      if (window.innerWidth < 1024) {
        setServicesCardHeight(undefined);
        return;
      }
      const left = leftColRef.current;
      if (left) setServicesCardHeight(left.getBoundingClientRect().height);
    };
    measure();
    window.addEventListener('resize', measure);
    return () => window.removeEventListener('resize', measure);
  }, [activeCategory, leftColRef]);

  useEffect(() => {
    const container = servicesScrollRef.current;
    if (!container) return;
    container.scrollTop = 0;

    let raf = 0;
    const tick = () => {
      if (!hoveredRef.current && !draggingRef.current) {
        container.scrollTop += 0.8;
        const half = container.scrollHeight / 2;
        if (container.scrollHeight > container.clientHeight + 2 && container.scrollTop >= half) {
          container.scrollTop -= half;
        }
      }
      raf = requestAnimationFrame(tick);
    };

    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [activeCategory]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (e.pointerType !== 'mouse') return;
    draggingRef.current = true;
    dragStartYRef.current = e.clientY;
    dragStartScrollTopRef.current = servicesScrollRef.current?.scrollTop ?? 0;
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current || !servicesScrollRef.current) return;
    const delta = e.clientY - dragStartYRef.current;
    servicesScrollRef.current.scrollTop = dragStartScrollTopRef.current - delta;
  };

  const handlePointerEnd = () => {
    draggingRef.current = false;
  };

  const services = departmentServices[activeCategory] || [
    "Specialized Consultation",
    "Diagnostic Evaluation",
    "Advanced Treatment & Care",
    "Follow-up & Rehabilitation",
  ];
  const activeDeptObj = departments.find(d => d.name === activeCategory);
  const ServiceIcon = activeDeptObj ? activeDeptObj.icon : Activity;

  return (
    <div className="lg:col-span-6 flex">
      <div
        className="bg-white rounded-[2.5rem] border-2 border-medical-border p-8 md:p-10 shadow-lg relative overflow-hidden flex flex-col w-full"
        style={servicesCardHeight ? { height: servicesCardHeight } : undefined}
      >
        <div className="absolute top-0 left-0 right-0 h-2 bg-gradient-to-r from-medical-royal via-cyan-600 to-medical-navy" />

        <div className="flex items-center justify-between mb-8 pb-4 border-b border-medical-border/60">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 rounded-2xl bg-medical-royal/10 flex items-center justify-center text-medical-royal border border-medical-royal/20">
              <Activity size={24} />
            </div>
            <div>
              <h3 className="text-xl font-serif font-bold text-medical-navy">
                Services & Procedures
              </h3>
              <p className="text-xs font-semibold text-medical-royal uppercase tracking-wider">
                {activeCategory} Department
              </p>
            </div>
          </div>
          <span className="px-3 py-1 rounded-full bg-medical-royal/10 text-medical-royal text-xs font-bold tracking-wide">
            {(departmentServices[activeCategory] || []).length} Services
          </span>
        </div>

        <div
          ref={servicesScrollRef}
          onMouseEnter={() => {
            hoveredRef.current = true;
          }}
          onMouseLeave={() => {
            hoveredRef.current = false;
            draggingRef.current = false;
          }}
          onPointerDown={handlePointerDown}
          onPointerMove={handlePointerMove}
          onPointerUp={handlePointerEnd}
          onPointerCancel={handlePointerEnd}
          className="flex flex-col flex-1 overflow-y-auto no-scrollbar auto-scroll-mask min-h-0 px-6 select-none cursor-grab active:cursor-grabbing"
        >
          {[...services, ...services].map((service, idx) => (
            <div
              key={idx}
              className="mb-3 -mx-6 origin-center flex flex-row items-center gap-3 p-3.5 rounded-xl bg-medical-bg/80 border border-medical-border/60 hover:bg-white hover:shadow-md hover:border-medical-royal/40 transition-colors duration-300 group"
            >
              <div className="w-8 h-8 rounded-xl bg-medical-royal/10 flex items-center justify-center text-medical-royal group-hover:bg-medical-royal group-hover:text-white transition-colors shrink-0">
                <ServiceIcon size={16} />
              </div>
              <span className="text-xs font-bold text-medical-navy leading-snug">{service}</span>
            </div>
          ))}
        </div>

        <div className="mt-auto pt-6 shrink-0 border-t border-medical-border/60 flex flex-col sm:flex-row items-center justify-between gap-4 bg-medical-bg/40 -mx-8 -mb-8 p-6 md:-mx-10 md:-mb-10 md:p-8">
          <div>
            <p className="text-xs font-bold text-medical-navy">Need a specific test or procedure?</p>
            <p className="text-[11px] text-medical-muted">Consult our experts for personalized care plans.</p>
          </div>
          <Link to="/appointment" className="btn-primary text-xs py-2.5 px-6 shrink-0 shadow-sm">
            Book Consultation
          </Link>
        </div>
      </div>
    </div>
  );
};

export default Doctors;
