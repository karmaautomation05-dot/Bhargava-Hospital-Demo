import { useState, useEffect, lazy, Suspense } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, Phone, ChevronDown, Search } from 'lucide-react';
import fullLogo from '../../assets/logo/full-logo.png';
import nabhLogo from '../../assets/nabh-logo.png';

const SiteSearch = lazy(() => import('./SiteSearch'));

// Manual cn replacement to avoid any issues with the utility
const cn = (...classes: (string | boolean | undefined | null)[]) => classes.filter(Boolean).join(' ');

interface NavItem {
  name: string;
  path: string;
}

interface MegaMenuSection {
  title: string;
  items: (string | NavItem)[];
  path?: string;
}

interface NavLink {
  name: string;
  path: string;
  megaMenu?: MegaMenuSection[];
  dropdownRight?: boolean;
  vertical?: boolean;
  compact?: boolean;
}

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeMegaMenu, setActiveMegaMenu] = useState<string | null>(null);
  const [expandedMobileMenu, setExpandedMobileMenu] = useState<string | null>(null);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setIsSearchOpen((prev) => !prev);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location]);

  const navLinks: NavLink[] = [
    { name: 'About Us', path: '/about' },
    { name: 'Dr. Priyanka Bhargava', path: '/doctor/dr-priyanka-bhargava' },
    { name: 'Dr. Gaurav Bhargava', path: '/doctor/dr-gaurav-bhargava' },
    { 
      name: 'Specialties', 
      path: '/doctors'
    },
    { 
      name: 'Services & Facilities', 
      path: '/services',
      megaMenu: [
        { title: 'OPD Services', items: ['Consultations', 'Doctor Schedule'], path: '/opd' },
        { title: 'IPD Services', items: ['Indoor Facilities', 'Critical Care'], path: '/services#ipd' },
        { title: 'Facilities', items: ['Hospital Infrastructure', 'Modular OT', 'ICU/NICU', 'Pharmacy', 'Ambulance'], path: '/facilities' }
      ]
    },
    { 
      name: 'Gallery', 
      path: '#',
      dropdownRight: true,
      megaMenu: [
        { title: 'Photos', items: ['Hospital Infrastructure'], path: '/gallery' },
        { title: 'Videos', items: ['Patient Testimonials'], path: '/testimonials' }
      ]
    },
    { name: 'Blogs', path: '/blogs' },
    { name: 'News & Events', path: '/news-events' },
    {
      name: 'Need Help',
      path: '#',
      dropdownRight: true,
      compact: true,
      megaMenu: [
        { title: 'Need Help', items: ['Emergency: +91-7309038872', 'Ambulance: +91-7309038872'], path: '#' }
      ]
    },
  ];

  return (
    <>
      <nav className={cn(
        "fixed top-0 w-full z-50 transition-all duration-700",
        isScrolled 
          ? "bg-white/95 backdrop-blur-xl border-b border-medical-border/60 shadow-lg" 
          : "bg-white border-b border-medical-border/40"
      )}>
        <div className="max-w-[90rem] mx-auto px-4 sm:px-6 lg:px-6 flex items-center h-14 lg:h-[72px] xl:h-[76px]">
          {/* Logo */}
          <Link to="/" className="flex items-center group shrink-0 mr-6 lg:mr-12 xl:mr-16">
            <div className="bg-white flex items-center justify-center group-hover:scale-105 transition-transform duration-500">
              <img src={fullLogo} alt="Bhargava Medical & Trauma Center" className="h-8 sm:h-9 lg:h-10 w-auto object-contain" />
            </div>
          </Link>

          {/* Nav Items */}
          <div className="hidden lg:flex items-center justify-center flex-1 min-w-0">
            <div className="flex items-center gap-0.5 lg:gap-1">
              {navLinks.map((link) => (
                <div
                  key={link.name}
                  className="relative"
                  onMouseEnter={() => link.megaMenu && setActiveMegaMenu(link.name)}
                  onMouseLeave={() => setActiveMegaMenu(null)}
                >
                  {link.megaMenu ? (
                    <button
                      className={cn(
                        "px-2 xl:px-2.5 py-1.5 xl:py-1.5 rounded-lg font-bold text-[10px] lg:text-[11px] xl:text-[12px] tracking-wide transition-all duration-300 flex items-center gap-0.5 whitespace-nowrap cursor-pointer",
                        "text-medical-navy/70 hover:text-medical-navy hover:bg-medical-navy/[0.06]"
                      )}
                    >
                      {link.name}
                      <ChevronDown size={11} className="opacity-40" />
                    </button>
                  ) : (
                    <Link
                      to={link.path}
                      className={cn(
                        "px-2 xl:px-2.5 py-1.5 xl:py-1.5 rounded-lg font-bold text-[10px] lg:text-[11px] xl:text-[12px] tracking-wide transition-all duration-300 flex items-center gap-0.5 whitespace-nowrap",
                        location.pathname === link.path
                          ? "text-medical-royal bg-medical-royal/10"
                          : "text-medical-navy/70 hover:text-medical-navy hover:bg-medical-navy/[0.06]"
                      )}
                    >
                      {link.name}
                    </Link>
                  )}

                  {location.pathname === link.path && !link.megaMenu && (
                    <motion.div
                      layoutId="navIndicator"
                      className="absolute -bottom-1 left-2 right-2 h-0.5 bg-medical-royal/40 rounded-full"
                    />
                  )}

                  <AnimatePresence>
                    {link.megaMenu && activeMegaMenu === link.name && (
                      <motion.div
                        initial={{ opacity: 0, y: 15 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: 15 }}
                        className={cn(
                          "absolute top-full mt-6 bg-white backdrop-blur-2xl border border-medical-border/60 shadow-luxury rounded-[2rem] p-6 lg:p-8 xl:p-10",
                          link.vertical ? "w-[280px] lg:w-[300px] xl:w-[320px]" : link.compact ? "w-[220px] lg:w-[240px] xl:w-[260px] grid grid-cols-1 gap-4" : "w-[420px] lg:w-[480px] xl:w-[520px] grid grid-cols-2 gap-6 lg:gap-8 xl:gap-12",
                          link.dropdownRight ? 'right-0' : 'left-0'
                        )}
                      >
                        {link.vertical ? (
                          <div className="flex flex-col gap-2">
                            {link.megaMenu.map((section) => (section && (
                              <Link
                                key={section.title}
                                to={section.path || '#'}
                                className="flex items-center gap-4 px-4 py-3.5 rounded-xl text-[14px] font-bold text-medical-navy/70 hover:text-medical-royal hover:bg-medical-royal/5 transition-all"
                              >
                                <div className="w-2 h-2 rounded-full bg-medical-royal/30" />
                                {section.title}
                              </Link>
                            )))}
                          </div>
                        ) : (
                          link.megaMenu.map((section) => (section && (
                            <div key={section.title}>
                            {section.items.length > 0 ? (
                              <>
                                {section.path ? (
                                  <Link to={section.path} className="font-serif font-semibold text-medical-royal mb-5 text-sm tracking-tight block hover:underline">{section.title}</Link>
                                ) : (
                                  <h4 className="font-serif font-semibold text-medical-royal mb-5 text-sm tracking-tight">{section.title}</h4>
                                )}
                                <ul className="space-y-4">
                                  {section.items.map((item) => {
                                    const itemName = typeof item === 'string' ? item : item.name;
                                    const itemPath = typeof item === 'string'
                                      ? (section.path || `${link.path}#${item.toLowerCase().replace(/\s+/g, '-')}`)
                                      : item.path;
                                    return (
                                      <li key={itemName}>
                                        <Link
                                          to={itemPath}
                                          className="text-[14px] text-medical-navy/60 hover:text-medical-royal transition-all font-medium flex items-center gap-3 group"
                                        >
                                          <div className="w-2 h-2 rounded-full bg-medical-royal/30 group-hover:bg-medical-royal group-hover:scale-125 transition-all" />
                                          {itemName}
                                        </Link>
                                      </li>
                                    );
                                  })}
                                </ul>
                              </>
                            ) : (
                              <Link to={section.path || '#'} className="font-serif font-semibold text-medical-royal mb-5 text-sm tracking-tight block hover:underline">{section.title}</Link>
                            )}
                            </div>
                          ))))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
            </div>
          </div>

          {/* Website Search & NABH Logo */}
          <div className="hidden lg:flex items-center shrink-0 ml-2 gap-2">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search website"
              title="Search website (Ctrl+K)"
              className="flex items-center gap-2 px-3 py-2 rounded-full bg-medical-navy/[0.04] hover:bg-medical-royal/10 border border-medical-border/50 text-medical-navy/80 hover:text-medical-royal transition-colors text-xs font-semibold cursor-pointer"
            >
              <Search size={15} />
              <span className="hidden xl:inline">Search</span>
            </button>
            <div className="flex items-center gap-2.5 p-1.5 pr-3 rounded-full bg-medical-navy/[0.04] border border-medical-border/40">
              <div className="w-9 h-9 lg:w-10 lg:h-10 rounded-full bg-medical-navy/[0.06] flex items-center justify-center shrink-0 p-1.5">
                <img src={nabhLogo} alt="NABH Accredited" className="w-full h-full object-contain" />
              </div>
              <div className="flex flex-col leading-none">
                <span className="text-[8px] lg:text-[9px] xl:text-[10px] font-bold text-medical-navy tracking-wide">NABH Accredited</span>
                <span className="text-[7px] lg:text-[8px] xl:text-[9px] text-medical-navy/50 font-medium">Since 2018</span>
              </div>
            </div>
          </div>

          {/* Mobile Search & Menu Toggle */}
          <div className="lg:hidden ml-auto flex items-center gap-1">
            <button
              type="button"
              onClick={() => setIsSearchOpen(true)}
              aria-label="Search website"
              className="p-2 text-medical-navy hover:text-medical-royal transition-colors"
            >
              <Search size={22} />
            </button>
            <button
              type="button"
              aria-label="Toggle menu"
              className="p-2 text-medical-navy transition-colors"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>
      </nav>

      <Suspense fallback={null}>
        {isSearchOpen && <SiteSearch isOpen={isSearchOpen} onClose={() => setIsSearchOpen(false)} />}
      </Suspense>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="fixed inset-0 bg-white z-[60] lg:hidden flex flex-col p-8 overflow-y-auto"
          >
            <div className="flex justify-between items-center mb-16">
              <Link to="/" className="flex items-center gap-3">
                <div className="bg-medical-bg px-2 py-1 rounded-lg flex items-center justify-center">
                  <img src={fullLogo} alt="Bhargava Medical & Trauma Center" className="h-10 sm:h-12 w-auto object-contain" />
                </div>
              </Link>
              <button onClick={() => setIsMobileMenuOpen(false)} className="p-2 text-medical-navy">
                <X size={32} />
              </button>
            </div>
            
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <div key={link.name} className="flex flex-col gap-3">
                  <div className="flex items-center justify-between">
                    {link.megaMenu ? (
                      <span className="text-xl font-semibold text-medical-navy">{link.name}</span>
                    ) : (
                      <Link 
                        to={link.path} 
                        className={cn(
                          "text-xl font-semibold transition-colors",
                          location.pathname === link.path ? "text-medical-royal" : "text-medical-navy hover:text-medical-royal"
                        )}
                        onClick={() => setIsMobileMenuOpen(false)}
                      >
                        {link.name}
                      </Link>
                    )}
                    {link.megaMenu && (
                      <button 
                        onClick={() => setExpandedMobileMenu(expandedMobileMenu === link.name ? null : link.name)}
                        className="p-1 text-medical-navy/50 hover:text-medical-navy"
                      >
                        <ChevronDown 
                          size={22} 
                          className={cn("transition-transform duration-300", expandedMobileMenu === link.name ? "rotate-180 text-medical-royal" : "")} 
                        />
                      </button>
                    )}
                  </div>
                  
                  <AnimatePresence>
                    {link.megaMenu && expandedMobileMenu === link.name && (
                      <motion.div 
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="flex flex-col gap-4 pl-4 border-l-2 border-medical-border overflow-hidden"
                      >
                        {link.megaMenu.map((section) => (
                          <div key={section.title} className="flex flex-col gap-2 py-1">
                            {section.items.length > 0 ? (
                              <>
                                {section.path ? (
                                  <Link to={section.path} onClick={() => setIsMobileMenuOpen(false)} className="text-medical-royal font-serif font-semibold text-sm tracking-tight hover:underline">{section.title}</Link>
                                ) : (
                                  <span className="text-medical-royal font-serif font-semibold text-sm tracking-tight">{section.title}</span>
                                )}
                                <div className="flex flex-col gap-2">
                                  {section.items.map((item) => {
                                    const itemName = typeof item === 'string' ? item : item.name;
                                    const itemPath = typeof item === 'string'
                                      ? (section.path || `${link.path}#${item.toLowerCase().replace(/\s+/g, '-')}`)
                                      : item.path;
                                    return (
                                      <Link 
                                        key={itemName}
                                        to={itemPath}
                                        onClick={() => setIsMobileMenuOpen(false)}
                                        className="text-base text-medical-navy/70 hover:text-medical-royal transition-colors flex items-center gap-2"
                                      >
                                        <div className="w-1.5 h-1.5 rounded-full bg-medical-royal/30" />
                                        {itemName}
                                      </Link>
                                    );
                                  })}
                                </div>
                              </>
                            ) : (
                              <Link to={section.path || '#'} onClick={() => setIsMobileMenuOpen(false)} className="text-medical-royal font-serif font-semibold text-sm tracking-tight hover:underline">{section.title}</Link>
                            )}
                          </div>
                        ))}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              ))}
              <div className="mt-6 space-y-3 pb-8">
                <Link 
                  to="/appointment" 
                  className="btn-primary w-full py-4 text-base"
                >
                  Book Appointment
                </Link>
                <Link 
                  to="tel:+917309038872" 
                  className="btn-outline w-full py-4 text-base flex items-center justify-center gap-3"
                >
                  <Phone size={18} /> Emergency Call
                </Link>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
