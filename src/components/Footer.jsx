import React from 'react';
import { ExternalLink, Github, Linkedin, ArrowUp } from 'lucide-react';

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-900 border-t border-slate-800 pt-12 pb-8 relative z-10 text-slate-400">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <div className="flex flex-col md:flex-row items-center justify-between gap-6 pb-8 border-b border-slate-800">
          
          {/* Brand & Fellowship Accreditation */}
          <div className="space-y-1 text-center md:text-left">
            <div className="flex items-center justify-center md:justify-start gap-2 text-white font-extrabold text-lg">
              <span>Nag Prathik M G</span>
              <span className="text-slate-600">•</span>
              <span className="text-xs font-mono px-2.5 py-0.5 rounded bg-blue-500/20 text-blue-300 border border-blue-500/30">
                Polymath Innovae Fellow Candidate
              </span>
            </div>
            <p className="text-xs text-slate-400 font-mono">
              Polymath Innovae Fellowship Submission 2026 • In partnership with Eonexea AI
            </p>
          </div>

          {/* Social Links & Main Portfolio Requirement */}
          <div className="flex items-center gap-3">
            <a
              href="https://prathikrepo.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
              className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-xs font-bold text-white flex items-center gap-1.5 transition-all shadow-xs"
            >
              <span>Main Portfolio</span>
              <ExternalLink className="w-3.5 h-3.5 text-blue-400" />
            </a>

            {/* Fixed Working LinkedIn Account Link */}
            <a
              href="https://www.linkedin.com/in/nag-prathik-m-g/"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-blue-400 hover:text-white transition-all shadow-xs"
              aria-label="LinkedIn Profile"
              title="LinkedIn Profile"
            >
              <Linkedin className="w-4 h-4" />
            </a>

            <a
              href="https://github.com/prathikrepo"
              target="_blank"
              rel="noopener noreferrer"
              className="p-2.5 rounded-xl bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-300 hover:text-white transition-all shadow-xs"
              aria-label="GitHub Profile"
              title="GitHub Profile"
            >
              <Github className="w-4 h-4" />
            </a>

            <button
              onClick={scrollToTop}
              className="p-2.5 rounded-xl bg-blue-600/20 hover:bg-blue-600/40 border border-blue-500/40 text-blue-300 hover:text-white transition-all ml-2"
              aria-label="Scroll to top"
              title="Back to top"
            >
              <ArrowUp className="w-4 h-4" />
            </button>
          </div>

        </div>

        {/* Bottom Rights Notice */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-xs text-slate-400 font-mono gap-3 text-center sm:text-left">
          <div>
            © 2026 Nag Prathik M G. Submission for Polymath Innovae Fellowship & Eonexea AI.
          </div>
          <div>
            Nitte Meenakshi Institute of Technology (NMIT)
          </div>
        </div>

      </div>
    </footer>
  );
}
