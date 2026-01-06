
import React from 'react';
import { Page, useTranslation } from '../App';

interface HeroProps {
  onNavigate: (page: Page) => void;
}

const Hero: React.FC<HeroProps> = ({ onNavigate }) => {
  const { t } = useTranslation();
  const profileImage = "https://lh3.googleusercontent.com/d/1-Dk6FbemwhONsrAHmBmbWUCyu33TfW8l";

  return (
    <section className="relative bg-white text-slate-900 py-12 lg:py-32 overflow-hidden perspective-2000">
      <div className="absolute top-20 -right-20 w-96 h-96 bg-blue-500/5 rounded-full blur-[100px] float-slow"></div>
      <div className="absolute -bottom-20 -left-20 w-[30rem] h-[30rem] bg-slate-900/5 rounded-full blur-[120px] float-slow" style={{ animationDelay: '-4s' }}></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
          <div className="animate-entrance text-center lg:text-left">
            <div className="inline-flex items-center px-4 py-2 rounded-full bg-blue-50 border border-blue-100 mb-8">
              <span className="w-2 h-2 bg-blue-600 rounded-full animate-pulse mr-3"></span>
              <span className="text-[9px] font-black uppercase tracking-[0.2em] text-blue-700">{t.hero.badge}</span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black mb-8 leading-[1.05] tracking-tighter text-slate-950 italic">
              {t.hero.title}<span className="text-blue-600">{t.hero.titleAccent}</span>.
            </h1>
            
            <p className="text-base sm:text-lg lg:text-xl text-slate-500 mb-10 leading-relaxed max-w-xl mx-auto lg:mx-0">
              {t.hero.desc}
            </p>

            <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
              <button
                onClick={() => onNavigate('contact')}
                className="inline-flex items-center justify-center px-10 py-5 bg-slate-950 text-white text-xs font-black rounded-2xl hover:bg-blue-600 transition-all shadow-2xl hover:-translate-y-1 uppercase tracking-widest"
              >
                {t.hero.ctaPrimary}
              </button>
              <button
                onClick={() => onNavigate('services')}
                className="inline-flex items-center justify-center px-10 py-5 bg-white border border-slate-200 text-slate-900 text-xs font-black rounded-2xl hover:bg-slate-50 transition-all uppercase tracking-widest"
              >
                {t.hero.ctaSecondary}
              </button>
            </div>
          </div>
          
          <div className="relative animate-entrance delay-300 flex justify-center perspective-2000 mt-12 lg:mt-0">
            <div className="card-3d preserve-3d relative z-10 w-full max-w-[320px] sm:max-w-[400px] aspect-[4/5] rounded-[2.5rem] lg:rounded-[3rem] overflow-hidden border-[12px] lg:border-[16px] border-white shadow-[0_40px_80px_rgba(15,23,42,0.1)]">
              <img 
                src={profileImage} 
                alt="Alexis Mupole Uwizeye" 
                className="w-full h-full object-cover object-top scale-105"
                style={{ transform: 'translateZ(30px)' }}
                onError={(e) => {
                  (e.target as HTMLImageElement).src = "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=2000&auto=format&fit=crop";
                }}
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/70 via-transparent to-transparent"></div>
              <div className="absolute bottom-8 left-8 right-8" style={{ transform: 'translateZ(60px)' }}>
                <div className="text-white text-[9px] font-black uppercase tracking-[0.4em] mb-3 opacity-80">{t.hero.tagline}</div>
                <div className="h-1 w-16 bg-blue-600 rounded-full"></div>
              </div>
            </div>
            
            <div className="absolute -bottom-6 -right-6 w-48 h-48 bg-slate-950/5 rounded-[3rem] -z-10 rotate-12 hidden sm:block"></div>
            <div className="absolute -top-6 -left-6 w-32 h-32 bg-blue-600/5 rounded-[2rem] -z-10 -rotate-6 hidden sm:block"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Hero;
