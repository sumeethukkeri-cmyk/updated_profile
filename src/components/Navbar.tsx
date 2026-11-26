import React, { useState, useEffect } from 'react';
import { Menu, X, FileText } from 'lucide-react';

interface NavbarProps {
  onOpenResume: () => void;
}

export const Navbar: React.FC<NavbarProps> = ({ onOpenResume }) => {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);

      const sections = ['hero', 'about', 'skills', 'projects', 'achievements', 'contact'];
      const scrollPosition = window.scrollY + 200;

      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const top = el.offsetTop;
          const height = el.offsetHeight;
          if (scrollPosition >= top && scrollPosition < top + height) {
            setActiveSection(section);
            break;
          }
        }
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Home', href: '#hero', id: 'hero' },
    { label: 'About', href: '#about', id: 'about' },
    { label: 'Skills', href: '#skills', id: 'skills' },
    { label: 'Projects', href: '#projects', id: 'projects' },
    { label: 'Achievements', href: '#achievements', id: 'achievements' },
    { label: 'Contact', href: '#contact', id: 'contact' },
  ];

  const scrollTo = (href: string) => {
    setMobileMenuOpen(false);
    const target = document.querySelector(href);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-[#080B10]/85 backdrop-blur-md border-b border-[#1E2638] shadow-lg shadow-black/40 py-3'
          : 'bg-transparent border-b border-transparent py-5'
      }`}
    >
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between">
          
          {/* Sumeet Logo */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault();
              scrollTo('#hero');
            }}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <div className="w-9 h-9 rounded-lg bg-[#0F141C] border border-[#1E2638] flex items-center justify-center font-space font-bold text-sm tracking-wider text-[#F1F5F9] group-hover:border-[#A3FF12] transition-colors relative overflow-hidden">
              <span className="relative z-10 text-white group-hover:text-[#A3FF12] transition-colors">SH</span>
              <div className="absolute inset-0 bg-gradient-to-tr from-[#A3FF12]/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />
            </div>
            <div className="flex flex-col">
              <span className="font-title-md text-[#F1F5F9] group-hover:text-[#A3FF12] transition-colors flex items-center gap-1.5 title-hover-glow">
                Sumeet Hukkeri
                <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#A3FF12] shadow-[0_0_8px_#A3FF12] animate-pulse" />
              </span>
              <span className="font-label-sm text-[#94A3B8]">
                AIML · REVA UNIV
              </span>
            </div>
          </a>

          {/* Desktop Navigation Links (Spec: Text with hover highlights, clean typography) */}
          <nav className="hidden md:flex items-center gap-6">
            {navLinks.map((link) => {
              const isActive = activeSection === link.id;
              return (
                <button
                  key={link.id}
                  onClick={() => scrollTo(link.href)}
                  className={`font-space text-xs font-medium tracking-wide transition-colors relative py-1 cursor-pointer ${
                    isActive
                      ? 'text-[#A3FF12] font-semibold'
                      : 'text-[#94A3B8] hover:text-[#F1F5F9]'
                  }`}
                >
                  {link.label}
                  {isActive && (
                    <span className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#A3FF12] shadow-[0_0_8px_#A3FF12] rounded-full" />
                  )}
                </button>
              );
            })}
          </nav>

          {/* Right Action: Resume (Spec: btn-primary-kinetic) */}
          <div className="hidden md:flex items-center gap-3">
            <button
              onClick={onOpenResume}
              className="btn-primary-kinetic !h-[36px] !px-4 !text-xs"
            >
              <FileText className="w-3.5 h-3.5" />
              <span>Resume</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="flex md:hidden items-center gap-2">
            <button
              onClick={onOpenResume}
              className="btn-primary-kinetic !h-[34px] !px-3 !text-xs"
              aria-label="View Resume"
            >
              <FileText className="w-3.5 h-3.5" />
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 text-[#94A3B8] hover:text-[#F1F5F9] bg-[#0F141C] border border-[#1E2638] rounded-md focus:outline-none"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5 text-[#A3FF12]" /> : <Menu className="w-5 h-5 text-[#94A3B8]" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-[#080B10]/98 border-b border-[#1E2638] px-5 pt-3 pb-6 mt-3 space-y-2 backdrop-blur-xl animate-in slide-in-from-top-2 duration-200">
          <div className="grid grid-cols-2 gap-2 pb-3 border-b border-[#1E2638]">
            {navLinks.map((link) => (
              <button
                key={link.id}
                onClick={() => scrollTo(link.href)}
                className={`flex items-center gap-2 px-3 py-2 text-xs font-space font-medium rounded-lg text-left transition-colors ${
                  activeSection === link.id
                    ? 'text-[#080B10] bg-[#A3FF12] font-semibold'
                    : 'text-[#94A3B8] bg-[#0F141C] hover:text-white'
                }`}
              >
                <span>{link.label}</span>
              </button>
            ))}
          </div>
          <div className="pt-2">
            <button
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenResume();
              }}
              className="btn-primary-kinetic w-full !h-10 !text-xs !font-bold"
            >
              <FileText className="w-4 h-4" />
              <span>View & Download Resume</span>
            </button>
          </div>
        </div>
      )}
    </header>
  );
};
