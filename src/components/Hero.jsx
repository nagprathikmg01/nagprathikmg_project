import React, { useState } from 'react';
import { 
  Award, 
  ExternalLink, 
  FileText, 
  Sparkles, 
  Code, 
  Cpu, 
  Database, 
  Terminal, 
  Flame, 
  ArrowRight,
  ShieldCheck,
  GraduationCap,
  Linkedin,
  ZoomIn,
  X,
  UserCheck
} from 'lucide-react';

export default function Hero() {
  const [photoModalOpen, setPhotoModalOpen] = useState(false);

  const badges = [
    {
      title: "Google Student Ambassador (Top 250)",
      category: "Global Select",
      icon: ShieldCheck,
      color: "bg-blue-50 border-blue-200 text-blue-800",
      iconColor: "text-blue-600 bg-blue-100"
    },
    {
      title: "IBM AI Intern",
      category: "Industry Experience",
      icon: Cpu,
      color: "bg-indigo-50 border-indigo-200 text-indigo-800",
      iconColor: "text-indigo-600 bg-indigo-100"
    },
    {
      title: "CGPA: 8.5",
      category: "Academic Distinction @ NMIT",
      icon: GraduationCap,
      color: "bg-emerald-50 border-emerald-200 text-emerald-800",
      iconColor: "text-emerald-600 bg-emerald-100"
    },
    {
      title: "Google Cloud Certified",
      category: "Systems & Infrastructure",
      icon: Award,
      color: "bg-purple-50 border-purple-200 text-purple-800",
      iconColor: "text-purple-600 bg-purple-100"
    }
  ];

  const coreStack = [
    { name: "C/C++", type: "Low-Level Systems", icon: Terminal, color: "text-blue-700 bg-blue-50 border-blue-200" },
    { name: "Python", type: "AI & Data Pipelines", icon: Code, color: "text-amber-800 bg-amber-50 border-amber-200" },
    { name: "Java", type: "Backend & Systems", icon: Cpu, color: "text-orange-800 bg-orange-50 border-orange-200" },
    { name: "PostgreSQL", type: "Databases & SQL", icon: Database, color: "text-indigo-800 bg-indigo-50 border-indigo-200" },
    { name: "PyTorch", type: "Deep Learning Models", icon: Flame, color: "text-rose-800 bg-rose-50 border-rose-200" },
    { name: "Node.js", type: "Full-Stack Runtimes", icon: Terminal, color: "text-emerald-800 bg-emerald-50 border-emerald-200" }
  ];

  return (
    <section className="relative pt-8 pb-16 lg:pt-12 lg:pb-20 overflow-hidden bg-slate-50">
      
      {/* Background Soft Aura */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[450px] bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-blue-100/60 via-indigo-50/30 to-transparent pointer-events-none blur-3xl"></div>
      <div className="absolute top-1/3 right-10 w-96 h-96 bg-purple-100/50 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Main 2-Column Hero Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Column: Hero Text & Identity */}
          <div className="lg:col-span-7 space-y-6 text-left">
            
            {/* Fellowship Status Pill */}
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-slate-200 text-slate-700 text-xs font-semibold shadow-sm">
              <span className="flex h-2.5 w-2.5 relative">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-500 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-blue-600"></span>
              </span>
              <span className="text-slate-900 font-bold">Polymath Innovae Fellowship 2026</span>
              <span className="text-slate-300">•</span>
              <span className="text-blue-700 font-mono">Eonexea AI Partner Candidate</span>
            </div>

            {/* Candidate Name */}
            <div className="space-y-2">
              <h1 className="text-4xl sm:text-5xl lg:text-6xl font-black tracking-tight text-slate-900 leading-[1.1]">
                Nag Prathik <span className="bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent">M G</span>
              </h1>
              
              {/* Tagline Requirement */}
              <p className="text-base sm:text-lg lg:text-xl text-slate-700 font-medium leading-relaxed max-w-2xl">
                Final Year Information Science & Engineering Student <span className="text-blue-700 font-bold">@ NMIT</span>
                <span className="block mt-1 text-slate-600 text-sm sm:text-base font-mono font-semibold">
                  Systems, AI & Polymath Builder
                </span>
              </p>
            </div>

            {/* Clear Candidate Summary / Description Highlight */}
            <div className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm space-y-2">
              <div className="flex items-center gap-2 text-xs font-mono font-bold text-blue-700 uppercase tracking-wider">
                <UserCheck className="w-4 h-4 text-blue-600" />
                <span>Candidate Profile Overview</span>
              </div>
              <p className="text-xs sm:text-sm text-slate-600 leading-relaxed font-normal">
                Final-year engineering candidate at Nitte Meenakshi Institute of Technology with proven expertise spanning high-performance systems logic, AI model fine-tuning, and full-stack product execution. Passionate about cross-domain synthesis to solve high-impact real-world problems.
              </p>
            </div>

            {/* Action Buttons & Fixed LinkedIn Button */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              {/* Main Portfolio Link */}
              <a
                href="https://prathikrepo.vercel.app/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-5 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
              >
                <span>Main Portfolio</span>
                <ExternalLink className="w-4 h-4 text-white" />
              </a>

              {/* Working LinkedIn Link */}
              <a
                href="https://www.linkedin.com/in/nag-prathik-m-g/"
                target="_blank"
                rel="noopener noreferrer"
                className="px-4 py-3 rounded-xl font-bold text-sm text-slate-800 bg-white hover:bg-blue-50 border border-slate-300 hover:border-blue-300 transition-all flex items-center gap-2 shadow-sm"
              >
                <Linkedin className="w-4 h-4 text-blue-600" />
                <span>LinkedIn Profile</span>
              </a>

              {/* View Resume */}
              <a
                href="#resume"
                className="px-4 py-3 rounded-xl font-semibold text-sm text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-all flex items-center gap-2"
              >
                <FileText className="w-4 h-4 text-purple-600" />
                <span>View Resume</span>
              </a>
            </div>

            {/* Badges / Key Highlights Grid */}
            <div className="pt-4 border-t border-slate-200">
              <div className="text-xs font-mono uppercase tracking-wider text-slate-500 mb-3 flex items-center gap-1.5 font-semibold">
                <Sparkles className="w-3.5 h-3.5 text-blue-600" />
                <span>Key Credentials & Recognition</span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                {badges.map((badge, idx) => {
                  const IconComp = badge.icon;
                  return (
                    <div 
                      key={idx}
                      className={`p-3 rounded-xl border ${badge.color} flex items-center gap-3 transition-all hover:shadow-md hover:scale-[1.01]`}
                    >
                      <div className={`p-2 rounded-lg ${badge.iconColor} shrink-0`}>
                        <IconComp className="w-4 h-4" />
                      </div>
                      <div className="min-w-0">
                        <div className="text-xs font-bold text-slate-900 truncate">
                          {badge.title}
                        </div>
                        <div className="text-[10px] font-mono text-slate-500 font-medium">
                          {badge.category}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

          </div>

          {/* Right Column: Clear & Clean Profile Photo & Core Stack */}
          <div className="lg:col-span-5 flex justify-center lg:justify-end">
            <div className="w-full max-w-sm glass-card-light rounded-3xl p-6 relative border border-slate-200/90 shadow-xl glass-card-hover group">
              
              {/* Clear Profile Photo Container */}
              <div className="relative mx-auto w-44 h-44 sm:w-52 sm:h-52 mb-5">
                
                {/* Glowing Subtle Accent Ring */}
                <div className="absolute -inset-1 bg-gradient-to-r from-blue-500 via-indigo-500 to-purple-500 rounded-full blur-md opacity-40 group-hover:opacity-75 transition-opacity"></div>
                
                {/* Clean, Crisp Circular Frame */}
                <div className="relative w-full h-full rounded-full p-1 bg-white border-2 border-blue-500/80 shadow-lg overflow-hidden group/img">
                  <img
                    src="/profile.jpg"
                    onError={(e) => { e.target.src = '/profile.png'; }}
                    alt="Nag Prathik M G Profile"
                    className="w-full h-full object-cover rounded-full filter contrast-[1.05] brightness-[1.02] saturate-[1.05]"
                  />

                  {/* Zoom Lightbox Trigger Overlay */}
                  <button
                    onClick={() => setPhotoModalOpen(true)}
                    className="absolute inset-0 bg-slate-900/40 opacity-0 group-hover/img:opacity-100 transition-opacity flex flex-col items-center justify-center text-white rounded-full backdrop-blur-xs cursor-pointer"
                    title="Click to view clear photo"
                  >
                    <ZoomIn className="w-6 h-6 mb-1 text-white" />
                    <span className="text-[10px] font-mono font-bold uppercase tracking-wider">Expand Photo</span>
                  </button>
                </div>

                {/* Status Pill on Photo */}
                <div className="absolute bottom-1 right-1 bg-white border border-emerald-300 text-emerald-700 text-[10px] font-mono font-bold px-2.5 py-1 rounded-full flex items-center gap-1.5 shadow-md">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
                  Eonexea AI Ready
                </div>
              </div>

              {/* Identity Header */}
              <div className="text-center space-y-1 mb-4">
                <h3 className="text-xl font-black text-slate-900 tracking-tight">Nag Prathik M G</h3>
                <p className="text-xs text-slate-600 font-mono font-medium">Nitte Meenakshi Institute of Technology</p>
                <div className="inline-block px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-[11px] font-bold mt-1">
                  Polymath Fellowship Candidate 2026
                </div>
              </div>

              {/* Core Stack Breakdown Requirement */}
              <div className="space-y-2.5 pt-4 border-t border-slate-200">
                <div className="flex items-center justify-between text-xs">
                  <span className="text-slate-600 font-mono text-[11px] font-bold uppercase tracking-wider flex items-center gap-1">
                    <Code className="w-3.5 h-3.5 text-blue-600" />
                    Core Stack Engines
                  </span>
                  <span className="text-[10px] text-slate-500 font-mono">Verified Skills</span>
                </div>

                {/* Tech Pills */}
                <div className="grid grid-cols-2 gap-1.5">
                  {coreStack.map((tech, idx) => {
                    const TechIcon = tech.icon;
                    return (
                      <div 
                        key={idx}
                        className={`px-2.5 py-1.5 rounded-lg text-xs font-mono font-bold border flex items-center gap-1.5 transition-all hover:shadow-xs ${tech.color}`}
                      >
                        <TechIcon className="w-3 h-3 shrink-0" />
                        <span className="truncate">{tech.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Caption */}
              <div className="mt-4 pt-3 border-t border-slate-100 text-[11px] text-slate-500 italic text-center">
                "Connecting AI architectures, systems thinking & product intuition."
              </div>

            </div>
          </div>

        </div>
      </div>

      {/* Profile Photo Lightbox Modal */}
      {photoModalOpen && (
        <div 
          className="fixed inset-0 z-50 bg-slate-900/80 backdrop-blur-md flex items-center justify-center p-4 animate-in fade-in duration-200"
          onClick={() => setPhotoModalOpen(false)}
        >
          <div 
            className="relative max-w-md w-full bg-white rounded-3xl p-6 shadow-2xl border border-slate-200 text-center space-y-4"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setPhotoModalOpen(false)}
              className="absolute top-4 right-4 p-2 rounded-full bg-slate-100 text-slate-700 hover:bg-slate-200 transition-colors"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="w-64 h-64 mx-auto rounded-2xl overflow-hidden border-2 border-blue-500 shadow-xl">
              <img
                src="/profile.jpg"
                onError={(e) => { e.target.src = '/profile.png'; }}
                alt="Nag Prathik M G Clear Profile"
                className="w-full h-full object-cover filter contrast-[1.05] brightness-[1.02]"
              />
            </div>

            <div className="space-y-1">
              <h4 className="text-lg font-bold text-slate-900">Nag Prathik M G</h4>
              <p className="text-xs text-slate-500 font-mono">Final Year Information Science & Engg. @ NMIT</p>
              <p className="text-xs text-blue-600 font-semibold pt-1">Polymath Innovae Fellowship Candidate</p>
            </div>
          </div>
        </div>
      )}

    </section>
  );
}
