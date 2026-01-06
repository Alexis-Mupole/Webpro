
import React from 'react';

const AfricaFocus: React.FC = () => {
  return (
    <section id="africa" className="py-20 bg-emerald-950 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <div>
            <span className="inline-block px-3 py-1 rounded-full bg-emerald-500/20 text-emerald-400 text-sm font-semibold mb-4 border border-emerald-500/30">
              Solutions Spécifiques Afrique
            </span>
            <h2 className="text-3xl lg:text-4xl font-bold mb-6">Adapté aux Contraintes Locales</h2>
            <p className="text-emerald-100/70 text-lg mb-8">
              En Afrique, le numérique doit être robuste et flexible. Mes solutions intègrent les spécificités
              du terrain pour garantir un fonctionnement optimal même en conditions dégradées.
            </p>
            
            <ul className="space-y-6">
              <li className="flex items-start">
                <div className="bg-emerald-500/20 p-2 rounded-lg mr-4 border border-emerald-500/30">
                  <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 18h.01M8 21h8a2 2 0 002-2V5a2 2 0 00-2-2H8a2 2 0 00-2 2v14a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-emerald-200">Connectivité Limitée</h4>
                  <p className="text-sm text-emerald-100/60">Sites web ultra-légers et applications fonctionnant hors-ligne avec synchronisation intelligente.</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-emerald-500/20 p-2 rounded-lg mr-4 border border-emerald-500/30">
                  <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-emerald-200">Paiements Mobiles</h4>
                  <p className="text-sm text-emerald-100/60">Intégration directe de M-Pesa et Orange Money pour vos facturations et ventes en ligne.</p>
                </div>
              </li>
              <li className="flex items-start">
                <div className="bg-emerald-500/20 p-2 rounded-lg mr-4 border border-emerald-500/30">
                  <svg className="w-6 h-6 text-emerald-400" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                  </svg>
                </div>
                <div>
                  <h4 className="font-bold text-emerald-200">Énergie & Matériel</h4>
                  <p className="text-sm text-emerald-100/60">Sauvegardes automatiques en cas de coupure et optimisation logicielle pour les PC plus anciens.</p>
                </div>
              </li>
            </ul>
          </div>
          
          <div className="relative">
            <div className="bg-emerald-800 rounded-2xl p-8 relative overflow-hidden">
               <div className="grid grid-cols-2 gap-4 relative z-10">
                  <div className="bg-emerald-700/50 p-4 rounded-xl border border-emerald-600/30 text-center">
                    <span className="block text-2xl font-bold mb-1">99%</span>
                    <span className="text-xs uppercase tracking-widest text-emerald-300">Compatibilité Mobile</span>
                  </div>
                  <div className="bg-emerald-700/50 p-4 rounded-xl border border-emerald-600/30 text-center">
                    <span className="block text-2xl font-bold mb-1">Sans Connexion</span>
                    <span className="text-xs uppercase tracking-widest text-emerald-300">Mode Offline</span>
                  </div>
                  <div className="bg-emerald-700/50 p-4 rounded-xl border border-emerald-600/30 text-center">
                    <span className="block text-2xl font-bold mb-1">Open Source</span>
                    <span className="text-xs uppercase tracking-widest text-emerald-300">Coût Réduit</span>
                  </div>
                  <div className="bg-emerald-700/50 p-4 rounded-xl border border-emerald-600/30 text-center">
                    <span className="block text-2xl font-bold mb-1">Local</span>
                    <span className="text-xs uppercase tracking-widest text-emerald-300">Support 24/7</span>
                  </div>
               </div>
               <img className="absolute bottom-0 right-0 h-48 w-48 opacity-10 pointer-events-none" src="https://picsum.photos/400/400?grayscale" alt="" />
            </div>
            <div className="mt-8 bg-white/5 p-4 rounded-xl border border-white/10 italic text-emerald-300/80 text-center">
              "En Afrique, on ne cherche pas le gadget, on cherche l'outil qui fonctionne."
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AfricaFocus;
