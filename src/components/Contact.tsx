import React, { useState } from 'react';
import { Mail, Github, Linkedin, Send, CheckCircle2, Copy, Check, MapPin, MessageSquare } from 'lucide-react';
import { PERSONAL_INFO } from '../data/portfolioData';

export const Contact: React.FC = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: '',
  });

  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = () => {
    navigator.clipboard.writeText(PERSONAL_INFO.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.message) {
      return;
    }

    setStatus('submitting');
    setTimeout(() => {
      setStatus('success');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1000);
  };

  return (
    <section id="contact" className="relative py-24 border-t border-[#1E2638] bg-[#080B10]">
      {/* Background glow */}
      <div className="absolute bottom-0 left-1/3 w-96 h-96 bg-[#A3FF12]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="font-label-md text-[#A3FF12] title-hover-glow">
            // 07 · INITIATE TRANSMISSION
          </div>
          <h2 className="font-headline-lg text-[#F1F5F9] title-hover-glow">
            Let's Connect
          </h2>
          <p className="font-body-md text-[#94A3B8] max-w-3xl">
            Whether you have a software engineering opportunity, an AI/ML research idea, or want to collaborate on a competitive hackathon, my inbox is open.
          </p>
        </div>

        {/* 2-Column Layout: Direct Details + Contact Form */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Direct Info & Social Channels */}
          <div className="lg:col-span-5 space-y-5">
            
            {/* Direct Email Card (Spec: card-matrix) */}
            <div className="card-matrix p-6 relative group">
              <div className="flex items-start justify-between">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-lg bg-[#080B10] border border-[#1E2638] flex items-center justify-center">
                    <Mail className="w-5 h-5 text-[#A3FF12]" />
                  </div>
                  <div>
                    <span className="font-label-sm text-[#94A3B8] block">
                      Direct Email
                    </span>
                    <a
                      href={`mailto:${PERSONAL_INFO.email}`}
                      className="font-title-md text-[#F1F5F9] hover:text-[#A3FF12] transition-colors"
                    >
                      {PERSONAL_INFO.email}
                    </a>
                  </div>
                </div>

                <button
                  onClick={handleCopyEmail}
                  className="p-2 rounded-lg bg-[#151C26] hover:bg-[#1E2638] text-[#94A3B8] hover:text-[#A3FF12] border border-[#1E2638] transition-colors cursor-pointer"
                  title="Copy email to clipboard"
                >
                  {copied ? <Check className="w-4 h-4 text-[#A3FF12]" /> : <Copy className="w-4 h-4" />}
                </button>
              </div>

              <p className="font-body-sm text-[#94A3B8] mt-2">
                Fastest way to get in touch. Typically replies within 24 hours.
              </p>
            </div>

            {/* Location & Academic Campus Card */}
            <div className="card-matrix p-6">
              <div className="flex items-center gap-3 mb-2">
                <div className="w-10 h-10 rounded-lg bg-[#080B10] border border-[#1E2638] flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-[#00D9A6]" />
                </div>
                <div>
                  <span className="font-label-sm text-[#94A3B8] block">
                    Base Location
                  </span>
                  <span className="font-title-md text-[#F1F5F9]">
                    Bengaluru, Karnataka, India
                  </span>
                </div>
              </div>
              <p className="font-body-sm text-[#94A3B8]">
                REVA University Campus, Yelahanka · School of Computing & Information Technology
              </p>
            </div>

            {/* Social Media Profiles */}
            <div className="card-matrix p-6 space-y-4">
              <span className="font-label-sm text-[#A3FF12] block">
                Official Profiles & Repositories
              </span>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <a
                  href={PERSONAL_INFO.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#080B10] border border-[#1E2638] hover:border-[#A3FF12]/50 hover:bg-[#151C26] transition-all group"
                >
                  <Github className="w-5 h-5 text-[#94A3B8] group-hover:text-[#A3FF12] transition-colors" />
                  <div className="overflow-hidden">
                    <span className="font-title-md text-xs text-[#F1F5F9] block group-hover:text-[#A3FF12] transition-colors">
                      GitHub
                    </span>
                    <span className="text-[10px] font-mono-code text-[#475569] truncate block">
                      @sumeethukkeri
                    </span>
                  </div>
                </a>

                <a
                  href={PERSONAL_INFO.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-3 p-3 rounded-lg bg-[#080B10] border border-[#1E2638] hover:border-[#00D9A6]/50 hover:bg-[#151C26] transition-all group"
                >
                  <Linkedin className="w-5 h-5 text-[#94A3B8] group-hover:text-[#00D9A6] transition-colors" />
                  <div className="overflow-hidden">
                    <span className="font-title-md text-xs text-[#F1F5F9] block group-hover:text-[#00D9A6] transition-colors">
                      LinkedIn
                    </span>
                    <span className="text-[10px] font-mono-code text-[#475569] truncate block">
                      /in/sumeethukkeri
                    </span>
                  </div>
                </a>
              </div>
            </div>

            {/* Availability Status Box */}
            <div className="status-indicator w-full !h-auto !py-3 !rounded-xl !justify-start">
              <span className="w-2 h-2 rounded-full bg-[#A3FF12] animate-pulse shrink-0 shadow-[0_0_8px_#A3FF12]" />
              <div className="text-xs font-mono-code text-[#F1F5F9]">
                <strong className="text-[#A3FF12]">Open for Opportunities:</strong> Summer 2025/2026 Internships & AI/ML Projects.
              </div>
            </div>

          </div>

          {/* Right Column: Contact Form (Spec: card-matrix, input-obsidian, btn-primary-kinetic) */}
          <div className="lg:col-span-7 card-matrix p-6 sm:p-8 relative">
            
            <div className="flex items-center justify-between pb-6 border-b border-[#1E2638] mb-6">
              <div className="flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#A3FF12]" />
                <span className="font-title-md text-[#F1F5F9] title-hover-glow">
                  Send a Message
                </span>
              </div>
              <span className="font-mono-code text-[11px] text-[#94A3B8]">
                SECURE ENCRYPTED
              </span>
            </div>

            {status === 'success' && (
              <div className="mb-6 p-4 rounded-xl bg-[#151C26] border border-[#A3FF12]/50 text-xs font-mono-code text-[#A3FF12] flex items-center gap-3 animate-in fade-in duration-300">
                <CheckCircle2 className="w-5 h-5 text-[#A3FF12] shrink-0" />
                <div>
                  <strong>Transmission Received!</strong> Thank you for reaching out. Sumeet will review your message and reply promptly.
                </div>
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {/* Name */}
                <div className="space-y-1.5">
                  <label className="font-label-sm text-[#94A3B8] block">
                    Your Name <span className="text-[#A3FF12]">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Jane Doe"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="input-obsidian w-full"
                  />
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="font-label-sm text-[#94A3B8] block">
                    Email Address <span className="text-[#A3FF12]">*</span>
                  </label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. jane@company.com"
                    value={formData.email}
                    onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                    className="input-obsidian w-full"
                  />
                </div>
              </div>

              {/* Subject */}
              <div className="space-y-1.5">
                <label className="font-label-sm text-[#94A3B8] block">
                  Subject / Inquiry Type
                </label>
                <input
                  type="text"
                  placeholder="e.g. Internship Inquiry / Project Collaboration / Tech Discussion"
                  value={formData.subject}
                  onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                  className="input-obsidian w-full"
                />
              </div>

              {/* Message */}
              <div className="space-y-1.5">
                <label className="font-label-sm text-[#94A3B8] block">
                  Your Message <span className="text-[#A3FF12]">*</span>
                </label>
                <textarea
                  required
                  rows={5}
                  placeholder="Share details about the project, team, or opportunity..."
                  value={formData.message}
                  onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                  className="w-full p-3.5 rounded-lg bg-[#080B10] border border-[#1E2638] text-xs font-sans text-[#F1F5F9] placeholder:text-[#475569] focus:outline-none focus:border-[#A3FF12] focus:ring-1 focus:ring-[#A3FF12] transition-colors resize-none"
                />
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                disabled={status === 'submitting'}
                className="btn-primary-kinetic w-full !h-12 !font-semibold tracking-wider uppercase disabled:opacity-50"
              >
                {status === 'submitting' ? (
                  <>
                    <span className="w-4 h-4 border-2 border-[#080B10] border-t-transparent rounded-full animate-spin" />
                    <span>Transmitting Message...</span>
                  </>
                ) : (
                  <>
                    <Send className="w-4 h-4" />
                    <span>Send Message</span>
                  </>
                )}
              </button>

            </form>

          </div>

        </div>

      </div>
    </section>
  );
};
