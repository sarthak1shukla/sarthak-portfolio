import SectionTitle from '../ui/SectionTitle';
import Badge from '../ui/Badge';
import { experiences } from '../../data/portfolio';
import { useScrollReveal } from '../../hooks/useScrollReveal';

function ExperienceCard({
  experience,
  index,
}: {
  experience: (typeof experiences)[0];
  index: number;
}) {
  const { ref, isVisible } = useScrollReveal();

  return (
    <div
      ref={ref}
      className={`relative pl-8 pb-12 last:pb-0 transition-all duration-700 ${
        isVisible ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-6'
      }`}
      style={{ transitionDelay: `${index * 0.15}s` }}
    >
      {/* Timeline dot */}
      <div className="absolute left-0 top-1 w-4 h-4 rounded-full border-2 border-primary-500 bg-surface-950 z-10" />
      {/* Timeline line */}
      <div className="absolute left-[7px] top-5 bottom-0 w-px bg-neutral-800" />

      <div className="p-6 lg:p-8 rounded-2xl border border-neutral-800/60 bg-surface-900/50 hover:border-primary-500/20 hover:bg-surface-850/60 transition-all duration-300">
        {/* Header */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 mb-4">
          <div>
            <h3 className="text-lg font-semibold text-neutral-100">
              {experience.role}
            </h3>
            <p className="text-primary-400 font-medium text-sm">
              {experience.company}
            </p>
          </div>
          <span className="text-neutral-500 text-sm font-medium whitespace-nowrap">
            {experience.duration}
          </span>
        </div>

        {/* Description */}
        <ul className="space-y-2 mb-5">
          {experience.description.map((item, i) => (
            <li key={i} className="flex items-start gap-3 text-neutral-400 text-sm leading-relaxed">
              <svg className="w-4 h-4 text-accent-400 mt-0.5 shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
              {item}
            </li>
          ))}
        </ul>

        {/* Tech */}
        <div className="flex flex-wrap gap-2">
          {experience.tech.map((t) => (
            <Badge key={t} variant="primary">{t}</Badge>
          ))}
        </div>
      </div>
    </div>
  );
}

export default function Experience() {
  return (
    <section id="experience" className="py-24 lg:py-32 relative bg-surface-950/50">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-neutral-800 to-transparent" />

      <div className="max-w-3xl mx-auto px-6">
        <SectionTitle
          label="Experience"
          title="Where I've Worked"
          description="My professional journey and the impact I've made."
        />

        <div className="relative">
          {experiences.map((exp, i) => (
            <ExperienceCard key={exp.id} experience={exp} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
