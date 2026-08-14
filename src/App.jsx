import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import AboutSection from './components/AboutSection';
import AchievementsSection from './components/AchievementsSection';
import VideoSection from './components/VideoSection';
import EssaySection from './components/EssaySection';
import ResumeSection from './components/ResumeSection';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-slate-50 text-slate-900 selection:bg-blue-600 selection:text-white font-sans antialiased relative">
      
      {/* Background Soft Gradients */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute -top-40 -left-40 w-[600px] h-[600px] bg-blue-100/50 rounded-full blur-[140px]"></div>
        <div className="absolute top-1/3 -right-40 w-[600px] h-[600px] bg-indigo-100/40 rounded-full blur-[140px]"></div>
      </div>

      <div className="relative z-10">
        <Header />
        <main>
          <Hero />
          <AboutSection />
          <AchievementsSection />
          <VideoSection />
          <EssaySection />
          <ResumeSection />
        </main>
        <Footer />
      </div>

    </div>
  );
}
