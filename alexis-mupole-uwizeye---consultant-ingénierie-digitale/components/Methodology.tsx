
import React from 'react';

const Methodology: React.FC = () => {
  const steps = [
    { title: "Discussion initiale", desc: "Étude gratuite de votre besoin informatique ou bureautique." },
    { title: "Planification", desc: "Proposition d'une solution sur-mesure (Excel, Web, Logiciel)." },
    { title: "Mise en œuvre", desc: "Travail rigoureux et tests de bon fonctionnement." },
    { title: "Passation", desc: "Je vous forme à l'utilisation pour une autonomie totale." }
  ];

  return (
    <section id="methodology" className="py-24 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-20 animate-in fade-in duration-1000">
          <h2 className="text-3xl font-extrabold mb-4 text-slate-900 uppercase tracking-widest text-[10px]">Mon Processus</h2>
          <p className="text-slate-500 text-lg">Efficace, transparent et pédagogique.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
          {steps.map((step, idx) => (
            <div key={idx} className="relative text-center group animate-in fade-in slide-in-from-bottom-8 duration-700" style={{animationDelay: `${idx * 150}ms`}}>
              <div className="w-16 h-16 bg-slate-50 border border-slate-100 text-slate-900 rounded-[1.5rem] flex items-center justify-center mx-auto mb-8 text-xl font-bold shadow-sm group-hover:bg-slate-900 group-hover:text-white transition-all duration-500 group-hover:rotate-6">
                0{idx + 1}
              </div>
              <h3 className="text-lg font-bold mb-4">{step.title}</h3>
              <p className="text-sm text-slate-500 leading-relaxed px-4">{step.desc}</p>
              {idx < steps.length - 1 && (
                <div className="hidden md:block absolute top-8 left-[calc(50%+3rem)] w-[calc(100%-6rem)] h-px bg-slate-100"></div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Methodology;
