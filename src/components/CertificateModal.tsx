import React from 'react';
import { X, Award, ShieldCheck, Calendar, CheckCircle2, ExternalLink, BookOpen, Trophy } from 'lucide-react';
import { Certificate } from '../types';

interface CertificateModalProps {
  certificate: Certificate | null;
  onClose: () => void;
}

export const CertificateModal: React.FC<CertificateModalProps> = ({ certificate, onClose }) => {
  if (!certificate) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 bg-black/85 backdrop-blur-md animate-in fade-in duration-200">
      <div className="relative w-full max-w-2xl bg-[#0F141C] border border-[#1E2638] rounded-2xl shadow-2xl overflow-hidden flex flex-col">
        
        {/* Top Header */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-[#1E2638] bg-[#080B10]">
          <div className="flex items-center gap-2 text-xs font-mono-code text-[#A3FF12]">
            <ShieldCheck className="w-4 h-4 text-[#A3FF12]" />
            <span className="font-semibold uppercase tracking-wider">Credential Verification Record</span>
          </div>

          <button
            onClick={onClose}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#151C26] transition-colors cursor-pointer"
            aria-label="Close credential modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Certificate Display Card */}
        <div className="p-6 sm:p-8 space-y-6 bg-gradient-to-b from-[#0F141C] to-[#080B10]">
          
          {/* Badge & Issuer */}
          <div className="flex items-start justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-2xl bg-[#080B10] border border-[#1E2638] flex items-center justify-center shadow-lg">
                {certificate.type === 'NPTEL' ? (
                  <Award className="w-8 h-8 text-[#A3FF12]" />
                ) : (
                  <Trophy className="w-8 h-8 text-[#00D9A6]" />
                )}
              </div>
              <div>
                <span className="text-xs font-mono-code text-[#A3FF12] uppercase tracking-wider block">
                  {certificate.type} CERTIFICATION
                </span>
                <h3 className="font-space text-xl font-bold text-[#F1F5F9]">
                  {certificate.title}
                </h3>
                <span className="text-xs text-[#94A3B8] font-sans">
                  Issued by {certificate.issuer}
                </span>
              </div>
            </div>
          </div>

          {/* Distinction Banner */}
          {certificate.score && (
            <div className="p-3.5 rounded-xl bg-[#151C26] border border-[#A3FF12]/40 flex items-center justify-between">
              <span className="text-xs font-mono-code text-[#94A3B8]">HONOR / SCORE:</span>
              <span className="font-space font-bold text-xs sm:text-sm text-[#A3FF12]">
                {certificate.score}
              </span>
            </div>
          )}

          {/* Narrative Summary */}
          <p className="text-sm text-[#94A3B8] leading-relaxed font-sans">
            {certificate.description}
          </p>

          {/* Curriculum & Evaluated Pillars */}
          <div className="space-y-3 pt-4 border-t border-[#1E2638]">
            <span className="text-xs font-mono-code text-[#00D9A6] uppercase tracking-wider block">
              Curriculum & Evaluated Pillars:
            </span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
              {certificate.topics.map((topic, i) => (
                <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-[#080B10] border border-[#1E2638] text-[#94A3B8]">
                  <CheckCircle2 className="w-3.5 h-3.5 text-[#A3FF12] shrink-0" />
                  <span>{topic}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Verification Metadata Box */}
          <div className="p-4 rounded-xl bg-[#080B10] border border-[#1E2638] space-y-2 text-xs font-mono-code">
            <div className="flex justify-between text-[#94A3B8]">
              <span>CREDENTIAL SERIAL:</span>
              <span className="text-[#F1F5F9]">{certificate.credentialId}</span>
            </div>
            <div className="flex justify-between text-[#94A3B8]">
              <span>ISSUANCE PERIOD:</span>
              <span className="text-[#F1F5F9]">{certificate.issueDate}</span>
            </div>
            <div className="flex justify-between text-[#94A3B8]">
              <span>RECIPIENT:</span>
              <span className="text-[#A3FF12]">Sumeet Hukkeri (REVA University)</span>
            </div>
          </div>

        </div>

        {/* Footer */}
        <div className="px-6 py-3 border-t border-[#1E2638] bg-[#080B10] flex justify-end">
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg bg-[#151C26] hover:bg-[#1E2638] text-xs font-space font-semibold text-[#F1F5F9] border border-[#1E2638] transition-colors cursor-pointer"
          >
            Close Record
          </button>
        </div>

      </div>
    </div>
  );
};
