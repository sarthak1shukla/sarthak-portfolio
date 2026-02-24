import SectionTitle from '../ui/SectionTitle';
import { aboutData } from '../../data/portfolio';
import { useScrollReveal } from '../../hooks/useScrollReveal';

export default function About() {
  const { ref, isVisible } = useScrollReveal();

  return (
    <section id="about" className="py-24 lg:py-32 relative">
      <div className="max-w-6xl mx-auto px-6">
        <SectionTitle
          label="About"
          title="Get to Know Me"
          description="A brief introduction about my journey and what drives me."
        />

        <div
          ref={ref}
          className={`grid md:grid-cols-5 gap-12 items-start transition-all duration-700 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'
          }`}
        >
          {/* Text content */}
          <div className="md:col-span-3 space-y-5">
            {aboutData.description.map((para, i) => (
              <p key={i} className="text-neutral-400 leading-relaxed text-base lg:text-lg">
                {para}
              </p>
            ))}
          </div>

          {/* Stats */}
          <div className="md:col-span-2">
            <div className="grid grid-cols-1 gap-4">
              {aboutData.stats.map((stat, i) => (
                <div
                  key={i}
                  className="p-6 rounded-2xl border border-neutral-800/60 bg-surface-900/50 hover:border-primary-500/30 hover:bg-surface-850/60 transition-all duration-300 group"
                >
                  <div className="text-3xl lg:text-4xl font-bold gradient-text mb-1 group-hover:scale-105 transition-transform duration-300 origin-left">
                    {stat.value}
                  </div>
                  <div className="text-neutral-500 text-sm font-medium">
                    {stat.label}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
