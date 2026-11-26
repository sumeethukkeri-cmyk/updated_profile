import React, { useState } from 'react';
import { ArrowDown, Github, Linkedin, Mail, Check, Download, Code2, Cpu, Brain, Layers } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';
import { LighterSparks } from './LighterSparks';

interface HeroProps {
  onOpenResume: () => void;
}

export const Hero: React.FC<HeroProps> = ({ onOpenResume }) => {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [nameHovered, setNameHovered] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2000);
  };

  const scrollToProjects = () => {
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <section id="hero" className="relative min-h-screen pt-32 pb-24 flex flex-col items-center justify-center overflow-hidden">
      {/* Background radial glow & geometric grid */}
      <div className="absolute inset-0 bg-grid-pattern opacity-40 pointer-events-none" />
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[700px] h-[700px] bg-gradient-to-b from-[#A3FF12]/10 via-[#00D9A6]/5 to-transparent rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12 w-full flex flex-col items-center text-center">
        
        {/* Status Indicator Chip (Centered) */}
        <div className="status-indicator mb-6">
          <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] shadow-[0_0_8px_#A3FF12]" />
          <span className="text-[#A3FF12] font-semibold">ONLINE</span>
          <span className="text-[#475569]">/</span>
          <span className="text-[#94A3B8]">REVA UNIVERSITY</span>
          <span className="text-[#475569]">·</span>
          <span className="text-[#F1F5F9]">B.TECH AIML (Y2)</span>
        </div>

        {/* Sub-headline / Greeting (Centered) */}
        <div className="mb-2">
          <span className="font-label-md text-[#A3FF12] tracking-[0.2em]">
            HELLO, I'M
          </span>
        </div>

        {/* NAME IN THE MIDDLE: ROTATES 360 DEGREES ON X-AXIS WITH LIGHTER SPARKS */}
        <div 
          className="relative my-6 flex items-center justify-center w-full max-w-2xl py-8 select-none cursor-pointer [perspective:1000px]"
          onMouseEnter={() => setNameHovered(true)}
          onMouseLeave={() => setNameHovered(false)}
        >
          {/* Lighter Flint Spark Engine (Sparks erupt and shower from the name) */}
          <LighterSparks active={nameHovered} />

          {/* Sumeet Hukkeri Centered Display Title with 360-degree rotation on X-axis */}
          <div className="relative z-20 cursor-pointer group flex flex-col items-center [perspective:1000px]">
            <h1 className={`font-display text-[#F1F5F9] tracking-tight leading-none name-rotate-360 select-none ${nameHovered ? 'flint-ignition' : ''}`}>
              <span className="block sm:inline">Sumeet </span>
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#F1F5F9] via-[#FFFFFF] to-[#A3FF12] group-hover:text-white transition-all">
                Hukkeri
              </span>
            </h1>
          </div>
        </div>

        {/* Core Designation Tags (Centered) */}
        <div className="flex items-center justify-center gap-2 flex-wrap mb-6">
          <div className="px-3.5 py-1.5 rounded-lg bg-[#151C26] border border-[#1E2638] text-xs sm:text-sm font-space font-medium text-[#00D9A6]">
            AI/ML Student
          </div>
          <span className="text-[#475569]">·</span>
          <div className="px-3.5 py-1.5 rounded-lg bg-[#151C26] border border-[#1E2638] text-xs sm:text-sm font-space font-medium text-[#F1F5F9]">
            Developer
          </div>
          <span className="text-[#475569]">·</span>
          <div className="px-3.5 py-1.5 rounded-lg bg-[#151C26] border border-[#1E2638] text-xs sm:text-sm font-space font-medium text-[#A3FF12]">
            Problem Solver
          </div>
        </div>

        {/* Elevator statement (Centered, Spec: body-lg) */}
        <p className="font-body-lg text-[#94A3B8] max-w-2xl mb-8">
          "I build practical digital solutions, explore intelligent technologies, and solve challenging programming problems."
        </p>

        {/* Action Buttons (Centered, Spec: Primary Kinetic + Secondary Ghost Surface) */}
        <div className="flex flex-wrap items-center justify-center gap-4 mb-8 w-full sm:w-auto">
          <button
            onClick={scrollToProjects}
            className="btn-primary-kinetic w-full sm:w-auto"
          >
            <span>Explore Projects</span>
            <ArrowDown className="w-4 h-4 animate-bounce" />
          </button>

          <button
            onClick={onOpenResume}
            className="btn-ghost-surface w-full sm:w-auto"
          >
            <Download className="w-4 h-4 text-[#A3FF12]" />
            <span>Download Resume</span>
          </button>
        </div>

        {/* Social Icons & Email Quick Copy (Centered) */}
        <div className="flex flex-wrap items-center justify-center gap-4 pt-4 border-t border-[#1E2638]/80 max-w-lg w-full mb-16">
          <span className="font-label-sm text-[#475569]">
            Connect:
          </span>
          
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#0F141C] border border-[#1E2638] flex items-center justify-center text-[#94A3B8] hover:text-[#A3FF12] hover:border-[#A3FF12]/40 transition-colors"
              aria-label="GitHub profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-9 h-9 rounded-lg bg-[#0F141C] border border-[#1E2638] flex items-center justify-center text-[#94A3B8] hover:text-[#00D9A6] hover:border-[#00D9A6]/40 transition-colors"
              aria-label="LinkedIn profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <button
              onClick={handleCopyEmail}
              className="flex items-center gap-2 h-9 px-3.5 rounded-lg bg-[#0F141C] border border-[#1E2638] text-xs font-mono-code text-[#94A3B8] hover:text-[#F1F5F9] hover:border-[#A3FF12]/40 transition-colors cursor-pointer"
              title="Click to copy email"
            >
              <Mail className="w-3.5 h-3.5 text-[#A3FF12]" />
              <span>{PERSONAL_INFO.email}</span>
              {copiedEmail ? (
                <span className="text-[#A3FF12] text-[10px] flex items-center gap-1 font-sans">
                  <Check className="w-3 h-3" /> Copied
                </span>
              ) : null}
            </button>
          </div>
        </div>

        {/* Biometric Profile Photograph Placeholder Deck with Floating Tech Labels */}
        <div className="relative w-full max-w-[520px] aspect-[16/11] rounded-[24px] bg-[#0F141C] p-6 border border-[#1E2638] shadow-2xl overflow-hidden group">
          
          {/* Top highlight border line */}
          <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#A3FF12]/30 to-transparent" />
          
          {/* Corner tech notches */}
          <div className="absolute top-2 left-2 w-3 h-3 border-t-2 border-l-2 border-[#A3FF12]" />
          <div className="absolute top-2 right-2 w-3 h-3 border-t-2 border-r-2 border-[#A3FF12]" />
          <div className="absolute bottom-2 left-2 w-3 h-3 border-b-2 border-l-2 border-[#00D9A6]" />
          <div className="absolute bottom-2 right-2 w-3 h-3 border-b-2 border-r-2 border-[#00D9A6]" />

          {/* Internal Framing Header */}
          <div className="flex items-center justify-between pb-3 border-b border-[#1E2638] text-[11px] font-mono-code text-[#94A3B8]">
            <div className="flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] shadow-[0_0_6px_#A3FF12]" />
              <span className="text-[#F1F5F9]">ID: SH-AIML-2024</span>
            </div>
            <span className="text-[#00D9A6]">13.1146° N, 77.6346° E · BENGALURU</span>
          </div>

          {/* Profile Photo Placeholder with Tech HUD */}
          <div className="relative my-3 w-full h-[62%] rounded-xl bg-[#080B10] border border-[#1E2638] overflow-hidden flex items-center justify-center p-4">
            
            <div className="flex items-center gap-6">
              {/* Silhouette Avatar */}
              <div className="relative w-24 h-24 rounded-full bg-gradient-to-tr from-[#1E2638] via-[#151C26] to-[#0F141C] p-1 border-2 border-[#1E2638] flex items-center justify-center shadow-inner group-hover:border-[#A3FF12]/60 transition-colors shrink-0">
                <div className="w-full h-full rounded-full bg-[#080B10] flex items-center justify-center overflow-hidden relative">
                  <svg
                    className="w-14 h-14 text-[#A3FF12]/70 group-hover:text-[#A3FF12] transition-colors"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  <div className="absolute inset-x-0 h-[2px] bg-[#A3FF12]/40 top-0 animate-[scan_3s_ease-in-out_infinite]" />
                </div>
              </div>

              {/* Bio Details */}
              <div className="text-left space-y-1">
                <h3 className="font-title-md text-[#F1F5F9] title-hover-glow">
                  Sumeet Hukkeri
                </h3>
                <p className="text-xs text-[#00D9A6] font-mono-code">
                  REVA University · School of Computing
                </p>
                <p className="text-xs text-[#94A3B8] font-sans">
                  AI/ML Second-Year Undergraduate (2023–2027)
                </p>
              </div>
            </div>

          </div>

          {/* Telemetry Readout Bottom Bar */}
          <div className="flex items-center justify-between pt-2 border-t border-[#1E2638] font-mono-code text-[11px]">
            <span className="text-[#94A3B8]">CODEFORCES: <strong className="text-[#A3FF12]">1420 Specialist</strong></span>
            <span className="text-[#94A3B8]">SYSTEM: <strong className="text-[#00D9A6]">All Metrics Nominal</strong></span>
          </div>

          {/* 4 Floating Technology Labels */}
          <div className="absolute -top-3 left-4 tech-badge bg-[#0F141C]/95 backdrop-blur-md shadow-lg flex items-center gap-1.5 hover:border-[#A3FF12] transition-all transform hover:scale-105">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] shadow-[0_0_8px_#A3FF12]" />
            <Cpu className="w-3 h-3 text-[#A3FF12]" />
            <span className="text-[#F1F5F9] font-bold">C++</span>
          </div>

          <div className="absolute -top-3 right-4 tech-badge bg-[#0F141C]/95 backdrop-blur-md shadow-lg flex items-center gap-1.5 hover:border-[#00D9A6] transition-all transform hover:scale-105">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D9A6] shadow-[0_0_8px_#00D9A6]" />
            <Code2 className="w-3 h-3 text-[#00D9A6]" />
            <span className="text-[#F1F5F9] font-bold">Python</span>
          </div>

          <div className="absolute -bottom-3 left-4 tech-badge bg-[#0F141C]/95 backdrop-blur-md shadow-lg flex items-center gap-1.5 hover:border-[#A3FF12] transition-all transform hover:scale-105">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] shadow-[0_0_8px_#A3FF12]" />
            <Layers className="w-3 h-3 text-[#A3FF12]" />
            <span className="text-[#F1F5F9] font-bold">React</span>
          </div>

          <div className="absolute -bottom-3 right-4 tech-badge bg-[#0F141C]/95 backdrop-blur-md shadow-lg flex items-center gap-1.5 hover:border-[#00D9A6] transition-all transform hover:scale-105">
            <span className="w-1.5 h-1.5 rounded-full bg-[#00D9A6] shadow-[0_0_8px_#00D9A6]" />
            <Brain className="w-3 h-3 text-[#00D9A6]" />
            <span className="text-[#F1F5F9] font-bold">AI/ML</span>
          </div>

        </div>

      </div>
    </section>
  );
};
