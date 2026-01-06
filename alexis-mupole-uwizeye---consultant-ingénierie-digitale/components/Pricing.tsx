
import React from 'react';
import { PricingPlan } from '../types';
import { Page } from '../App';

interface PricingProps {
  onNavigate: (page: Page) => void;
}

const plans: PricingPlan[] = [
  {
    name: "Service Particulier",
    target: "Individus & Étudiants",
    features: [
      "Diagnostic technique gratuit",
      "Réparation logicielle PC/Tel",
      "Aide aux outils numériques",
      "Support par message (WhatsApp)"
    ],
    note: "Tarif horaire très accessible"
  },
  {
    name: "Support Commerce",
    target: "Boutiques & TPE",
    features: [
      "Maintenance réseau WiFi",
      "Suivi de stock (Excel)",
      "Facturation simple",
      "Visites de contrôle mensuelles"
    ],
    note: "Idéal pour commerçants locaux"
  },
  {
    name: "Projet Sur-Mesure",
    target: "Besoins Spécifiques",
    features: [
      "Analyse de projet détaillée",
      "Développement de site vitrine",
      "Automatisation de gestion",
      "Formation du personnel"
    ],
    note: "Devis selon la complexité"
  }
];

const Pricing: React.FC<PricingProps> = ({ onNavigate }) => {
  return (
    <section id="pricing" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Tarification Transparente</h2>
          <p className="text-slate-600">Des options flexibles adaptées à la réalité économique locale.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {plans.map((plan, idx) => (
            <div key={idx} className={`bg-white rounded-2xl p-8 border ${idx === 1 ? 'border-orange-500 ring-4 ring-orange-500/10 md:scale-105 z-10' : 'border-slate-200'} shadow-sm flex flex-col`}>
              {idx === 1 && (
                <span className="self-start px-3 py-1 bg-orange-500 text-white text-[10px] uppercase font-bold rounded-full mb-4">Conseillé</span>
              )}
              <h3 className="text-2xl font-bold mb-1">{plan.name}</h3>
              <p className="text-orange-600 font-semibold text-sm mb-6">{plan.target}</p>
              
              <ul className="space-y-4 mb-8 flex-grow">
                {plan.features.map((feature, fIdx) => (
                  <li key={fIdx} className="flex items-start text-sm text-slate-600">
                    <svg className="w-5 h-5 mr-3 text-slate-400 flex-shrink-0" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                    {feature}
                  </li>
                ))}
              </ul>

              <div className="mt-auto">
                <p className="text-xs text-slate-400 mb-6 italic">{plan.note}</p>
                <button
                  onClick={() => onNavigate('contact')}
                  className={`block w-full text-center py-3 rounded-lg font-bold transition-all ${
                    idx === 1 
                      ? 'bg-orange-500 text-slate-900 hover:bg-orange-600' 
                      : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                  }`}
                >
                  Me contacter
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 text-center text-sm text-slate-500">
          * Première consultation de 30 minutes gratuite.
        </div>
      </div>
    </section>
  );
};

export default Pricing;
