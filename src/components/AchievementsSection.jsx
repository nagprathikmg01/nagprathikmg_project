import React from 'react';
import { Award, ShieldCheck, Cpu, GraduationCap, Flame, CheckCircle2, ExternalLink, Zap, Star } from 'lucide-react';

export default function AchievementsSection() {
  const achievements = [
    {
      title: "Google Student Ambassador",
      badge: "Top 250 Globally",
      desc: "Selected into Google's premier global ambassador cohort, leading technical developer initiatives and representing Google Cloud technologies on campus.",
      metrics: "Top 250 Worldwide • Campus Tech Leader",
      icon: ShieldCheck,
      color: "border-blue-200 bg-blue-50/60 text-blue-900",
      accent: "text-blue-600 bg-blue-100 border-blue-200"
    },
    {
      title: "IBM AI Intern",
      badge: "Industry R&D",
      desc: "Architected end-to-end artificial intelligence models and enterprise NLP workflows, combining data preprocessing with production-grade backend logic.",
      metrics: "Enterprise NLP • Model Optimization",
      icon: Cpu,
      color: "border-indigo-200 bg-indigo-50/60 text-indigo-900",
      accent: "text-indigo-600 bg-indigo-100 border-indigo-200"
    },
    {
      title: "Google Cloud Certified Practitioner",
      badge: "Cloud Infrastructure",
      desc: "Validated hands-on expertise in cloud architecture, containerized microservices, distributed caching, and scalable infrastructure deployment.",
      metrics: "GCP Infrastructure • Systems Design",
      icon: Award,
      color: "border-purple-200 bg-purple-50/60 text-purple-900",
      accent: "text-purple-600 bg-purple-100 border-purple-200"
    },
    {
      title: "Academic Excellence @ NMIT",
      badge: "CGPA: 8.5 / 10",
      desc: "Consistently top-performing student in Information Science & Engineering at Nitte Meenakshi Institute of Technology with core focus on systems architecture.",
      metrics: "CGPA 8.5 • Information Science & Engg",
      icon: GraduationCap,
      color: "border-emerald-200 bg-emerald-50/60 text-emerald-900",
      accent: "text-emerald-600 bg-emerald-100 border-emerald-200"
    },
    {
      title: "Real-Time Drone Telemetry Optimization",
      badge: "Flagship AI Project",
      desc: "Optimized transformer deep learning models for real-time edge processing on aerial drone telemetry streams, dramatically reducing latency.",
      metrics: "PyTorch • Edge AI Telemetry",
      icon: Flame,
      color: "border-rose-200 bg-rose-50/60 text-rose-900",
      accent: "text-rose-600 bg-rose-100 border-rose-200"
    },
    {
      title: "Full-Stack LLM Caching Architecture",
      badge: "Systems & Product",
      desc: "Orchestrated large language model response pipelines with high-speed Redis caching layers and PostgreSQL data logic for seamless user UX.",
      metrics: "Node.js • PostgreSQL • LLM Caching",
      icon: Zap,
      color: "border-amber-200 bg-amber-50/60 text-amber-900",
      accent: "text-amber-600 bg-amber-100 border-amber-200"
    }
  ];

  return (
    <section id="achievements" className="py-16 lg:py-24 relative bg-slate-50 border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-amber-50 border border-amber-200 text-amber-800 text-xs font-mono font-bold">
            <Star className="w-3.5 h-3.5 text-amber-600 fill-amber-500" />
            <span>Honors & Key Milestones</span>
          </div>

          <h2 className="text-3xl sm:text-4xl font-extrabold text-slate-900 tracking-tight">
            Key Achievements & Track Record
          </h2>
          
          <p className="text-slate-600 text-sm sm:text-base max-w-2xl mx-auto">
            A highlighted showcase of competitive selections, industry experience, certifications, and technical breakthroughs.
          </p>
        </div>

        {/* 6-Card Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {achievements.map((item, idx) => {
            const IconComp = item.icon;
            return (
              <div 
                key={idx}
                className={`p-6 rounded-3xl border ${item.color} backdrop-blur-md shadow-sm hover:shadow-lg transition-all hover:-translate-y-1 flex flex-col justify-between group`}
              >
                <div className="space-y-4">
                  {/* Top Badge & Icon */}
                  <div className="flex items-center justify-between">
                    <div className={`p-3 rounded-2xl border ${item.accent} shadow-xs`}>
                      <IconComp className="w-5 h-5" />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-mono font-bold bg-white text-slate-800 border border-slate-200 shadow-xs">
                      {item.badge}
                    </span>
                  </div>

                  {/* Title & Description */}
                  <div className="space-y-2">
                    <h3 className="text-lg font-extrabold text-slate-900 tracking-tight group-hover:text-blue-700 transition-colors">
                      {item.title}
                    </h3>
                    <p className="text-xs text-slate-700 leading-relaxed font-normal">
                      {item.desc}
                    </p>
                  </div>
                </div>

                {/* Footer Metrics */}
                <div className="mt-5 pt-4 border-t border-slate-200/80 flex items-center justify-between text-[11px] font-mono text-slate-600">
                  <span className="flex items-center gap-1 font-semibold">
                    <CheckCircle2 className="w-3.5 h-3.5 text-blue-600" />
                    {item.metrics}
                  </span>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
