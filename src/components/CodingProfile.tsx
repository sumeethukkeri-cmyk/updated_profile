import React from 'react';
import { 
  Terminal, BarChart2, Clock, CheckCircle2, 
  Activity, Zap, ArrowUpRight 
} from 'lucide-react';
import { CODEFORCES_DATA } from '../data/portfolioData';

export const CodingProfile: React.FC = () => {
  return (
    <section id="coding-profile" className="relative py-24 border-t border-[#1E2638] bg-[#080B10]">
      {/* Background glow */}
      <div className="absolute top-1/2 right-1/4 w-80 h-80 bg-[#00D9A6]/5 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col items-start space-y-3 mb-16">
          <div className="font-label-md text-[#A3FF12] title-hover-glow">
            // 06 · COMPETITIVE PROGRAMMING
          </div>
          <h2 className="font-headline-lg text-[#F1F5F9] title-hover-glow">
            Coding Profile & Telemetry
          </h2>
          <p className="font-body-md text-[#94A3B8] max-w-3xl">
            Tracking active competitive programming performance, contest rating progression, and algorithmic problem distribution on Codeforces.
          </p>
        </div>

        {/* The Main Dark Codeforces Profile Card (Spec: card-matrix, 1rem radius) */}
        <div className="card-matrix p-6 sm:p-8 lg:p-10 relative overflow-hidden">
          
          {/* Top indicator bar */}
          <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#00D9A6] via-[#A3FF12] to-transparent" />

          {/* Card Header: User Identity & Codeforces Platform Branding */}
          <div className="flex flex-col md:flex-row md:items-center justify-between pb-8 border-b border-[#1E2638] gap-6">
            
            <div className="flex items-center gap-4">
              <div className="w-16 h-16 rounded-2xl bg-[#080B10] border border-[#1E2638] flex items-center justify-center relative group">
                <Terminal className="w-8 h-8 text-[#A3FF12]" />
                <span className="absolute -bottom-1 -right-1 w-3.5 h-3.5 rounded-full bg-[#00D9A6] border-2 border-[#0F141C]" />
              </div>

              <div>
                <div className="flex items-center gap-2.5">
                  <h3 className="font-headline-md text-[#F1F5F9] title-hover-glow">
                    {CODEFORCES_DATA.handle}
                  </h3>
                  <span className="tech-badge text-[#00D9A6] border-[#00D9A6]/40 font-semibold">
                    {CODEFORCES_DATA.rank}
                  </span>
                </div>
                <div className="text-xs font-mono-code text-[#94A3B8] flex items-center gap-2 mt-1">
                  <span>Codeforces Active Competitor</span>
                  <span>·</span>
                  <span className="text-[#A3FF12]">Div. 2 & Div. 3 Contests</span>
                </div>
              </div>
            </div>

            {/* Direct Platform Link */}
            <div className="flex items-center gap-3">
              <a
                href={`https://codeforces.com/profile/${CODEFORCES_DATA.handle}`}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-ghost-surface"
              >
                <span>Open Codeforces Profile</span>
                <ArrowUpRight className="w-4 h-4" />
              </a>
            </div>

          </div>

          {/* Key Metrics Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 py-8 border-b border-[#1E2638]">
            
            {/* Metric 1: Current Rating */}
            <div className="terminal-block p-4 relative group hover:border-[#00D9A6]/40 transition-colors">
              <span className="font-label-sm text-[#94A3B8] block mb-1">
                Current Rating
              </span>
              <div className="font-space text-2xl sm:text-3xl font-bold text-[#00D9A6] flex items-baseline gap-2">
                {CODEFORCES_DATA.rating}
                <span className="text-xs font-mono-code text-[#475569]">
                  / peak {CODEFORCES_DATA.maxRating}
                </span>
              </div>
              <div className="mt-2 text-[11px] font-mono-code text-[#94A3B8] flex items-center gap-1.5">
                <span className="w-1.5 h-1.5 rounded-full bg-[#00D9A6]" />
                <span>Specialist Tier</span>
              </div>
            </div>

            {/* Metric 2: Problems Solved */}
            <div className="terminal-block p-4 relative group hover:border-[#A3FF12]/40 transition-colors">
              <span className="font-label-sm text-[#94A3B8] block mb-1">
                Problems Solved
              </span>
              <div className="font-space text-2xl sm:text-3xl font-bold text-[#A3FF12] flex items-baseline gap-2">
                {CODEFORCES_DATA.problemsSolved}+
                <span className="text-xs font-mono-code text-[#475569]">AC</span>
              </div>
              <div className="mt-2 text-[11px] font-mono-code text-[#94A3B8] flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#A3FF12]" />
                <span>C++ Implementations</span>
              </div>
            </div>

            {/* Metric 3: Contest Participation */}
            <div className="terminal-block p-4 relative group hover:border-[#F1F5F9]/30 transition-colors">
              <span className="font-label-sm text-[#94A3B8] block mb-1">
                Contests Taken
              </span>
              <div className="font-space text-2xl sm:text-3xl font-bold text-[#F1F5F9]">
                {CODEFORCES_DATA.contestsCount}
              </div>
              <div className="mt-2 text-[11px] font-mono-code text-[#94A3B8] flex items-center gap-1.5">
                <Activity className="w-3.5 h-3.5 text-[#00D9A6]" />
                <span>Rated Rounds</span>
              </div>
            </div>

            {/* Metric 4: Solution Accuracy */}
            <div className="terminal-block p-4 relative group hover:border-[#A3FF12]/40 transition-colors">
              <span className="font-label-sm text-[#94A3B8] block mb-1">
                First-Attempt Acc
              </span>
              <div className="font-space text-2xl sm:text-3xl font-bold text-[#F1F5F9]">
                {CODEFORCES_DATA.accuracy}
              </div>
              <div className="mt-2 text-[11px] font-mono-code text-[#94A3B8] flex items-center gap-1.5">
                <Zap className="w-3.5 h-3.5 text-[#A3FF12]" />
                <span>Low Penalty Index</span>
              </div>
            </div>

          </div>

          {/* Lower Section: Topic Breakdown + Recent Submissions */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-8">
            
            {/* Topic Breakdown Chart */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-title-md text-[#F1F5F9] flex items-center gap-2 title-hover-glow">
                  <BarChart2 className="w-4 h-4 text-[#A3FF12]" />
                  Solved Topics Distribution
                </h4>
                <span className="font-label-sm text-[#475569]">
                  Total: {CODEFORCES_DATA.problemsSolved}
                </span>
              </div>

              <div className="space-y-3 terminal-block">
                {CODEFORCES_DATA.topicBreakdown.map((item) => (
                  <div key={item.topic} className="space-y-1.5">
                    <div className="flex justify-between text-xs font-mono-code">
                      <span className="text-[#94A3B8]">{item.topic}</span>
                      <span className="text-[#F1F5F9] font-medium">
                        {item.count} <span className="text-[#475569]">({item.percentage}%)</span>
                      </span>
                    </div>
                    {/* Linear progress track */}
                    <div className="w-full h-1.5 rounded-full bg-[#151C26] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#00D9A6] to-[#A3FF12] transition-all duration-500"
                        style={{ width: `${item.percentage}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Recent Submissions Telemetry Table */}
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h4 className="font-title-md text-[#F1F5F9] flex items-center gap-2 title-hover-glow">
                  <Clock className="w-4 h-4 text-[#00D9A6]" />
                  Recent Accepted Submissions
                </h4>
                <span className="font-label-sm text-[#00D9A6]">
                  Live Synchronized
                </span>
              </div>

              <div className="terminal-block overflow-hidden !p-0">
                <div className="divide-y divide-[#1E2638]">
                  {CODEFORCES_DATA.recentSubmissions.map((sub, idx) => (
                    <div
                      key={idx}
                      className="p-3.5 flex items-center justify-between hover:bg-[#151C26]/60 transition-colors"
                    >
                      <div className="space-y-1">
                        <div className="flex items-center gap-2">
                          <span className="w-1.5 h-1.5 rounded-full bg-[#A3FF12]" />
                          <span className="font-mono-code text-xs font-semibold text-[#F1F5F9]">
                            {sub.problem}
                          </span>
                        </div>
                        <div className="flex items-center gap-2 text-[10px] font-mono-code text-[#94A3B8]">
                          <span>{sub.language}</span>
                          <span>·</span>
                          <span>{sub.timeAgo}</span>
                        </div>
                      </div>

                      <div className="flex items-center gap-2">
                        <span className="px-2 py-0.5 rounded bg-[#151C26] border border-[#1E2638] text-[10px] font-mono-code text-[#F1F5F9]">
                          *{sub.difficulty}
                        </span>
                        <span className="px-2 py-0.5 rounded bg-[#A3FF12]/10 text-[#A3FF12] text-[10px] font-mono-code font-semibold border border-[#A3FF12]/30">
                          {sub.verdict}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Target Next Milestone */}
              <div className="p-3 rounded-lg bg-[#151C26] border border-[#1E2638] flex items-center justify-between text-xs font-mono-code">
                <span className="text-[#94A3B8]">NEXT TARGET:</span>
                <span className="text-[#A3FF12] font-semibold">1600+ Expert Rank Target</span>
              </div>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
};
