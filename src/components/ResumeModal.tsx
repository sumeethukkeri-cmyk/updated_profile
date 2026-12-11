import React, { useState } from 'react';
import { X, Download, Printer, Copy, Check, FileText, ExternalLink, GraduationCap, Briefcase, Award, Code, MapPin, Mail, Github, Linkedin } from 'lucide-react';
import { PERSONAL_INFO, PROJECTS, SKILLS_DATA, CERTIFICATES, CODEFORCES_DATA } from '../data/portfolioData';

interface ResumeModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const ResumeModal: React.FC<ResumeModalProps> = ({ isOpen, onClose }) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const handleCopyResumeText = () => {
    const text = `
SUMEET HUKKERI
AI/ML Student | Developer | Problem Solver
Bengaluru, Karnataka, India | sumeethukkeri@gmail.com
GitHub: ${PERSONAL_INFO.github} | LinkedIn: ${PERSONAL_INFO.linkedin}

EDUCATION
REVA University, Bengaluru, Karnataka
Bachelor of Technology (B.Tech) in Artificial Intelligence & Machine Learning
Duration: 2023 - 2027 | 2nd Year Undergraduate
Relevant Coursework: Data Structures & Algorithms, Object-Oriented Programming, Database Management Systems, Machine Learning Fundamentals, Linear Algebra & Probability for AI.

TECHNICAL SKILLS
- Languages: C++, Python, JavaScript (ES6+), SQL
- Frontend: HTML5, CSS3, Responsive Design, Flexbox, CSS Grid
- AI/ML & Data: NumPy, Pandas, Matplotlib, Scikit-learn, Folium GIS
- Databases: MySQL, Relational Database Design
- Computer Science: DSA (Arrays, Trees, Graphs, DP), OOP, DBMS
- Developer Tools: Git, GitHub, VS Code, Linux/Bash, Streamlit

FEATURED PROJECTS
1. SmartLib AI (BookLens) – Smart Library Management System
   Tech: React 18, TypeScript, Tailwind CSS 4, FastAPI, PostgreSQL, EasyOCR, OpenCV, PyTorch, Scikit-learn, Docker
   - Built a 3-tier AI library platform with Admin verification & BookLens Student Portal on React + FastAPI + Supabase PostgreSQL.
   - Engineered a 6-stage OpenCV + EasyOCR + TF-IDF/Logistic Regression pipeline deployed via Docker on Google Cloud Run.

2. FoodHub – Food Ordering Website
   Tech: HTML5, CSS3, JavaScript
   - Designed a responsive multi-category food ordering interface with semantic markup and CSS3 layout techniques.
   - Built dynamic cart calculation and interactive meal selection states with sub-second page performance.

3. AI-Based Road Risk Analysis
   Tech: Python, Pandas, NumPy, Scikit-learn, Streamlit, Folium
   - Trained machine learning classification algorithms to predict segment-level road accident risks using multi-factor telemetry.
   - Visualized dynamic geospatial risk heatmaps on interactive Folium map layers embedded into a Streamlit dashboard.

4. Competitive Programming Journey
   Tech: C++, DSA, Algorithms, STL
   - Solved 320+ algorithmic challenges on Codeforces and LeetCode covering Dynamic Programming, Graph Theory, and Greedy heuristics.
   - Attained Codeforces Specialist rating (1420) through rigorous time-complexity optimization.

CERTIFICATIONS & ACHIEVEMENTS
- NPTEL Elite Certification: Data Structures and Algorithms in Python (IIT Madras / NPTEL)
- Hackathon Finalist Certificate: REVA University Annual TechFest & Innovation Marathon
- Codeforces Specialist: Rating 1420 (Peak 1465), 320+ Problems Solved
    `.trim();

    navigator.clipboard.writeText(text);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleDownloadText = () => {
    const text = `SUMEET HUKKERI - RESUME\nEmail: ${PERSONAL_INFO.email}\nGitHub: ${PERSONAL_INFO.github}\nLinkedIn: ${PERSONAL_INFO.linkedin}\n\nEDUCATION: REVA University, B.Tech AIML (2023-2027)\nSKILLS: C++, Python, HTML/CSS, JS, SQL, MySQL, NumPy, Pandas, Scikit-learn, DSA, OOP, DBMS, Git\nPROJECTS: SmartLib AI (BookLens), FoodHub, AI-Based Road Risk Analysis, Competitive Programming in C++\nACHIEVEMENTS: NPTEL Elite in Python DSA, Codeforces Specialist (1420)`;
    const blob = new Blob([text], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = 'Sumeet_Hukkeri_Resume.txt';
    link.click();
    URL.revokeObjectURL(url);
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/80 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-4xl max-h-[92vh] bg-[#0F141C] border border-[#1E2638] rounded-2xl shadow-2xl flex flex-col overflow-hidden">
        
        {/* Modal Top Control Bar */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E2638] bg-[#080B10]">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#A3FF12]">
            <FileText className="w-4 h-4" />
            <span className="font-semibold uppercase tracking-wider">Curriculum Vitae · Sumeet Hukkeri</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopyResumeText}
              className="px-3 py-1.5 rounded-lg bg-[#151C26] hover:bg-[#1E2638] text-xs font-mono-code text-[#94A3B8] hover:text-[#A3FF12] border border-[#1E2638] flex items-center gap-1.5 transition-colors cursor-pointer"
              title="Copy plain text"
            >
              {copied ? <Check className="w-3.5 h-3.5 text-[#A3FF12]" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copied ? 'Copied' : 'Copy Text'}</span>
            </button>

            <button
              onClick={handleDownloadText}
              className="px-3 py-1.5 rounded-lg bg-[#A3FF12] text-[#080B10] font-space font-semibold text-xs flex items-center gap-1.5 hover:bg-[#b2ff33] transition-colors cursor-pointer"
              title="Download text file"
            >
              <Download className="w-3.5 h-3.5" />
              <span>Download</span>
            </button>

            <button
              onClick={onClose}
              className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#151C26] transition-colors cursor-pointer ml-2"
              aria-label="Close modal"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Formatted Printable Resume Content */}
        <div className="flex-1 overflow-y-auto p-6 sm:p-10 space-y-8 font-sans text-[#e1e2ea] bg-[#0B0E13]">
          
          {/* Resume Header */}
          <div className="border-b border-[#1E2638] pb-6">
            <div className="flex flex-col sm:flex-row sm:items-baseline justify-between gap-2">
              <h1 className="font-space text-3xl font-bold tracking-tight text-[#F1F5F9]">
                Sumeet Hukkeri
              </h1>
              <span className="text-xs font-mono-code text-[#A3FF12] uppercase tracking-wider">
                B.Tech AIML Undergraduate
              </span>
            </div>

            <p className="text-sm text-[#94A3B8] font-space mt-1">
              AI/ML Student | Developer | Problem Solver
            </p>

            <div className="flex flex-wrap items-center gap-4 text-xs font-mono-code text-[#94A3B8] mt-3">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#A3FF12]" />
                Bengaluru, Karnataka, India
              </span>
              <span>·</span>
              <a href={`mailto:${PERSONAL_INFO.email}`} className="flex items-center gap-1.5 hover:text-[#A3FF12]">
                <Mail className="w-3.5 h-3.5 text-[#A3FF12]" />
                {PERSONAL_INFO.email}
              </a>
              <span>·</span>
              <a href={PERSONAL_INFO.github} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#00D9A6]">
                <Github className="w-3.5 h-3.5 text-[#00D9A6]" />
                GitHub
              </a>
              <span>·</span>
              <a href={PERSONAL_INFO.linkedin} target="_blank" rel="noreferrer" className="flex items-center gap-1.5 hover:text-[#00D9A6]">
                <Linkedin className="w-3.5 h-3.5 text-[#00D9A6]" />
                LinkedIn
              </a>
            </div>
          </div>

          {/* Education Section */}
          <div className="space-y-3">
            <h2 className="font-space font-bold text-sm text-[#A3FF12] uppercase tracking-wider flex items-center gap-2">
              <GraduationCap className="w-4 h-4" />
              Education
            </h2>
            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638]">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                <div>
                  <h3 className="font-space font-bold text-sm text-[#F1F5F9]">
                    REVA University
                  </h3>
                  <p className="text-xs text-[#00D9A6] font-mono-code">
                    Bachelor of Technology in Artificial Intelligence & Machine Learning
                  </p>
                </div>
                <span className="text-xs font-mono-code text-[#94A3B8] mt-1 sm:mt-0">
                  2023 – 2027 · Bengaluru, India
                </span>
              </div>
              <p className="text-xs text-[#94A3B8] mt-2 font-sans">
                Key Coursework: Data Structures & Algorithms, Object-Oriented Programming (C++/Python), Database Management Systems (SQL), Linear Algebra, Probability and Statistics for AI.
              </p>
            </div>
          </div>

          {/* Technical Skills Section */}
          <div className="space-y-3">
            <h2 className="font-space font-bold text-sm text-[#A3FF12] uppercase tracking-wider flex items-center gap-2">
              <Code className="w-4 h-4" />
              Technical Arsenal
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
              <div className="p-3 rounded-lg bg-[#0F141C] border border-[#1E2638]">
                <span className="font-mono-code text-[#00D9A6] block mb-1">PROGRAMMING & DSA</span>
                <span className="text-[#F1F5F9]">C++ (STL, Templates), Python (ML scripting, Automation)</span>
              </div>
              <div className="p-3 rounded-lg bg-[#0F141C] border border-[#1E2638]">
                <span className="font-mono-code text-[#00D9A6] block mb-1">FRONTEND ARCHITECTURE</span>
                <span className="text-[#F1F5F9]">HTML5, CSS3 (Flexbox/Grid), JavaScript (ES6+), React</span>
              </div>
              <div className="p-3 rounded-lg bg-[#0F141C] border border-[#1E2638]">
                <span className="font-mono-code text-[#00D9A6] block mb-1">AI / ML & DATA ANALYTICS</span>
                <span className="text-[#F1F5F9]">NumPy, Pandas, Matplotlib, Scikit-learn, Folium GIS, Streamlit</span>
              </div>
              <div className="p-3 rounded-lg bg-[#0F141C] border border-[#1E2638]">
                <span className="font-mono-code text-[#00D9A6] block mb-1">DATABASES & CS CORE</span>
                <span className="text-[#F1F5F9]">SQL, MySQL, OOP, DBMS, Git, GitHub, VS Code</span>
              </div>
            </div>
          </div>

          {/* Featured Projects */}
          <div className="space-y-4">
            <h2 className="font-space font-bold text-sm text-[#A3FF12] uppercase tracking-wider flex items-center gap-2">
              <Briefcase className="w-4 h-4" />
              Featured Projects
            </h2>

            {PROJECTS.map((proj) => (
              <div key={proj.id} className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-2">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between">
                  <h3 className="font-space font-bold text-sm text-[#F1F5F9]">
                    {proj.title}
                  </h3>
                  <span className="text-xs font-mono-code text-[#00D9A6]">
                    {proj.technologies.slice(0, 4).join(', ')}
                  </span>
                </div>
                <p className="text-xs text-[#94A3B8]">
                  {proj.description}
                </p>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {proj.highlights.map((h, i) => (
                    <div key={i} className="text-[11px] text-[#94A3B8] flex items-center gap-1.5 w-full">
                      <span className="w-1 h-1 rounded-full bg-[#A3FF12]" />
                      <span>{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Certifications & Milestones */}
          <div className="space-y-3">
            <h2 className="font-space font-bold text-sm text-[#A3FF12] uppercase tracking-wider flex items-center gap-2">
              <Award className="w-4 h-4" />
              Certifications & Competitive Milestones
            </h2>
            <div className="p-4 rounded-xl bg-[#0F141C] border border-[#1E2638] space-y-2 text-xs">
              <div className="flex justify-between items-baseline">
                <strong className="text-[#F1F5F9]">NPTEL Elite Certificate: Data Structures and Algorithms in Python</strong>
                <span className="text-[#A3FF12] font-mono-code">IIT Madras / NPTEL</span>
              </div>
              <div className="flex justify-between items-baseline">
                <strong className="text-[#F1F5F9]">Hackathon Participation & Innovation Commendation</strong>
                <span className="text-[#00D9A6] font-mono-code">REVA TechFest</span>
              </div>
              <div className="flex justify-between items-baseline">
                <strong className="text-[#F1F5F9]">Codeforces Specialist (Rating 1420)</strong>
                <span className="text-[#94A3B8] font-mono-code">320+ Algorithmic Problems Solved</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </div>
  );
};
