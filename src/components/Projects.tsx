import React from 'react';
import { 
  Github, Play, UtensilsCrossed, 
  ShieldAlert, Cpu, ArrowUpRight, CodeXml, BookOpen 
} from 'lucide-react';
import { PROJECTS } from '../data/portfolioData';
import { Project } from '../types';

interface ProjectsProps {
  onOpenDemo: (project: Project) => void;
}

export const Projects: React.FC<ProjectsProps> = ({ onOpenDemo }) => {
  const getProjectIcon = (iconName: string) => {
    switch (iconName) {
      case 'BookOpen':
        return <BookOpen className="w-8 h-8 text-[#00D9A6]" />;
      case 'UtensilsCrossed':
        return <UtensilsCrossed className="w-8 h-8 text-[#A3FF12]" />;
      case 'ShieldAlert':
        return <ShieldAlert className="w-8 h-8 text-[#00D9A6]" />;
      case 'Cpu':
        return <Cpu className="w-8 h-8 text-[#A3FF12]" />;
      default:
        return <CodeXml className="w-8 h-8 text-[#A3FF12]" />;
    }
  };

  return (
    <section id="projects" className="relative py-24 border-t border-[#1E2638] bg-[#080B10]">
      {/* Background ambient lighting */}
      <div className="absolute top-1/3 right-0 w-96 h-96 bg-[#00D9A6]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="font-label-md text-[#A3FF12] title-hover-glow">
            // 04 · FEATURED WORK & ARTIFACTS
          </div>
          <h2 className="font-headline-lg text-[#F1F5F9] title-hover-glow">
            Featured Work
          </h2>
          <p className="font-body-md text-[#94A3B8] max-w-3xl">
            Four core engineering undertakings combining full-stack AI systems, responsive web architecture, machine learning hazard intelligence, and algorithmic optimization.
          </p>
        </div>

        {/* 3 Large Project Cards Stack (Spec: card-matrix, 1rem radius) */}
        <div className="space-y-12">
          {PROJECTS.map((project, index) => {
            const isEven = index % 2 === 1;

            return (
              <div
                key={project.id}
                className="card-matrix p-6 sm:p-8 lg:p-10 transition-all duration-300 relative overflow-hidden group"
              >
                {/* Spotlight top border line */}
                <div className="absolute inset-x-0 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#A3FF12]/30 to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                  
                  {/* Content Column */}
                  <div className={`lg:col-span-7 flex flex-col justify-between space-y-6 ${isEven ? 'lg:order-2' : 'lg:order-1'}`}>
                    
                    <div>
                      {/* Category & Badge */}
                      <div className="flex items-center gap-3 font-mono-code text-xs text-[#94A3B8] mb-3">
                        <span className="text-[#A3FF12] font-semibold">0{index + 1}.</span>
                        <span className="text-[#00D9A6]">{project.category}</span>
                        <span className="text-[#475569]">/</span>
                        <span>{project.imagePlaceholder.badge}</span>
                      </div>

                      {/* Title (Spec: headline-md) */}
                      <h3 className="font-headline-md text-[#F1F5F9] group-hover:text-[#A3FF12] transition-colors title-hover-glow">
                        {project.title}
                      </h3>

                      <p className="font-space text-sm font-medium text-[#00D9A6] mt-1 mb-4">
                        {project.subtitle}
                      </p>

                      {/* Description (Spec: body-md) */}
                      <p className="font-body-md text-[#94A3B8] leading-relaxed mb-6">
                        {project.description}
                      </p>

                      {/* Technical Highlights */}
                      <div className="space-y-2 mb-6">
                        {project.highlights.map((highlight, idx) => (
                          <div key={idx} className="flex items-start gap-2 font-body-sm text-[#94A3B8]">
                            <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] mt-1.5 shrink-0" />
                            <span>{highlight}</span>
                          </div>
                        ))}
                      </div>

                      {/* Metrics bar */}
                      {project.metrics && (
                        <div className="grid grid-cols-3 gap-3 py-3 px-4 bg-[#080B10] border border-[#1E2638] rounded-xl mb-6">
                          {project.metrics.map((metric, mIdx) => (
                            <div key={mIdx}>
                              <span className="font-label-sm text-[#475569] block">
                                {metric.label}
                              </span>
                              <span className="font-space font-bold text-xs sm:text-sm text-[#F1F5F9]">
                                {metric.value}
                              </span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Technology Tags (Spec: tech-badge) */}
                      <div className="flex flex-wrap gap-2 mb-6">
                        {project.technologies.map((tech) => (
                          <span
                            key={tech}
                            className="tech-badge"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons: Primary Kinetic & Ghost Surface */}
                    <div className="flex items-center gap-3 pt-4 border-t border-[#1E2638]">
                      <button
                        onClick={() => onOpenDemo(project)}
                        className="btn-primary-kinetic"
                      >
                        <Play className="w-3.5 h-3.5 fill-[#080B10]" />
                        <span>Interactive Demo</span>
                      </button>

                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-ghost-surface"
                      >
                        <Github className="w-4 h-4" />
                        <span>GitHub Repo</span>
                        <ArrowUpRight className="w-3.5 h-3.5" />
                      </a>
                    </div>

                  </div>

                  {/* Project Visual Image Placeholder Frame (Spec: 1rem radius) */}
                  <div className={`lg:col-span-5 ${isEven ? 'lg:order-1' : 'lg:order-2'}`}>
                    <div
                      onClick={() => onOpenDemo(project)}
                      className={`relative aspect-[16/11] rounded-xl bg-gradient-to-br ${project.imagePlaceholder.bgGradient} border border-[#1E2638] p-5 flex flex-col justify-between overflow-hidden cursor-pointer group-hover:border-[#A3FF12]/60 transition-all shadow-inner`}
                    >
                      {/* Window title bar mockup */}
                      <div className="flex items-center justify-between pb-3 border-b border-[#1E2638]/80 text-[11px] font-mono-code text-[#94A3B8]">
                        <div className="flex items-center gap-1.5">
                          <span className="w-2.5 h-2.5 rounded-full bg-rose-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-amber-500/80" />
                          <span className="w-2.5 h-2.5 rounded-full bg-emerald-500/80" />
                        </div>
                        <span className="text-[#F1F5F9] text-xs font-mono-code truncate max-w-[160px]">
                          {project.id}.view
                        </span>
                        <span className="text-[10px] text-[#A3FF12]">LIVE</span>
                      </div>

                      {/* Central Visual Showcase */}
                      {project.previewImage ? (
                        <div className="my-3 flex-1 rounded-lg overflow-hidden border border-[#1E2638] bg-[#080B10] relative">
                          <img
                            src={project.previewImage}
                            alt={`${project.title} preview`}
                            className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-500"
                          />
                        </div>
                      ) : (
                        <div className="my-auto py-6 flex flex-col items-center justify-center text-center">
                          <div className="w-16 h-16 rounded-2xl bg-[#080B10]/80 border border-[#1E2638] flex items-center justify-center mb-3 shadow-lg group-hover:scale-110 transition-transform">
                            {getProjectIcon(project.imagePlaceholder.icon)}
                          </div>
                          <span className="font-title-md text-[#F1F5F9] title-hover-glow">
                            {project.title.split('–')[0]}
                          </span>
                          <span className="font-mono-code text-xs text-[#94A3B8] mt-1">
                            Click to Launch Interactive Sandbox
                          </span>
                        </div>
                      )}

                      {/* Bottom preview footer */}
                      <div className="pt-3 border-t border-[#1E2638]/80 flex items-center justify-between text-[11px] font-mono-code text-[#94A3B8]">
                        <span>FRAMEWORK: {project.technologies[0]}</span>
                        <span className="text-[#A3FF12] flex items-center gap-1 group-hover:underline">
                          Inspect <ArrowUpRight className="w-3 h-3" />
                        </span>
                      </div>

                      {/* Hover overlay button */}
                      <div className="absolute inset-0 bg-[#080B10]/60 opacity-0 group-hover:opacity-100 backdrop-blur-[2px] flex items-center justify-center transition-opacity">
                        <div className="btn-primary-kinetic">
                          <Play className="w-3.5 h-3.5 fill-[#080B10]" />
                          Launch Sandbox
                        </div>
                      </div>

                    </div>
                  </div>

                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
};
