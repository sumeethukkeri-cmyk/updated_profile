import React from 'react';
import { GraduationCap, Code, Brain, MapPin, Calendar, BookOpen, Terminal, CheckCircle2 } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const About: React.FC = () => {
  return (
    <section id="about" className="relative py-24 border-t border-[#1E2638] bg-[#080B10]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="font-label-md text-[#A3FF12] title-hover-glow">
            // 02 · PROFILE & DISCIPLINE
          </div>
          <h2 className="font-headline-lg text-[#F1F5F9] title-hover-glow">
            Beyond the Code
          </h2>
          <p className="font-body-md text-[#94A3B8] max-w-3xl">
            Engineering isn't merely typing syntax—it's decomposing complex phenomena into elegant, deterministic logic.
          </p>
        </div>

        {/* Narrative Biography Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start mb-16">
          
          <div className="lg:col-span-8 card-matrix p-6 sm:p-8 space-y-6 relative overflow-hidden">
            <div className="flex items-center gap-3 pb-4 border-b border-[#1E2638] font-mono-code text-xs text-[#94A3B8]">
              <span className="w-2 h-2 rounded-full bg-[#00D9A6]" />
              <span className="text-[#F1F5F9] font-medium">ORIGIN & METHODOLOGY</span>
              <span className="text-[#475569]">/</span>
              <span>BENGALURU, INDIA</span>
            </div>

            <p className="font-body-lg text-[#F1F5F9] leading-relaxed">
              I am <span className="text-[#A3FF12] font-semibold">Sumeet Hukkeri</span>, an Artificial Intelligence and Machine Learning undergraduate at <span className="text-[#F1F5F9] font-medium underline decoration-[#1E2638] underline-offset-4">REVA University</span> in Bengaluru. Currently in my second year, I balance rigorous academic principles with active product development.
            </p>

            <p className="font-body-md text-[#94A3B8] leading-relaxed">
              My engineering interests span <span className="text-[#F1F5F9]">software engineering, modern web development, competitive programming, and machine learning</span>. I believe the most potent engineers are those who understand algorithmic time-space complexities just as deeply as they understand user-facing interface polish and data pipelines.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-4 border-t border-[#1E2638]/80 text-xs font-mono-code text-[#94A3B8]">
              <div className="flex items-center gap-2.5">
                <MapPin className="w-4 h-4 text-[#A3FF12]" />
                <span>Base: Bengaluru, Karnataka</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Calendar className="w-4 h-4 text-[#00D9A6]" />
                <span>Graduation: 2027</span>
              </div>
              <div className="flex items-center gap-2.5">
                <BookOpen className="w-4 h-4 text-[#A3FF12]" />
                <span>Specialization: AIML</span>
              </div>
              <div className="flex items-center gap-2.5">
                <Terminal className="w-4 h-4 text-[#00D9A6]" />
                <span>Core Rigor: C++ & Python</span>
              </div>
            </div>
          </div>

          {/* Quick Telemetry Cards */}
          <div className="lg:col-span-4 space-y-4">
            <div className="card-matrix p-5">
              <span className="font-label-sm text-[#94A3B8] block mb-1">
                Current Status
              </span>
              <div className="font-title-md text-[#F1F5F9] flex items-center gap-2">
                2nd Year B.Tech
                <span className="tech-badge text-[#A3FF12] border-[#A3FF12]/30">
                  AIML
                </span>
              </div>
              <p className="font-body-sm text-[#94A3B8] mt-2">
                REVA University School of Computing & Information Technology.
              </p>
            </div>

            <div className="card-matrix p-5">
              <span className="font-label-sm text-[#94A3B8] block mb-1">
                Competitive Track
              </span>
              <div className="font-title-md text-[#F1F5F9] flex items-center gap-2">
                1420 Specialist
                <span className="tech-badge text-[#00D9A6] border-[#00D9A6]/30">
                  Codeforces
                </span>
              </div>
              <p className="font-body-sm text-[#94A3B8] mt-2">
                320+ problems solved across data structures & graph algorithms.
              </p>
            </div>

            <div className="card-matrix p-5">
              <span className="font-label-sm text-[#94A3B8] block mb-1">
                Core Mindset
              </span>
              <div className="font-title-md text-[#F1F5F9]">
                Zero-Fluff Engineering
              </div>
              <p className="font-body-sm text-[#94A3B8] mt-2">
                Prioritizing clean architecture, measurable throughput, and deterministic logic.
              </p>
            </div>
          </div>

        </div>

        {/* Three Specific Information Cards (Spec: Card Container 1rem radius, headline-sm header) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Card 1: Education */}
          <div className="card-matrix p-6 flex flex-col justify-between group">
            <div>
              <div className="w-11 h-11 rounded-lg bg-[#151C26] border border-[#1E2638] flex items-center justify-center mb-5 group-hover:border-[#A3FF12] transition-colors">
                <GraduationCap className="w-5 h-5 text-[#A3FF12]" />
              </div>
              
              <div className="font-label-sm text-[#A3FF12] mb-1.5">
                ACADEMIC FOUNDATION
              </div>
              
              <h3 className="font-headline-sm text-[#F1F5F9] mb-3 title-hover-glow">
                Education: B.Tech AIML
              </h3>
              
              <p className="font-body-sm text-[#94A3B8] leading-relaxed mb-6">
                Pursuing Bachelor of Technology in Artificial Intelligence & Machine Learning at <strong className="text-[#F1F5F9]">REVA University, Bengaluru</strong> (2023–2027).
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#1E2638] text-xs font-sans">
              <div className="flex items-start gap-2 text-[#94A3B8]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A3FF12] shrink-0 mt-0.5" />
                <span>Data Structures, Algorithms & Asymptotics</span>
              </div>
              <div className="flex items-start gap-2 text-[#94A3B8]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A3FF12] shrink-0 mt-0.5" />
                <span>Object-Oriented Programming & DBMS</span>
              </div>
              <div className="flex items-start gap-2 text-[#94A3B8]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A3FF12] shrink-0 mt-0.5" />
                <span>Linear Algebra, Calculus & AI Probability</span>
              </div>
            </div>
          </div>

          {/* Card 2: Focus */}
          <div className="card-matrix p-6 flex flex-col justify-between group">
            <div>
              <div className="w-11 h-11 rounded-lg bg-[#151C26] border border-[#1E2638] flex items-center justify-center mb-5 group-hover:border-[#00D9A6] transition-colors">
                <Code className="w-5 h-5 text-[#00D9A6]" />
              </div>
              
              <div className="font-label-sm text-[#00D9A6] mb-1.5">
                APPLICATION CRAFT
              </div>
              
              <h3 className="font-headline-sm text-[#F1F5F9] mb-3 title-hover-glow">
                Focus: Software Development
              </h3>
              
              <p className="font-body-sm text-[#94A3B8] leading-relaxed mb-6">
                Passionate about constructing robust, performant web applications with responsive design systems, modular state patterns, and clean architecture.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#1E2638] text-xs font-sans">
              <div className="flex items-start gap-2 text-[#94A3B8]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00D9A6] shrink-0 mt-0.5" />
                <span>Modern Frontend: HTML5, CSS3, JavaScript</span>
              </div>
              <div className="flex items-start gap-2 text-[#94A3B8]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00D9A6] shrink-0 mt-0.5" />
                <span>Responsive & Accessible Mobile-First Layouts</span>
              </div>
              <div className="flex items-start gap-2 text-[#94A3B8]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#00D9A6] shrink-0 mt-0.5" />
                <span>Version Control, Modular Components, Git Workflows</span>
              </div>
            </div>
          </div>

          {/* Card 3: Interests */}
          <div className="card-matrix p-6 flex flex-col justify-between group">
            <div>
              <div className="w-11 h-11 rounded-lg bg-[#151C26] border border-[#1E2638] flex items-center justify-center mb-5 group-hover:border-[#A3FF12] transition-colors">
                <Brain className="w-5 h-5 text-[#A3FF12]" />
              </div>
              
              <div className="font-label-sm text-[#A3FF12] mb-1.5">
                COMPUTATIONAL RIGOR
              </div>
              
              <h3 className="font-headline-sm text-[#F1F5F9] mb-3 title-hover-glow">
                Interests: AI/ML & Problem Solving
              </h3>
              
              <p className="font-body-sm text-[#94A3B8] leading-relaxed mb-6">
                Fascinated by predictive modeling, exploratory data analysis, and competitive algorithms that turn mathematical theory into practical computational leverage.
              </p>
            </div>

            <div className="space-y-2 pt-4 border-t border-[#1E2638] text-xs font-sans">
              <div className="flex items-start gap-2 text-[#94A3B8]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A3FF12] shrink-0 mt-0.5" />
                <span>Predictive ML: Scikit-learn, Pandas, NumPy</span>
              </div>
              <div className="flex items-start gap-2 text-[#94A3B8]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A3FF12] shrink-0 mt-0.5" />
                <span>Geospatial Risk Analysis & Data Visualization</span>
              </div>
              <div className="flex items-start gap-2 text-[#94A3B8]">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A3FF12] shrink-0 mt-0.5" />
                <span>Competitive Coding: Graph Theory & DP in C++</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
