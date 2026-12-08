import { ArrowUp, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { portfolioConfig } from '../../config/portfolioConfig';

export function Footer() {
  const { personal, links } = portfolioConfig;

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative z-10 border-t border-slate-800/80 bg-navy-950/90 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 sm:px-6 md:flex-row lg:px-8">
        <div className="text-center md:text-left">
          <p className="text-base font-bold text-white">{personal.name}</p>
          <p className="mt-1 flex items-center justify-center gap-1.5 text-xs text-slate-400 md:justify-start">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            {personal.location} • {personal.educationSummary} ({personal.graduationYear})
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={links.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub Profile"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-navy-900 text-slate-300 transition hover:border-blue-500/50 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>

          <a
            href={links.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn Profile"
            title={
              links.isLinkedinPlaceholder
                ? 'Update LinkedIn URL in src/config/portfolioConfig.js'
                : 'LinkedIn Profile'
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-navy-900 text-slate-300 transition hover:border-purple-500/50 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>

          <a
            href={`mailto:${links.email}`}
            aria-label="Send Email"
            title={
              links.isEmailPlaceholder
                ? 'Update email in src/config/portfolioConfig.js'
                : `Email ${links.email}`
            }
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-slate-800 bg-navy-900 text-slate-300 transition hover:border-cyan-500/50 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>

          <button
            type="button"
            onClick={scrollToTop}
            aria-label="Back to top"
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/35 bg-blue-500/10 text-cyan-300 transition hover:bg-blue-500/20"
          >
            <ArrowUp className="h-4 w-4" />
          </button>
        </div>
      </div>

      <div className="mx-auto mt-6 max-w-7xl border-t border-slate-800/60 px-4 pt-6 text-center text-xs text-slate-500 sm:px-6 lg:px-8">
        © {new Date().getFullYear()} {personal.name}. Built with React.js, Tailwind CSS, Framer Motion &amp; Three.js.
      </div>
    </footer>
  );
}
