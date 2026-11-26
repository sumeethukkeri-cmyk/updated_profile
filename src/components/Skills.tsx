import React, { useState } from 'react';
import { 
  Binary, CodeXml, Layout, Palette, FileCode2, 
  Database, Server, Layers, Table, BarChart3, 
  BrainCircuit, Network, Boxes, HardDrive, 
  GitBranch, Github, TerminalSquare, Filter 
} from 'lucide-react';
import { SKILLS_DATA } from '../data/portfolioData';

export const Skills: React.FC = () => {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [searchQuery, setSearchQuery] = useState<string>('');

  const categories = [
    'All',
    'Programming',
    'Frontend',
    'Database',
    'AI/ML',
    'CS Fundamentals',
    'Tools',
  ];

  const getSkillIcon = (iconName: string) => {
    switch (iconName) {
      case 'Binary': return <Binary className="w-5 h-5 text-[#A3FF12]" />;
      case 'CodeXml': return <CodeXml className="w-5 h-5 text-[#00D9A6]" />;
      case 'Layout': return <Layout className="w-5 h-5 text-[#A3FF12]" />;
      case 'Palette': return <Palette className="w-5 h-5 text-[#00D9A6]" />;
      case 'FileCode2': return <FileCode2 className="w-5 h-5 text-[#A3FF12]" />;
      case 'Database': return <Database className="w-5 h-5 text-[#00D9A6]" />;
      case 'Server': return <Server className="w-5 h-5 text-[#A3FF12]" />;
      case 'Layers': return <Layers className="w-5 h-5 text-[#00D9A6]" />;
      case 'Table': return <Table className="w-5 h-5 text-[#A3FF12]" />;
      case 'BarChart3': return <BarChart3 className="w-5 h-5 text-[#00D9A6]" />;
      case 'BrainCircuit': return <BrainCircuit className="w-5 h-5 text-[#A3FF12]" />;
      case 'Network': return <Network className="w-5 h-5 text-[#00D9A6]" />;
      case 'Boxes': return <Boxes className="w-5 h-5 text-[#A3FF12]" />;
      case 'HardDrive': return <HardDrive className="w-5 h-5 text-[#00D9A6]" />;
      case 'GitBranch': return <GitBranch className="w-5 h-5 text-[#A3FF12]" />;
      case 'Github': return <Github className="w-5 h-5 text-[#00D9A6]" />;
      case 'TerminalSquare': return <TerminalSquare className="w-5 h-5 text-[#A3FF12]" />;
      default: return <Binary className="w-5 h-5 text-[#A3FF12]" />;
    }
  };

  const filteredSkills = SKILLS_DATA.filter((skill) => {
    const matchesCategory = selectedCategory === 'All' || skill.category === selectedCategory;
    const matchesSearch = 
      skill.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      skill.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (skill.tags && skill.tags.some(t => t.toLowerCase().includes(searchQuery.toLowerCase())));
    return matchesCategory && matchesSearch;
  });

  return (
    <section id="skills" className="relative py-24 border-t border-[#1E2638] bg-[#080B10]">
      <div className="max-w-[1280px] mx-auto px-5 sm:px-8 lg:px-12">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div className="space-y-3">
            <div className="font-label-md text-[#00D9A6] title-hover-glow">
              // 03 · COMPETENCIES & TOOLSETS
            </div>
            <h2 className="font-headline-lg text-[#F1F5F9] title-hover-glow">
              My Technical Arsenal
            </h2>
            <p className="font-body-md text-[#94A3B8] max-w-2xl">
              Categorized technologies, frameworks, and foundational computer science pillars without vanity percentage bars.
            </p>
          </div>

          {/* Search Bar (Spec: input-obsidian, height 42px, radius 8px) */}
          <div className="relative w-full md:w-72">
            <input
              type="text"
              placeholder="Filter by keyword (e.g. C++, Pandas)..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="input-obsidian w-full pl-9"
            />
            <Filter className="w-4 h-4 text-[#94A3B8] absolute left-3 top-3.5" />
          </div>
        </div>

        {/* Interactive Filter Tabs (Spec: Segmented controls, 0.5rem radius) */}
        <div className="flex items-center gap-1.5 p-1.5 bg-[#0F141C] border border-[#1E2638] rounded-xl overflow-x-auto scrollbar-none mb-10">
          {categories.map((cat) => {
            const isSelected = selectedCategory === cat;
            return (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 text-xs font-space font-medium rounded-lg whitespace-nowrap transition-all duration-200 cursor-pointer ${
                  isSelected
                    ? 'bg-[#151C26] text-[#A3FF12] border border-[#A3FF12]/30 shadow-[0_0_12px_rgba(163,255,18,0.15)] font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F1F5F9] hover:bg-[#151C26]/50'
                }`}
              >
                {cat}
                {cat !== 'All' && (
                  <span className="ml-1.5 text-[10px] opacity-60">
                    ({SKILLS_DATA.filter((s) => s.category === cat).length})
                  </span>
                )}
              </button>
            );
          })}
        </div>

        {/* Categorized Skills Grid (Spec: card-matrix, 1rem radius) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {filteredSkills.map((skill) => (
            <div
              key={skill.name}
              className="card-matrix p-5 flex flex-col justify-between group"
            >
              <div>
                {/* Header: Icon + Category + Name */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-lg bg-[#080B10] border border-[#1E2638] flex items-center justify-center group-hover:border-[#A3FF12]/40 transition-colors">
                      {getSkillIcon(skill.iconName)}
                    </div>
                    <div>
                      <h3 className="font-headline-sm text-base text-[#F1F5F9] group-hover:text-[#A3FF12] transition-colors title-hover-glow">
                        {skill.name}
                      </h3>
                      <span className="font-label-sm text-[#475569] block">
                        {skill.category}
                      </span>
                    </div>
                  </div>

                  {/* Level text */}
                  <span className="text-[11px] font-mono-code text-[#00D9A6] bg-[#080B10] px-2 py-0.5 rounded border border-[#1E2638]">
                    {skill.level}
                  </span>
                </div>

                {/* Description */}
                <p className="font-body-sm text-[#94A3B8] leading-relaxed mb-4">
                  {skill.description}
                </p>
              </div>

              {/* Tech Stack Badges (Spec: tech-badge) */}
              {skill.tags && (
                <div className="pt-3 border-t border-[#1E2638]/70 flex flex-wrap gap-1.5 items-center">
                  {skill.tags.map((tag) => (
                    <span
                      key={tag}
                      className="tech-badge"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        {/* Empty state */}
        {filteredSkills.length === 0 && (
          <div className="text-center py-12 card-matrix">
            <p className="font-mono-code text-sm text-[#94A3B8]">
              No skills found matching "{searchQuery}".
            </p>
            <button
              onClick={() => {
                setSearchQuery('');
                setSelectedCategory('All');
              }}
              className="mt-3 font-space text-xs text-[#A3FF12] underline underline-offset-4 cursor-pointer"
            >
              Reset filters
            </button>
          </div>
        )}

        {/* CS Pillars Summary Bar */}
        <div className="mt-12 p-6 rounded-2xl bg-gradient-to-r from-[#0F141C] via-[#151C26] to-[#0F141C] border border-[#1E2638] flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-4">
            <div className="w-12 h-12 rounded-xl bg-[#080B10] border border-[#1E2638] flex items-center justify-center shrink-0">
              <Network className="w-6 h-6 text-[#A3FF12]" />
            </div>
            <div>
              <h4 className="font-title-md text-[#F1F5F9] title-hover-glow">
                Continuous CS Fundamentals Mastery
              </h4>
              <p className="font-body-sm text-[#94A3B8] mt-0.5">
                Reinforcing core computer science principles through daily algorithmic challenges on Codeforces and LeetCode.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <span className="font-mono-code text-xs text-[#00D9A6]">
              320+ Algorithmic Submissions Solved
            </span>
          </div>
        </div>

      </div>
    </section>
  );
};
