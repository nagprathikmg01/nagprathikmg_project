import React from 'react';
import { Sparkles, Quote, Layers, Brain, Zap } from 'lucide-react';

export default function EssaySection() {
  const pillars = [
    { title: "Systems Architecture", icon: Layers, desc: "Low-level performance & pipeline optimization" },
    { title: "Behavioral Psychology", icon: Brain, desc: "User intuition & human-AI experience" },
    { title: "Rapid AI Prototyping", icon: Zap, desc: "LLMs, PyTorch & instant deployment" }
  ];

  return (
    <section id="essay" className="py-16 lg:py-24 relative bg-slate-50 border-b border-slate-200">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-indigo-50 border border-indigo-200 text-indigo-700 text-xs font-mono font-bold">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Fellowship Application Essay</span>
          </div>

          {/* Exact Question Heading Requirement */}
          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight leading-tight">
            “What makes you want to build like a polymath?”
          </h2>
          
          <p className="text-slate-600 text-sm font-mono font-semibold">
            Candidate Response • 100-Word Core Philosophy
          </p>
        </div>

        {/* Highlighted Light Glassmorphism Quote Card */}
        <div className="relative p-1 rounded-3xl bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 shadow-xl">
          <div className="bg-white rounded-[22px] p-6 sm:p-10 border border-slate-200 relative overflow-hidden">
            
            {/* Header Badge Inside Card */}
            <div className="flex items-center justify-between mb-6 pb-4 border-b border-slate-200">
              <div className="flex items-center gap-2">
                <div className="w-2.5 h-2.5 rounded-full bg-blue-600 animate-pulse"></div>
                <span className="text-xs font-mono font-bold text-slate-800 uppercase tracking-wider">
                  Polymath Innovae Fellowship Statement
                </span>
              </div>
              <span className="px-2.5 py-1 rounded-md bg-slate-100 text-slate-700 text-[11px] font-mono font-bold">
                100 Words Verbatim
              </span>
            </div>

            {/* Exact Text Answer Requirement */}
            <blockquote className="relative z-10 text-base sm:text-lg lg:text-xl text-slate-900 font-medium leading-relaxed tracking-tight space-y-4">
              <p className="before:content-['“'] after:content-['”'] before:text-blue-600 after:text-blue-600 before:font-serif after:font-serif">
                Building like a polymath means refusing to view technology in a vacuum. Real-world impact happens at the intersection of systems architecture, behavioral psychology, and rapid AI prototyping. In my projects—from optimizing transformer models for real-time drone telemetry to orchestrating LLMs and caching layers in full-stack platforms—the biggest breakthroughs came from connecting data logic with user intuition. I want to build like a polymath because the future belongs to builders who can synthesize cross-functional domains, diagnose root bottlenecks, and ship resilient, AI-first systems that solve complex business challenges.
              </p>
            </blockquote>

            {/* Key Pillars Breakdown */}
            <div className="mt-8 pt-6 border-t border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-4">
              {pillars.map((item, idx) => {
                const IconC = item.icon;
                return (
                  <div key={idx} className="p-3.5 rounded-xl bg-slate-50 border border-slate-200 flex items-center gap-3">
                    <div className="p-2 rounded-lg bg-blue-100 text-blue-700 shrink-0">
                      <IconC className="w-4 h-4" />
                    </div>
                    <div>
                      <div className="text-xs font-bold text-slate-900 font-mono">{item.title}</div>
                      <div className="text-[10px] text-slate-600">{item.desc}</div>
                    </div>
                  </div>
                );
              })}
            </div>

          </div>
        </div>

      </div>
    </section>
  );
}
