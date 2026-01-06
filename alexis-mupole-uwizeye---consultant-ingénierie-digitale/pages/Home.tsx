
import React from 'react';
import Hero from '../components/Hero';
import { Page, useTranslation } from '../App';

interface HomeProps {
  onNavigate: (page: Page) => void;
}

const Home: React.FC<HomeProps> = ({ onNavigate }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white">
      <Hero onNavigate={onNavigate} />
      
      {/* Philosophie */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4 text-center">
          <div className="max-w-3xl mx-auto mb-16 animate-entrance">
            <h2 className="text-[10px] font-black text-blue-600 uppercase tracking-[0.4em] mb-4">{t.home.vision}</h2>
            <p className="text-2xl lg:text-3xl font-bold text-slate-950 leading-tight italic px-4">
              {t.home.visionText}
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <ValueCard 
              title={t.home.values.analysis.t} 
              desc={t.home.values.analysis.d}
              icon="💬"
              delay="0"
            />
            <ValueCard 
              title={t.home.values.rigor.t} 
              desc={t.home.values.rigor.d}
              icon="✅"
              delay="150"
            />
            <ValueCard 
              title={t.home.values.support.t} 
              desc={t.home.values.support.d}
              icon="👨‍🏫"
              delay="300"
            />
          </div>
        </div>
      </section>

      {/* Mes Outils (Simple) */}
      <section className="py-24 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
             <h2 className="text-3xl font-black text-slate-900 uppercase italic tracking-tighter">{t.home.stack}</h2>
             <p className="text-slate-500 font-medium mt-2 text-sm">{t.home.stackDesc}</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            <TechSimpleBadge label="Next.js" />
            <TechSimpleBadge label="Vue.js" />
            <TechSimpleBadge label="Laravel" />
            <TechSimpleBadge label="PHP" />
            <TechSimpleBadge label="SQL" />
            <TechSimpleBadge label="JavaScript" />
            <TechSimpleBadge label="HTML / CSS" />
            <TechSimpleBadge label="Bootstrap" />
            <TechSimpleBadge label="Windows" />
            <TechSimpleBadge label="Linux" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-24 bg-slate-50 text-center px-4">
        <div className="max-w-2xl mx-auto">
          <h2 className="text-3xl font-black text-slate-900 mb-8 italic uppercase tracking-tighter">Besoin d'aide ?</h2>
          <p className="text-slate-500 mb-10 text-sm leading-relaxed font-medium">
            Si vous avez un problème avec votre ordinateur ou si vous voulez créer un site web simple, je suis là pour vous aider.
          </p>
          <button 
            onClick={() => onNavigate('contact')}
            className="px-12 py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-slate-900 transition-all uppercase tracking-widest text-[11px] shadow-lg"
          >
            {t.hero.ctaPrimary}
          </button>
        </div>
      </section>
    </div>
  );
};

const ValueCard: React.FC<{title: string, desc: string, icon: string, delay: string}> = ({title, desc, icon, delay}) => (
  <div className={`bg-white p-10 rounded-[2rem] border border-slate-100 shadow-sm animate-entrance`} style={{ animationDelay: `${delay}ms` }}>
    <div className="text-3xl mb-6">{icon}</div>
    <h3 className="text-lg font-bold text-slate-900 mb-3 uppercase tracking-tight">{title}</h3>
    <p className="text-slate-500 text-xs leading-relaxed">{desc}</p>
  </div>
);

const TechSimpleBadge: React.FC<{label: string}> = ({label}) => (
  <div className="bg-slate-50 p-6 rounded-2xl border border-slate-100 text-center hover:bg-white hover:border-blue-600 transition-all group">
    <div className="text-xs font-black text-slate-900 uppercase tracking-tight group-hover:text-blue-600">{label}</div>
  </div>
);

export default Home;
