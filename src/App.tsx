import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { About } from './components/About';
import { Skills } from './components/Skills';
import { Projects } from './components/Projects';
import { Achievements } from './components/Achievements';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { ResumeModal } from './components/ResumeModal';
import { ProjectDemoModal } from './components/ProjectDemoModal';
import { CertificateModal } from './components/CertificateModal';
import { CursorGlow } from './components/CursorGlow';
import { Project, Certificate } from './types';

export default function App() {
  const [resumeOpen, setResumeOpen] = useState(false);
  const [activeDemoProject, setActiveDemoProject] = useState<Project | null>(null);
  const [activeCertificate, setActiveCertificate] = useState<Certificate | null>(null);

  return (
    <div className="min-h-screen bg-[#080B10] text-[#e1e2ea] font-sans selection:bg-[#A3FF12] selection:text-[#080B10] relative">
      {/* Dynamic Cursor Spotlight & Region Glow */}
      <CursorGlow />
      
      {/* Sticky Navigation Bar */}
      <Navbar onOpenResume={() => setResumeOpen(true)} />

      {/* Main Content Flow */}
      <main className="relative z-10">
        {/* Screen 1: Home / Hero */}
        <Hero onOpenResume={() => setResumeOpen(true)} />

        {/* Screen 2: About Me */}
        <About />

        {/* Screen 3: Skills */}
        <Skills />

        {/* Screen 4: Projects */}
        <Projects onOpenDemo={(project) => setActiveDemoProject(project)} />

        {/* Screen 5: Achievements */}
        <Achievements onOpenCertificate={(cert) => setActiveCertificate(cert)} />

        {/* Screen 6: Contact */}
        <Contact />
      </main>

      {/* Screen 8: Footer */}
      <Footer />

      {/* Modals & Interactive Overlays */}
      <ResumeModal
        isOpen={resumeOpen}
        onClose={() => setResumeOpen(false)}
      />

      <ProjectDemoModal
        project={activeDemoProject}
        onClose={() => setActiveDemoProject(null)}
      />

      <CertificateModal
        certificate={activeCertificate}
        onClose={() => setActiveCertificate(null)}
      />

    </div>
  );
}
