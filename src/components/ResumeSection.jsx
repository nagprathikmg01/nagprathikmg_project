import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  ExternalLink, 
  Maximize2, 
  Minimize2, 
  CheckCircle2, 
  Award, 
  BookOpen, 
  Briefcase
} from 'lucide-react';

export default function ResumeSection() {
  const [isFullscreen, setIsFullscreen] = useState(false);

  return (
    <section id="resume" className="py-16 lg:py-24 relative bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
          <div className="space-y-3">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-purple-50 border border-purple-200 text-purple-700 text-xs font-mono font-bold">
              <FileText className="w-3.5 h-3.5" />
              <span>Official Document</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
              Curriculum Vitae
            </h2>
            
            <p className="text-slate-600 text-sm max-w-xl">
              Complete academic history, technical projects, publications, and professional background.
            </p>
          </div>

          {/* Prominent Download CTA Requirement */}
          <div className="flex items-center gap-3">
            <a
              href="/resume.pdf"
              download="Nag_Prathik_M_G_Resume.pdf"
              className="px-6 py-3 rounded-xl font-bold text-sm text-white bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 hover:from-blue-700 hover:via-indigo-700 hover:to-purple-700 shadow-lg shadow-blue-500/25 hover:shadow-blue-500/40 transition-all flex items-center gap-2.5 transform hover:-translate-y-0.5"
            >
              <Download className="w-4 h-4 text-white" />
              <span>Download Resume PDF</span>
            </a>

            <a
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="p-3 rounded-xl bg-slate-100 border border-slate-300 hover:bg-slate-200 text-slate-700 transition-all"
              title="Open PDF in new tab"
            >
              <ExternalLink className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Embedded Resume Viewer & Summary Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Column: Interactive PDF Viewer */}
          <div className="lg:col-span-8">
            <div className={`glass-card-light rounded-3xl p-3 border border-slate-200 shadow-xl transition-all ${
              isFullscreen ? 'fixed inset-4 z-50 bg-white flex flex-col p-6' : 'relative'
            }`}>
              
              {/* PDF Viewer Header Controls */}
              <div className="flex items-center justify-between px-3 py-2 border-b border-slate-200 mb-3 text-xs font-mono text-slate-600">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <span className="text-slate-900 font-bold">Nag Prathik M G_Resume.pdf</span>
                </div>
                
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => setIsFullscreen(!isFullscreen)}
                    className="p-1.5 rounded-lg hover:bg-slate-100 text-slate-700 transition-colors flex items-center gap-1 text-[11px] font-semibold"
                  >
                    {isFullscreen ? (
                      <>
                        <Minimize2 className="w-3.5 h-3.5" />
                        <span>Exit Fullscreen</span>
                      </>
                    ) : (
                      <>
                        <Maximize2 className="w-3.5 h-3.5" />
                        <span>Expand View</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              {/* PDF Container */}
              <div className={`w-full bg-slate-100 rounded-2xl overflow-hidden border border-slate-200 ${
                isFullscreen ? 'flex-1 h-full' : 'h-[550px] sm:h-[650px]'
              }`}>
                <object
                  data="/resume.pdf#toolbar=0&navpanes=0"
                  type="application/pdf"
                  className="w-full h-full"
                >
                  <iframe
                    src="/resume.pdf#toolbar=0"
                    className="w-full h-full border-0"
                    title="Nag Prathik M G Resume"
                  >
                    <div className="p-8 text-center space-y-4">
                      <p className="text-slate-600">Your browser does not support inline PDF viewing.</p>
                      <a
                        href="/resume.pdf"
                        target="_blank"
                        className="px-4 py-2 bg-blue-600 text-white rounded-lg text-xs font-semibold"
                      >
                        Click to Download Resume PDF
                      </a>
                    </div>
                  </iframe>
                </object>
              </div>

              {/* Bottom Quick Action Bar inside Viewer */}
              <div className="mt-3 flex items-center justify-between text-xs text-slate-500 px-2 font-mono">
                <span>PDF Format • High Resolution</span>
                <a
                  href="/resume.pdf"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-600 font-bold hover:underline flex items-center gap-1"
                >
                  <span>Open raw PDF file</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

            </div>
          </div>

          {/* Right Column: Key Highlights Summary Card */}
          <div className="lg:col-span-4 space-y-4">
            
            <div className="glass-card-light rounded-3xl p-6 border border-slate-200 shadow-md space-y-5">
              <div className="flex items-center gap-2 text-slate-900 font-bold text-base pb-3 border-b border-slate-200">
                <Briefcase className="w-4 h-4 text-blue-600" />
                <span>Resume At A Glance</span>
              </div>

              {/* Education */}
              <div className="space-y-1.5">
                <div className="text-xs font-mono uppercase tracking-wider text-indigo-700 font-bold flex items-center gap-1">
                  <BookOpen className="w-3.5 h-3.5" />
                  Education
                </div>
                <div className="text-sm font-bold text-slate-900">B.E. Information Science & Eng.</div>
                <div className="text-xs text-slate-600">Nitte Meenakshi Institute of Technology</div>
                <div className="inline-block px-2.5 py-0.5 rounded bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-mono font-bold">
                  CGPA: 8.5 / 10
                </div>
              </div>

              {/* Key Positions */}
              <div className="space-y-2 pt-3 border-t border-slate-200">
                <div className="text-xs font-mono uppercase tracking-wider text-purple-700 font-bold flex items-center gap-1">
                  <Award className="w-3.5 h-3.5" />
                  Fellowship Relevant Roles
                </div>
                <ul className="space-y-2 text-xs text-slate-700 font-medium">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600 shrink-0 mt-0.5" />
                    <span><strong>Google Student Ambassador:</strong> Selected among top 250 students globally.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-indigo-600 shrink-0 mt-0.5" />
                    <span><strong>IBM AI Intern:</strong> Built & fine-tuned enterprise NLP models.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-3.5 h-3.5 text-purple-600 shrink-0 mt-0.5" />
                    <span><strong>Google Cloud Certified:</strong> Cloud architecture practitioner.</span>
                  </li>
                </ul>
              </div>

              {/* Technical Capabilities */}
              <div className="space-y-2 pt-3 border-t border-slate-200">
                <div className="text-xs font-mono uppercase tracking-wider text-blue-700 font-bold">
                  Technical Engine
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {["PyTorch", "C/C++", "PostgreSQL", "Node.js", "LLM Pipelines", "Caching Layers", "Real-Time Telemetry"].map((skill, idx) => (
                    <span key={idx} className="px-2 py-1 rounded-md bg-slate-100 border border-slate-200 text-slate-800 text-[11px] font-mono font-semibold">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>

              {/* Direct Download CTA button inside sidebar */}
              <a
                href="/resume.pdf"
                download="Nag_Prathik_M_G_Resume.pdf"
                className="w-full py-2.5 rounded-xl bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs transition-colors flex items-center justify-center gap-2 shadow-md"
              >
                <Download className="w-3.5 h-3.5 text-blue-400" />
                <span>Download Resume PDF</span>
              </a>

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
