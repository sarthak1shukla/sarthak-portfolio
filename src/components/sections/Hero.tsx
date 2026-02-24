import { heroData, socialLinks } from '../../data/portfolio';
import Button from '../ui/Button';
import { socialIconMap } from '../ui/Icons';

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background gradient orbs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary-500/8 rounded-full blur-3xl" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-500/6 rounded-full blur-3xl" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-primary-600/5 rounded-full blur-3xl" />
      </div>

      {/* Grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(255,255,255,.1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,.1) 1px, transparent 1px)',
          backgroundSize: '64px 64px',
        }}
      />

      <div className="relative max-w-4xl mx-auto px-6 text-center">
        {/* Status badge */}
        <div className="animate-fade-in-up mb-8">
          <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium text-primary-400 bg-primary-500/10 border border-primary-500/20">
            <span className="w-2 h-2 rounded-full bg-accent-400 animate-pulse" />
            Available for opportunities
          </span>
        </div>

        {/* Main heading */}
        <h1
          className="animate-fade-in-up text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.1] mb-6"
          style={{ animationDelay: '0.1s' }}
        >
          <span className="text-neutral-100">{heroData.greeting} </span>
          <span className="gradient-text">{heroData.name}</span>
        </h1>

        {/* Tagline */}
        <p
          className="animate-fade-in-up text-xl sm:text-2xl md:text-3xl text-neutral-400 font-light mb-6"
          style={{ animationDelay: '0.2s' }}
        >
          {heroData.tagline}
        </p>

        {/* Description */}
        <p
          className="animate-fade-in-up text-neutral-500 text-base sm:text-lg max-w-2xl mx-auto leading-relaxed mb-10"
          style={{ animationDelay: '0.3s' }}
        >
          {heroData.description}
        </p>

        {/* CTAs */}
        <div
          className="animate-fade-in-up flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          style={{ animationDelay: '0.4s' }}
        >
          <Button href="#projects" size="lg">
            View My Work
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M19 9l-7 7-7-7" />
            </svg>
          </Button>
          <Button
            href="/Sarthak_shukla_Resume_Nov_25.pdf"
            variant="secondary"
            size="lg"
            download="Sarthak_Shukla_Resume.pdf"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M3 16.5v2.25A2.25 2.25 0 005.25 21h13.5A2.25 2.25 0 0021 18.75V16.5M16.5 12L12 16.5m0 0L7.5 12m4.5 4.5V3" />
            </svg>
            Resume
          </Button>
          <Button href="#contact" variant="ghost" size="lg">
            Get in Touch
          </Button>
        </div>

        {/* Social links */}
        <div
          className="animate-fade-in-up flex items-center justify-center gap-2"
          style={{ animationDelay: '0.5s' }}
        >
          {socialLinks.map((link) => (
            <a
              key={link.platform}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl text-neutral-600 hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-200"
              aria-label={link.platform}
            >
              {socialIconMap[link.icon]}
            </a>
          ))}
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-fade-in" style={{ animationDelay: '1s' }}>
        <div className="flex flex-col items-center gap-2 text-neutral-600">
          <span className="text-xs tracking-widest uppercase">Scroll</span>
          <div className="w-5 h-8 rounded-full border border-neutral-700 flex items-start justify-center p-1">
            <div className="w-1 h-2 rounded-full bg-neutral-600 animate-bounce" />
          </div>
        </div>
      </div>
    </section>
  );
}
