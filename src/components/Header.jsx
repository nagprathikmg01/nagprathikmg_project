import React, { useState, useEffect } from 'react';
import { ExternalLink, FileText, Video, Sparkles, Award, Menu, X, Linkedin, UserCheck } from 'lucide-react';

export default function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`sticky top-0 z-50 transition-all duration-300 ${
      scrolled 
        ? 'bg-white/90 backdrop-blur-xl border-b border-slate-200 shadow-sm shadow-slate-200/50' 
        : 'bg-slate-50/80 backdrop-blur-md border-b border-slate-200/60'
    }`}>
      {/* Top Fellowship Announcement Bar */}
      <div className="bg-gradient-to-r from-blue-700 via-indigo-700 to-purple-700 py-1.5 px-4 text-center text-xs text-white">
        <div className="max-w-7xl mx-auto flex items-center justify-center gap-2 font-medium">
          <span className="relative flex h-2 w-2">
            <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
            <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
          </span>
          <span>
            Candidate Submission for <strong className="font-semibold text-amber-200">Polymath Innovae Fellowship</strong> in partnership with <strong className="font-semibold text-blue-100">Eonexea AI</strong>
          </span>
          <span className="hidden sm:inline-block opacity-60">•</span>
          <span className="hidden sm:inline-block font-mono text-[11px] opacity-90">2026 Programme</span>
        </div>
      </div>

      {/* Main Navbar */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Candidate Identity / Brand Logo Box */}
        <a href="#" className="flex items-center gap-3 group">
          <div className="relative">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-blue-600 to-indigo-600 p-[2px] shadow-md group-hover:shadow-blue-500/30 transition-all overflow-hidden">
              <img 
                src="/profile.jpg" 
                onError={(e) => { e.target.src = '/profile.png'; }}
                alt="Nag Prathik M G" 
                className="w-full h-full object-cover rounded-[10px] filter contrast-[1.05] brightness-[1.02]"
              />
            </div>
            <div className="absolute -bottom-0.5 -right-0.5 w-3.5 h-3.5 bg-emerald-500 border-2 border-white rounded-full"></div>
          </div>

          <div>
            <div className="font-extrabold text-slate-900 tracking-tight flex items-center gap-1.5 text-base sm:text-lg group-hover:text-blue-600 transition-colors">
              Nag Prathik M G
            </div>
            <div className="text-[11px] text-slate-500 tracking-wide font-mono flex items-center gap-1">
              <span>SYSTEMS & AI</span>
              <span className="text-blue-600 font-semibold">@NMIT</span>
            </div>
          </div>
        </a>

        {/* Desktop Quick Links & Actions */}
        <nav className="hidden lg:flex items-center gap-2 sm:gap-3">
          <a
            href="#about"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-100 transition-all flex items-center gap-1.5"
          >
            <UserCheck className="w-3.5 h-3.5 text-blue-600" />
            Profile & Mindset
          </a>

          <a
            href="#achievements"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-100 transition-all flex items-center gap-1.5"
          >
            <Award className="w-3.5 h-3.5 text-amber-500" />
            Achievements
          </a>

          <a
            href="#video"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-100 transition-all flex items-center gap-1.5"
          >
            <Video className="w-3.5 h-3.5 text-blue-500" />
            Intro Pitch
          </a>

          <a
            href="#essay"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-100 transition-all flex items-center gap-1.5"
          >
            <Sparkles className="w-3.5 h-3.5 text-indigo-500" />
            Polymath Essay
          </a>

          <a
            href="#resume"
            className="px-3 py-1.5 rounded-lg text-xs font-semibold text-slate-700 hover:text-blue-600 hover:bg-slate-100 transition-all flex items-center gap-1.5"
          >
            <FileText className="w-3.5 h-3.5 text-purple-600" />
            Resume PDF
          </a>

          <div className="h-4 w-[1px] bg-slate-300 mx-1"></div>

          {/* LinkedIn Link */}
          <a
            href="https://www.linkedin.com/in/nag-prathik-m-g/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg text-slate-600 hover:text-blue-600 hover:bg-blue-50 border border-slate-200 transition-all"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4 text-blue-600" />
          </a>

          {/* Primary CTA: Main Portfolio */}
          <a
            href="https://prathikrepo.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="px-4 py-2 rounded-xl text-xs font-bold text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 shadow-md shadow-blue-500/20 hover:shadow-blue-500/35 transition-all flex items-center gap-1.5 transform hover:-translate-y-0.5"
          >
            <span>Main Portfolio</span>
            <ExternalLink className="w-3.5 h-3.5 text-white/90" />
          </a>
        </nav>

        {/* Mobile menu button */}
        <div className="flex lg:hidden items-center gap-2">
          <a
            href="https://www.linkedin.com/in/nag-prathik-m-g/"
            target="_blank"
            rel="noopener noreferrer"
            className="p-2 rounded-lg bg-blue-50 text-blue-600 border border-blue-200"
            title="LinkedIn Profile"
          >
            <Linkedin className="w-4 h-4" />
          </a>
          
          <button
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-2 text-slate-700 hover:text-slate-900 hover:bg-slate-100 rounded-lg transition-colors"
            aria-label="Toggle menu"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-white/95 backdrop-blur-2xl border-b border-slate-200 px-4 pt-3 pb-5 space-y-2 animate-in fade-in slide-in-from-top-2 duration-200 shadow-xl">
          <a
            href="#about"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100 flex items-center gap-2"
          >
            <UserCheck className="w-4 h-4 text-blue-600" />
            Profile & Mindset
          </a>
          <a
            href="#achievements"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100 flex items-center gap-2"
          >
            <Award className="w-4 h-4 text-amber-500" />
            Achievements
          </a>
          <a
            href="#video"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100 flex items-center gap-2"
          >
            <Video className="w-4 h-4 text-blue-500" />
            Intro Pitch
          </a>
          <a
            href="#essay"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100 flex items-center gap-2"
          >
            <Sparkles className="w-4 h-4 text-indigo-500" />
            Polymath Essay
          </a>
          <a
            href="#resume"
            onClick={() => setMobileMenuOpen(false)}
            className="block px-3 py-2 rounded-lg text-sm font-semibold text-slate-800 hover:bg-slate-100 flex items-center gap-2"
          >
            <FileText className="w-4 h-4 text-purple-600" />
            Resume PDF
          </a>
          <a
            href="https://prathikrepo.vercel.app/"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full text-center px-4 py-2.5 mt-2 rounded-xl text-sm font-bold text-white bg-blue-600 hover:bg-blue-700 shadow-md"
          >
            Main Portfolio (prathikrepo.vercel.app)
          </a>
        </div>
      )}
    </header>
  );
}
