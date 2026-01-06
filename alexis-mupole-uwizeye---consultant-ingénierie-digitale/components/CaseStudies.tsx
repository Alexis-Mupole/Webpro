
import React from 'react';
import { CaseStudy } from '../types';

const cases: CaseStudy[] = [
  {
    client: "Commerce Local",
    title: "Vente & Stock Digital",
    description: "Modernisation d'un point de vente pour un suivi précis sur Excel.",
    features: ["Catalogue Excel", "Suivi de stock mobile", "Modèle de facture", "Localisation Maps"]
  },
  {
    client: "Étudiant & Particulier",
    title: "Support & Optimisation PC",
    description: "Nettoyage complet et sécurisation de postes de travail.",
    features: ["Nettoyage système", "Antivirus pro", "Récupération Data", "Formation Cloud"]
  },
  {
    client: "Petit Bureau",
    title: "Installation Réseau WiFi",
    description: "Configuration d'un réseau stable pour 5 postes partagés.",
    features: ["WiFi double bande", "Partage d'imprimante", "Filtrage web", "Sauvegarde NAS"]
  }
];

const CaseStudies: React.FC = () => {
  return (
    <section id="cases" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
          <div className="mb-6 md:mb-0">
            <h2 className="text-3xl font-bold mb-4">Exemples d'Interventions</h2>
            <p className="text-slate-600 max-w-lg">Aperçu de ce que je réalise régulièrement pour mes clients locaux.</p>
          </div>
          <div className="flex space-x-2">
             <div className="px-4 py-2 rounded-full border border-slate-200 text-xs font-medium text-slate-600 uppercase">RDC</div>
             <div className="px-4 py-2 rounded-full border border-slate-200 text-xs font-medium text-slate-600 uppercase">Ouganda</div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {cases.map((cs, idx) => (
            <div key={idx} className="group overflow-hidden rounded-2xl bg-slate-50 border border-slate-100 hover:border-orange-200 transition-colors">
              <div className="p-8">
                <span className="text-orange-600 text-[10px] font-bold uppercase tracking-widest mb-2 block">{cs.client}</span>
                <h3 className="text-xl font-bold mb-3">{cs.title}</h3>
                <p className="text-slate-500 text-sm mb-6 leading-relaxed">{cs.description}</p>
                <div className="flex flex-wrap gap-2">
                  {cs.features.map((f, fIdx) => (
                    <span key={fIdx} className="bg-white px-2 py-1 rounded text-[9px] font-bold border border-slate-100 shadow-sm text-slate-400">{f}</span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default CaseStudies;
