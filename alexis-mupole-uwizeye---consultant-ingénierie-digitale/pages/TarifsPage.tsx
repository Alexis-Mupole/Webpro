
import React from 'react';
import { Page } from '../App';

interface TarifsPageProps {
  onNavigate: (page: Page) => void;
}

const TarifsPage: React.FC<TarifsPageProps> = ({ onNavigate }) => {
  return (
    <div className="bg-white min-h-screen animate-entrance">
      <section className="py-24 bg-slate-50 border-b border-slate-100 px-4">
        <div className="max-w-7xl mx-auto text-center">
          <h1 className="text-5xl lg:text-7xl font-black mb-8 text-slate-950 tracking-tighter italic uppercase">Tarifs & Engagement</h1>
          <p className="text-xl text-slate-500 max-w-2xl mx-auto leading-relaxed">
            Des options flexibles et transparentes, conçues pour être accessibles aux ONG, entreprises et particuliers.
          </p>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10 mb-24 perspective-2000">
            <PlanCard 
              name="Support Particulier"
              target="Étudiants & Individus"
              price="Accessibilité Prioritaire"
              features={["Diagnostic technique gratuit", "Maintenance logicielle", "Aide aux services en ligne", "Support WhatsApp Pro"]}
              note="Tarification solidaire."
            />
            <PlanCard 
              name="Expertise Business"
              target="PME & Boutiques locales"
              price="Forfait Adapté"
              features={["Gestion de stock Excel", "Sécurisation réseau WiFi", "Facturation simplifiée", "Maintenance préventive"]}
              highlight
            />
            <PlanCard 
              name="Mission Stratégique"
              target="ONG & Grandes Structures"
              price="Sur Devis"
              features={["Architecture Web Cloud", "Collecte Kobo Ecosystem", "Formation du personnel", "Rapports d'activités pro"]}
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-stretch">
            <div className="bg-slate-950 p-12 rounded-[3rem] text-white relative overflow-hidden">
               <div className="absolute top-0 right-0 w-48 h-48 bg-blue-600/10 blur-3xl"></div>
               <h3 className="text-2xl font-black mb-8 italic uppercase tracking-tight">Accompagnement Inclus</h3>
               <p className="text-slate-400 mb-10 text-sm">Chaque intervention majeure inclut un support post-livraison pour garantir votre sérénité.</p>
               <ul className="space-y-6">
                 <li className="flex items-center text-sm font-bold uppercase tracking-wider"><span className="w-2 h-2 bg-blue-600 rounded-full mr-4"></span> 30 jours de suivi technique</li>
                 <li className="flex items-center text-sm font-bold uppercase tracking-wider"><span className="w-2 h-2 bg-blue-600 rounded-full mr-4"></span> Documentation simplifiée</li>
                 <li className="flex items-center text-sm font-bold uppercase tracking-wider"><span className="w-2 h-2 bg-blue-600 rounded-full mr-4"></span> Hotline d'urgence prioritaires</li>
               </ul>
            </div>
            
            <div className="bg-blue-600 p-12 rounded-[3rem] text-white">
               <h3 className="text-2xl font-black mb-8 italic uppercase tracking-tight">Première Étape Gratuite</h3>
               <p className="text-blue-100 mb-10 text-sm">J'offre une consultation de 30 minutes pour analyser vos besoins sans aucun engagement.</p>
               <button 
                onClick={() => window.scrollTo(0, 0)} // Simule navigation ou scroll
                className="w-full py-5 bg-white text-blue-600 font-black rounded-2xl uppercase tracking-widest text-xs hover:bg-slate-950 hover:text-white transition-all shadow-xl"
               >
                 Réserver mon créneau
               </button>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const PlanCard: React.FC<{name: string, target: string, price: string, features: string[], highlight?: boolean, note?: string}> = ({name, target, price, features, highlight, note}) => (
  <div className={`card-3d preserve-3d p-12 rounded-[3rem] border transition-all flex flex-col h-full ${highlight ? 'bg-slate-950 text-white border-blue-600 shadow-3xl transform scale-105' : 'bg-white text-slate-950 border-slate-100 shadow-sm'}`}>
    <div className="mb-10">
      <h3 className="text-2xl font-black mb-1 uppercase tracking-tighter italic">{name}</h3>
      <p className={`text-[10px] font-black uppercase tracking-[0.3em] ${highlight ? 'text-blue-400' : 'text-slate-400'}`}>{target}</p>
    </div>
    
    <div className="mb-12">
      <div className={`text-3xl font-black tracking-tight ${highlight ? 'text-white' : 'text-blue-600'}`}>{price}</div>
    </div>

    <ul className="space-y-6 mb-12 flex-grow">
      {features.map(f => (
        <li key={f} className="flex items-center text-xs font-bold uppercase tracking-tight">
          <span className={`w-1.5 h-1.5 rounded-full mr-4 ${highlight ? 'bg-blue-600' : 'bg-blue-100'}`}></span> {f}
        </li>
      ))}
    </ul>

    {note && <p className="text-[10px] text-slate-400 italic mb-6">{note}</p>}

    <button className={`w-full py-4 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${highlight ? 'bg-blue-600 hover:bg-white hover:text-blue-600' : 'bg-slate-100 hover:bg-slate-950 hover:text-white'}`}>
      Demander un devis
    </button>
  </div>
);

export default TarifsPage;