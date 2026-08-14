import React from 'react';
import { UserCheck, Brain, Layers, Cpu, Code, Shield, Compass, TrendingUp, CheckCircle } from 'lucide-react';

export default function AboutSection() {
  const dimensions = [
    {
      title: "Cross-Domain Curiosity & Synthesis",
      desc: "Synthesizing transformer model architectures, real-time drone telemetry, and user UX intuition into unified systems.",
      icon: Compass,
      color: "bg-blue-50 text-blue-700 border-blue-200"
    },
    {
      title: "AI & Deep Learning Literacy",
      desc: "Practical model optimization with PyTorch, fine-tuning LLMs, and deploying inference pipelines over low-latency caching layers.",
      icon: Cpu,
      color: "bg-indigo-50 text-indigo-700 border-indigo-200"
    },
    {
      title: "Systems Thinking & Workflows",
      desc: "Deconstructing complex end-to-end data flows, identifying bottlenecks, and orchestrating resilient backend micro-services.",
      icon: Layers,
      color: "bg-purple-50 text-purple-700 border-purple-200"
    },
    {
      title: "Software & Cloud Architecture",
      desc: "Google Cloud Certified expertise in C/C++, Java, PostgreSQL, and Node.js for high-throughput computing.",
      icon: Code,
      color: "bg-emerald-50 text-emerald-700 border-emerald-200"
    }
  ];

  return (
    <section id="about" className="py-16 lg:py-20 relative bg-white border-y border-slate-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 border border-blue-200 text-blue-700 text-xs font-mono font-bold">
            <UserCheck className="w-3.5 h-3.5" />
            <span>Comprehensive Profile</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Candidate Profile & Polymath Mindset
          </h2>
          
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            A clear, structured breakdown of my background as a final-year Information Science & Engineering student at NMIT.
          </p>
        </div>

        {/* 2-Column Overview & Fellowship Alignment */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
          
          {/* Left Column: Narrative Description */}
          <div className="lg:col-span-6 glass-card-light rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-md space-y-5 flex flex-col justify-between">
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-blue-700 font-bold text-lg border-b border-slate-200 pb-3">
                <Brain className="w-5 h-5" />
                <span>Who I Am & How I Build</span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">
                I am <strong className="text-slate-900">Nag Prathik M G</strong>, a final-year Information Science & Engineering undergraduate at Nitte Meenakshi Institute of Technology (NMIT) with an academic record of <strong className="text-blue-700 font-bold">CGPA 8.5/10</strong>.
              </p>

              <p className="text-sm text-slate-700 leading-relaxed">
                My engineering approach combines low-level systems engineering (C/C++, PostgreSQL, Node.js) with modern AI research (PyTorch transformers, LLM pipelines). I refuse to view software engineering in isolation—real-world breakthroughs require connecting raw data architecture directly with human product intuition.
              </p>

              <p className="text-sm text-slate-700 leading-relaxed">
                Having served as a <strong className="text-slate-900">Google Student Ambassador (Top 250 Globally)</strong> and an <strong className="text-slate-900">IBM AI Intern</strong>, I have cultivated a strong bias toward action, rapid prototyping, and cross-functional leadership.
              </p>
            </div>

            {/* Core Values / Strengths */}
            <div className="pt-4 border-t border-slate-200 grid grid-cols-2 gap-3">
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-900 font-mono">Academic Discipline</div>
                <div className="text-[11px] text-slate-500">CGPA 8.5 @ NMIT</div>
              </div>
              <div className="p-3 rounded-xl bg-slate-50 border border-slate-200">
                <div className="text-xs font-bold text-slate-900 font-mono">Global Recognition</div>
                <div className="text-[11px] text-slate-500">Google & IBM Credentials</div>
              </div>
            </div>
          </div>

          {/* Right Column: 4 Key Polymath Dimensions */}
          <div className="lg:col-span-6 space-y-4">
            <div className="text-xs font-mono font-bold text-slate-500 uppercase tracking-wider mb-2">
              Alignment with Polymath Fellowship Dimensions
            </div>

            <div className="grid grid-cols-1 gap-3.5">
              {dimensions.map((dim, idx) => {
                const IconC = dim.icon;
                return (
                  <div key={idx} className="p-4 rounded-2xl bg-white border border-slate-200 shadow-sm hover:shadow-md transition-all flex items-start gap-4">
                    <div className={`p-2.5 rounded-xl border shrink-0 ${dim.color}`}>
                      <IconC className="w-5 h-5" />
                    </div>
                    <div>
                      <h4 className="text-sm font-bold text-slate-900 mb-1">{dim.title}</h4>
                      <p className="text-xs text-slate-600 leading-relaxed">{dim.desc}</p>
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
