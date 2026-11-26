import React from 'react';
import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Footer: React.FC = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-[#1E2638] bg-[#080B10] py-12 text-[#94A3B8]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-[#1E2638]/60">
          
          {/* Brand & Identity */}
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-[#0F141C] border border-[#1E2638] flex items-center justify-center font-space font-bold text-xs text-[#F1F5F9]">
              SH
            </div>
            <div>
              <span className="font-title-md text-[#F1F5F9] block title-hover-glow">
                Sumeet Hukkeri
              </span>
              <span className="font-label-sm text-[#475569]">
                B.Tech AIML · REVA University, Bengaluru
              </span>
            </div>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#0F141C] border border-[#1E2638] flex items-center justify-center text-[#94A3B8] hover:text-[#A3FF12] hover:border-[#A3FF12]/40 transition-colors"
              aria-label="GitHub"
            >
              <Github className="w-4 h-4" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#0F141C] border border-[#1E2638] flex items-center justify-center text-[#94A3B8] hover:text-[#00D9A6] hover:border-[#00D9A6]/40 transition-colors"
              aria-label="LinkedIn"
            >
              <Linkedin className="w-4 h-4" />
            </a>
            <a
              href={`mailto:${PERSONAL_INFO.email}`}
              className="w-9 h-9 rounded-lg bg-[#0F141C] border border-[#1E2638] flex items-center justify-center text-[#94A3B8] hover:text-[#A3FF12] hover:border-[#A3FF12]/40 transition-colors"
              aria-label="Email"
            >
              <Mail className="w-4 h-4" />
            </a>
            <button
              onClick={scrollToTop}
              className="w-9 h-9 rounded-lg bg-[#0F141C] border border-[#1E2638] flex items-center justify-center text-[#94A3B8] hover:text-[#A3FF12] hover:border-[#A3FF12]/40 transition-colors cursor-pointer"
              aria-label="Back to Top"
              title="Back to Top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Bar: Copyright & System Metadata */}
        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-[#475569]">
          <p>© {new Date().getFullYear()} Sumeet Hukkeri. All rights reserved.</p>
          <div className="flex items-center gap-2 text-[#94A3B8]">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] shadow-[0_0_6px_#A3FF12]" />
            <span>OBSIDIAN KINETIC · 12-COLUMN PRECISION GRID</span>
          </div>
        </div>

      </div>
    </footer>
  );
};
