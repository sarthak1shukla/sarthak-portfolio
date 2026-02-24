import { socialLinks } from '../../data/portfolio';
import { socialIconMap } from '../ui/Icons';

export default function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-neutral-800/50 bg-surface-950">
      <div className="max-w-6xl mx-auto px-6 py-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          {/* Logo + tagline */}
          <div className="text-center md:text-left">
            <a href="#" className="text-lg font-bold gradient-text">
              {"<S />"}
            </a>
            <p className="text-neutral-500 text-sm mt-1">
              Building digital experiences.
            </p>
          </div>

          {/* Social Links */}
          <div className="flex items-center gap-3">
            {socialLinks.map((link) => (
              <a
                key={link.platform}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="p-2.5 rounded-lg text-neutral-500 hover:text-primary-400 hover:bg-primary-500/10 transition-all duration-200"
                aria-label={link.platform}
              >
                {socialIconMap[link.icon]}
              </a>
            ))}
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-neutral-800/30 text-center">
          <p className="text-neutral-600 text-sm">
            © {currentYear} Sarthak Shukla. Crafted with passion & clean code.
          </p>
        </div>
      </div>
    </footer>
  );
}
