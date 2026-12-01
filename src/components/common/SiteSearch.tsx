import { useState, useEffect, useMemo, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, ArrowRight, ExternalLink, Stethoscope, Building2, FileText, Globe, Calendar } from 'lucide-react';
import { BLOGS } from '../../data/blogs';

interface SearchItem {
  id: string;
  title: string;
  subtitle: string;
  category: 'Doctor' | 'Page' | 'Facility' | 'Website' | 'Blog';
  path: string;
  external?: boolean;
  keywords: string;
}

const STATIC_SEARCH_ITEMS: SearchItem[] = [
  {
    id: 'doc-priyanka',
    title: 'Dr. Priyanka Bhargava',
    subtitle: 'Senior Obstetrician & Gynecologist · High-Risk Pregnancy, PCOS, Infertility',
    category: 'Doctor',
    path: '/doctor/dr-priyanka-bhargava',
    keywords: 'gynecology obstetrics pregnancy pcos infertility laparoscopy women health',
  },
  {
    id: 'doc-gaurav',
    title: 'Dr. Gaurav Bhargava',
    subtitle: 'Consultant Orthopaedic Surgeon · Joint Replacement, Sports Injury, Trauma',
    category: 'Doctor',
    path: '/doctor/dr-gaurav-bhargava',
    keywords: 'orthopedics orthopaedics knee hip joint replacement fracture trauma sports injury',
  },
  {
    id: 'web-medfemme',
    title: 'medfemme.in — Dr. Priyanka Bhargava Personal Website',
    subtitle: 'Women’s Health & Gynecology Portal',
    category: 'Website',
    path: 'https://medfemme.in',
    external: true,
    keywords: 'medfemme priyanka personal website gynecology',
  },
  {
    id: 'web-jointclinic',
    title: 'jointclinickanpur.com — Dr. Gaurav Bhargava Personal Website',
    subtitle: 'Joint Replacement & Orthopaedics Portal',
    category: 'Website',
    path: 'https://jointclinickanpur.com',
    external: true,
    keywords: 'joint clinic kanpur gaurav personal website knee hip replacement',
  },
  {
    id: 'web-medicos',
    title: 'bhargavamedicos.in — 24×7 Medical Store & Pharmacy',
    subtitle: 'Online & In-House Pharmacy Portal',
    category: 'Website',
    path: 'https://bhargavamedicos.in',
    external: true,
    keywords: 'bhargava medicos pharmacy medical store medicine dispensary 24x7',
  },
  {
    id: 'page-appointment',
    title: 'Book Appointment',
    subtitle: 'Schedule a consultation via WhatsApp or hospital desk',
    category: 'Page',
    path: '/appointment',
    keywords: 'book consult appointment opd timing doctor visit',
  },
  {
    id: 'page-specialties',
    title: 'Specialties & Treatments',
    subtitle: 'Explore 20+ clinical departments, treatments, and diagnostic services',
    category: 'Page',
    path: '/doctors',
    keywords: 'specialties treatments departments medicine surgery pediatrics ent urology cardiology',
  },
  {
    id: 'page-specialists',
    title: 'Our Medical Specialists',
    subtitle: 'Meet our full team of doctors and consultants',
    category: 'Page',
    path: '/specialists',
    keywords: 'specialists doctors consultants team faculty',
  },
  {
    id: 'page-services',
    title: 'Medical Services (OPD & IPD)',
    subtitle: 'Comprehensive outpatient, inpatient, and critical care services',
    category: 'Page',
    path: '/services',
    keywords: 'services opd ipd indoor facilities critical care',
  },
  {
    id: 'fac-all',
    title: 'Hospital Facilities & Infrastructure',
    subtitle: 'Modular OT, ICU/NICU, Trauma Response, 24×7 Pharmacy, Diagnostics, Ambulance',
    category: 'Facility',
    path: '/facilities',
    keywords: 'facilities modular ot icu nicu trauma emergency pharmacy diagnostics ultrasound xray ecg echo ambulance',
  },
  {
    id: 'page-about',
    title: 'About Bhargava Medical & Trauma Centre',
    subtitle: 'NABH Accredited healthcare excellence in Kidwai Nagar, Kanpur',
    category: 'Page',
    path: '/about',
    keywords: 'about hospital nabh kanpur kidwai nagar mission vision',
  },
  {
    id: 'page-contact',
    title: 'Contact & Emergency Desk',
    subtitle: '30E, O Block, Kidwai Nagar, Kanpur · +91-7309038872',
    category: 'Page',
    path: '/contact',
    keywords: 'contact address map phone email emergency ambulance location',
  },
  {
    id: 'page-blogs',
    title: 'Medical Blogs & Health Guides',
    subtitle: 'Doctor-written articles on orthopaedics, women’s health, and wellness',
    category: 'Page',
    path: '/blogs',
    keywords: 'blogs articles health guides news',
  },
  {
    id: 'page-gallery',
    title: 'Hospital Photo Gallery',
    subtitle: 'Photos of OTs, wards, OPD, NICU, and infrastructure',
    category: 'Page',
    path: '/gallery',
    keywords: 'gallery photos infrastructure rooms wards',
  },
  {
    id: 'page-testimonials',
    title: 'Patient Video Testimonials',
    subtitle: 'Recovery stories and feedback from our patients',
    category: 'Page',
    path: '/testimonials',
    keywords: 'testimonials reviews patient stories videos',
  },
  {
    id: 'page-news',
    title: 'News & Events',
    subtitle: 'Health camps, community outreach, and hospital updates',
    category: 'Page',
    path: '/news-events',
    keywords: 'news events health camps updates',
  },
];

interface SiteSearchProps {
  isOpen: boolean;
  onClose: () => void;
}

const CategoryIcon = ({ category }: { category: SearchItem['category'] }) => {
  switch (category) {
    case 'Doctor':
      return <Stethoscope size={17} />;
    case 'Facility':
      return <Building2 size={17} />;
    case 'Website':
      return <Globe size={17} />;
    case 'Blog':
      return <FileText size={17} />;
    default:
      return <Calendar size={17} />;
  }
};

const SiteSearch = ({ isOpen, onClose }: SiteSearchProps) => {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const navigate = useNavigate();

  const allItems = useMemo<SearchItem[]>(() => {
    const blogItems: SearchItem[] = BLOGS.map((blog) => ({
      id: `blog-${blog.id}`,
      title: blog.title,
      subtitle: `${blog.category} · ${blog.author}`,
      category: 'Blog',
      path: `/blogs/${blog.id}`,
      keywords: `${blog.category} ${blog.author} ${blog.excerpt}`,
    }));
    return [...STATIC_SEARCH_ITEMS, ...blogItems];
  }, []);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) {
      return STATIC_SEARCH_ITEMS.slice(0, 8);
    }
    const terms = q.split(/\s+/);
    return allItems
      .filter((item) => {
        const haystack = `${item.title} ${item.subtitle} ${item.category} ${item.keywords}`.toLowerCase();
        return terms.every((term) => haystack.includes(term));
      })
      .slice(0, 12);
  }, [query, allItems]);

  useEffect(() => {
    if (!isOpen) {
      setQuery('');
      return;
    }
    const timer = setTimeout(() => inputRef.current?.focus(), 40);
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      clearTimeout(timer);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  const handleSelect = (item: SearchItem) => {
    onClose();
    if (item.external) {
      window.open(item.path, '_blank', 'noopener,noreferrer');
    } else {
      navigate(item.path);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[120] bg-medical-navy/60 backdrop-blur-sm flex items-start justify-center pt-20 sm:pt-28 px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Search Bhargava Hospital website"
        >
          <motion.div
            initial={{ opacity: 0, y: -16, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.98 }}
            transition={{ duration: 0.18 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl bg-white rounded-3xl shadow-2xl border border-medical-border overflow-hidden"
          >
            {/* Search Input */}
            <div className="flex items-center gap-3 px-6 py-4 border-b border-medical-border bg-medical-bg/40">
              <Search size={20} className="text-medical-royal shrink-0" />
              <input
                ref={inputRef}
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Search doctors, specialties, pharmacy, facilities, blogs..."
                className="w-full bg-transparent text-medical-navy placeholder:text-medical-muted/60 text-base font-medium focus:outline-none"
              />
              {query && (
                <button
                  type="button"
                  onClick={() => setQuery('')}
                  className="text-xs font-semibold text-medical-muted hover:text-medical-navy px-2 py-1 rounded-lg"
                >
                  Clear
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                aria-label="Close search"
                className="p-1.5 rounded-xl text-medical-muted hover:text-medical-navy hover:bg-medical-navy/5 transition-colors"
              >
                <X size={20} />
              </button>
            </div>

            {/* Results List */}
            <div className="max-h-[60vh] overflow-y-auto p-3 divide-y divide-medical-border/40">
              {results.length === 0 ? (
                <div className="py-12 text-center text-medical-muted">
                  <p className="font-semibold text-medical-navy mb-1">No matching results found</p>
                  <p className="text-sm">Try searching for &ldquo;Priyanka&rdquo;, &ldquo;Gaurav&rdquo;, &ldquo;Pharmacy&rdquo;, &ldquo;Orthopedics&rdquo;, or &ldquo;Appointment&rdquo;.</p>
                </div>
              ) : (
                results.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => handleSelect(item)}
                    className="w-full flex items-center gap-4 px-4 py-3.5 rounded-2xl hover:bg-medical-royal/5 text-left transition-colors group"
                  >
                    <div className="w-10 h-10 rounded-xl bg-medical-royal/10 text-medical-royal flex items-center justify-center shrink-0 group-hover:bg-medical-royal group-hover:text-white transition-colors">
                      <CategoryIcon category={item.category} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2">
                        <p className="font-semibold text-medical-navy text-sm sm:text-base truncate group-hover:text-medical-royal transition-colors">
                          {item.title}
                        </p>
                        <span className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded-full bg-medical-navy/5 text-medical-navy/70 shrink-0">
                          {item.category}
                        </span>
                      </div>
                      <p className="text-xs sm:text-sm text-medical-muted truncate mt-0.5">{item.subtitle}</p>
                    </div>
                    <div className="text-medical-muted group-hover:text-medical-royal shrink-0">
                      {item.external ? <ExternalLink size={16} /> : <ArrowRight size={16} />}
                    </div>
                  </button>
                ))
              )}
            </div>

            {/* Footer hint */}
            <div className="px-6 py-3 border-t border-medical-border/60 bg-medical-bg/30 flex items-center justify-between text-[11px] text-medical-muted font-medium">
              <span>Quick links: medfemme.in · jointclinickanpur.com · bhargavamedicos.in</span>
              <span className="hidden sm:inline">Press Esc to close</span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default SiteSearch;
