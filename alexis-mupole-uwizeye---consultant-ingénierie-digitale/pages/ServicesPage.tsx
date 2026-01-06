
import React from 'react';
import { Page, useTranslation } from '../App';

interface ServicesPageProps {
  onNavigate: (page: Page) => void;
}

const ServicesPage: React.FC<ServicesPageProps> = ({ onNavigate }) => {
  const { t } = useTranslation();

  return (
    <div className="bg-white min-h-screen animate-entrance">
      {/* Header */}
      <section className="py-16 lg:py-24 bg-slate-950 text-white text-center px-4">
        <h1 className="text-3xl lg:text-5xl font-black mb-6 tracking-tight uppercase italic">{t.services.title}</h1>
        <p className="text-base lg:text-lg text-slate-400 max-w-2xl mx-auto font-medium">
          {t.services.desc}
        </p>
      </section>

      {/* Services IT de Base */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl lg:text-2xl font-black text-slate-900 uppercase italic mb-12 border-l-4 border-blue-600 pl-6">
            {t.services.infra.title}
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <SimpleCard 
              title={t.services.infra.os.t}
              desc={t.services.infra.os.d}
              icon="💿"
            />
            <SimpleCard 
              title={t.services.infra.maintenance.t}
              desc={t.services.infra.maintenance.d}
              icon="🛠️"
            />
            <SimpleCard 
              title={t.services.infra.data.t}
              desc={t.services.infra.data.d}
              icon="💾"
            />
          </div>
        </div>
      </section>

      {/* Services Web */}
      <section className="py-20 bg-slate-50">
        <div className="max-w-7xl mx-auto px-4">
          <h2 className="text-xl lg:text-2xl font-black text-slate-900 uppercase italic mb-12 border-l-4 border-blue-600 pl-6">
            {t.services.web.title}
          </h2>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <div className="bg-white p-10 rounded-[2rem] border border-slate-200 shadow-sm">
              <div className="text-3xl mb-6">🚀</div>
              <h3 className="text-xl font-bold mb-4 uppercase">{t.services.web.apps.t}</h3>
              <p className="text-slate-600 text-sm leading-relaxed mb-6">{t.services.web.apps.d}</p>
              <div className="h-1 w-12 bg-blue-600 rounded-full"></div>
            </div>
            <div className="bg-slate-950 p-10 rounded-[2rem] text-white shadow-xl">
              <div className="text-3xl mb-6">💻</div>
              <h3 className="text-xl font-bold mb-4 uppercase text-blue-400">{t.services.web.stack.t}</h3>
              <p className="text-slate-400 text-sm leading-relaxed mb-8">{t.services.web.stack.d}</p>
              <div className="flex flex-wrap gap-2">
                {["Laravel", "Next.js", "Vue", "PHP", "SQL", "JS", "Bootstrap", "Tailwind"].map(tech => (
                  <span key={tech} className="px-3 py-1 bg-white/10 rounded-lg text-[9px] font-black uppercase tracking-widest">{tech}</span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Simple */}
      <section className="py-20 text-center px-4">
        <button 
          onClick={() => onNavigate('contact')}
          className="px-12 py-5 bg-blue-600 text-white font-black rounded-2xl hover:bg-slate-950 transition-all uppercase tracking-widest text-xs shadow-lg"
        >
          {t.contact.form.send} a message
        </button>
      </section>
    </div>
  );
};

const SimpleCard: React.FC<{title: string, desc: string, icon: string}> = ({title, desc, icon}) => (
  <div className="p-8 bg-white border border-slate-100 rounded-[2rem] shadow-sm hover:shadow-md transition-shadow flex flex-col items-center text-center">
    <div className="text-4xl mb-6">{icon}</div>
    <h3 className="text-lg font-bold mb-4 uppercase tracking-tight">{title}</h3>
    <p className="text-sm text-slate-500 leading-relaxed">{desc}</p>
  </div>
);

export default ServicesPage;
