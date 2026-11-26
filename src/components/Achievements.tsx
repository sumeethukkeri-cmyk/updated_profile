import React from 'react';
import { Award, Calendar, ShieldCheck, CheckCircle, ExternalLink, Trophy } from 'lucide-react';
import { CERTIFICATES } from '../data/portfolioData';
import { Certificate } from '../types';

interface AchievementsProps {
  onOpenCertificate: (cert: Certificate) => void;
}

export const Achievements: React.FC<AchievementsProps> = ({ onOpenCertificate }) => {
  return (
    <section id="achievements" className="relative py-24 border-t border-[#1E2638] bg-[#080B10]">
      {/* Background glow */}
      <div className="absolute top-1/2 left-1/4 w-72 h-72 bg-[#A3FF12]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="font-label-md text-[#00D9A6] title-hover-glow">
            // 05 · CERTIFICATES & RECOGNITION
          </div>
          <h2 className="font-headline-lg text-[#F1F5F9] title-hover-glow">
            Certifications & Milestones
          </h2>
          <p className="font-body-md text-[#94A3B8] max-w-3xl">
            Formal verifications of algorithmic rigor and fast-paced collaborative innovation.
          </p>
        </div>

        {/* Certificate Cards Grid (Spec: card-matrix, 1rem radius) */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {CERTIFICATES.map((cert) => {
            const isNPTEL = cert.type === 'NPTEL';

            return (
              <div
                key={cert.id}
                className="card-matrix p-6 sm:p-8 flex flex-col justify-between group relative overflow-hidden"
              >
                {/* Top border highlight */}
                <div className={`absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r ${
                  isNPTEL ? 'from-[#A3FF12] to-[#00D9A6]' : 'from-[#00D9A6] to-[#A3FF12]'
                }`} />

                <div>
                  {/* Top Bar: Issuer & Type Badge */}
                  <div className="flex items-start justify-between gap-4 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-12 h-12 rounded-xl bg-[#080B10] border border-[#1E2638] flex items-center justify-center shrink-0 group-hover:border-[#A3FF12]/50 transition-colors">
                        {isNPTEL ? (
                          <Award className="w-6 h-6 text-[#A3FF12]" />
                        ) : (
                          <Trophy className="w-6 h-6 text-[#00D9A6]" />
                        )}
                      </div>
                      <div>
                        <span className="font-label-sm text-[#A3FF12] block">
                          {cert.type} VERIFIED
                        </span>
                        <span className="font-body-sm text-[#94A3B8]">
                          {cert.issuer}
                        </span>
                      </div>
                    </div>

                    <span className="tech-badge flex items-center gap-1.5 shrink-0">
                      <Calendar className="w-3 h-3 text-[#00D9A6]" />
                      {cert.issueDate}
                    </span>
                  </div>

                  {/* Title */}
                  <h3 className="font-headline-sm text-[#F1F5F9] mb-2 group-hover:text-[#A3FF12] transition-colors title-hover-glow">
                    {cert.title}
                  </h3>

                  {/* Score / Distinction */}
                  {cert.score && (
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-lg bg-[#080B10] border border-[#1E2638] text-xs font-mono-code text-[#00D9A6] mb-4">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#A3FF12]" />
                      <span>{cert.score}</span>
                    </div>
                  )}

                  {/* Description */}
                  <p className="font-body-sm text-[#94A3B8] leading-relaxed mb-6">
                    {cert.description}
                  </p>

                  {/* Key Competencies Mastered */}
                  <div className="space-y-2 mb-6">
                    <span className="font-label-sm text-[#475569] block">
                      Core Topics Assessed:
                    </span>
                    <div className="space-y-1.5">
                      {cert.topics.map((topic, i) => (
                        <div key={i} className="flex items-center gap-2 font-body-sm text-[#94A3B8]">
                          <CheckCircle className="w-3.5 h-3.5 text-[#A3FF12] shrink-0" />
                          <span>{topic}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Footer: Credential ID + Modal Preview Action */}
                <div className="pt-4 border-t border-[#1E2638] flex items-center justify-between gap-4">
                  <div className="font-mono-code text-xs text-[#475569] truncate">
                    ID: {cert.credentialId}
                  </div>

                  <button
                    onClick={() => onOpenCertificate(cert)}
                    className="btn-ghost-surface !h-[34px] !px-3.5 !text-xs shrink-0"
                  >
                    <span>View Credential</span>
                    <ExternalLink className="w-3.5 h-3.5" />
                  </button>
                </div>

              </div>
            );
          })}
        </div>

        {/* Academic Excellence Sub-bar */}
        <div className="mt-8 p-5 rounded-xl bg-[#0F141C] border border-[#1E2638] flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono-code text-[#94A3B8]">
          <div className="flex items-center gap-3">
            <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12] shadow-[0_0_6px_#A3FF12]" />
            <span>INSTITUTION: REVA University · School of Computing & Information Technology</span>
          </div>
          <span className="text-[#00D9A6]">Consistent Academic Performance & Active Club Contributor</span>
        </div>

      </div>
    </section>
  );
};
