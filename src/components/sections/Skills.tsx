import { useState } from 'react';
import SectionTitle from '../ui/SectionTitle';
import { skills } from '../../data/portfolio';
import { useScrollReveal } from '../../hooks/useScrollReveal';
import type { SkillCategory } from '../../types';

const categories: { key: SkillCategory | 'all'; label: string }[] = [
  { key: 'all', label: 'All' },
  { key: 'frontend', label: 'Frontend' },
  { key: 'backend', label: 'Backend' },
  { key: 'tools', label: 'Tools' },
];

export default function Skills() {
  const [activeCategory, setActiveCategory] = useState<SkillCategory | 'all'>('all');
  const { ref, isVisible } = useScrollReveal();

  const filteredSkills =
    activeCategory === 'all'
      ? skills
      : skills.filter((s) => s.category === activeCategory);

  return (
    <section id="skills" className="py-24 lg:py-32 relative bg-surface-950/50">
      {/* Subtle top border gradient */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="Skills"
          title="My Tech Stack"
          description="Technologies and tools I use to bring ideas to life."
        />

        {/* Category filter */}
        <div
          ref={ref}
          className={`flex flex-wrap justify-center gap-2 mb-12 transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
          }`}
        >
          {categories.map((cat) => (
            <button
              key={cat.key}
              onClick={() => setActiveCategory(cat.key)}
              className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-200 cursor-pointer ${
                activeCategory === cat.key
                  ? 'bg-primary-500 text-white shadow-lg shadow-primary-500/25'
                  : 'text-neutral-400 bg-neutral-800/50 hover:text-neutral-200 hover:bg-neutral-800'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Skills grid */}
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
          {filteredSkills.map((skill, i) => (
            <div
              key={skill.name}
              className="group p-5 rounded-2xl border border-neutral-800/60 bg-surface-900/50 hover:border-primary-500/30 hover:bg-surface-850/60 transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-primary-500/5"
              style={{
                animationDelay: `${i * 0.05}s`,
              }}
            >
              <div className="text-2xl mb-3 group-hover:scale-110 transition-transform duration-300">
                {skill.icon}
              </div>
              <div className="text-sm font-medium text-neutral-200 group-hover:text-primary-300 transition-colors">
                {skill.name}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
