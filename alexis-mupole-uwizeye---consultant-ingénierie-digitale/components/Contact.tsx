
import React from 'react';

const Contact: React.FC = () => {
  return (
    <section id="contact" className="py-20 bg-slate-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16">
          <div>
            <h2 className="text-3xl font-bold mb-6 italic text-orange-500">Prêt pour votre transformation digitale ?</h2>
            <p className="text-slate-400 text-lg mb-10">
              Chaque projet commence par une conversation. Parlons de vos besoins réels et trouvons ensemble
              les solutions les plus adaptées.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center group">
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mr-6 group-hover:bg-orange-500 transition-colors">
                  <svg className="w-6 h-6 text-orange-500 group-hover:text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm text-slate-400">Email direct</h4>
                  <a href="mailto:alexismupole@gmail.com" className="text-lg font-bold hover:text-orange-500 transition-colors">alexismupole@gmail.com</a>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mr-6 group-hover:bg-green-500 transition-colors">
                  <svg className="w-6 h-6 text-green-500 group-hover:text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm text-slate-400">WhatsApp / Tel</h4>
                  <a href="tel:+256768949392" className="text-lg font-bold hover:text-green-500 transition-colors">+256 768 949 392</a>
                </div>
              </div>

              <div className="flex items-center group">
                <div className="w-12 h-12 rounded-xl bg-slate-800 flex items-center justify-center mr-6 group-hover:bg-blue-500 transition-colors">
                  <svg className="w-6 h-6 text-blue-500 group-hover:text-slate-900" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <h4 className="text-sm text-slate-400">Zones d'intervention</h4>
                  <p className="text-lg font-bold">RDC, Ouganda & Remote</p>
                </div>
              </div>
            </div>
          </div>

          <div className="bg-slate-800/50 p-10 rounded-3xl border border-slate-700">
            <h3 className="text-2xl font-bold mb-6">Envoyez-moi un message</h3>
            <form className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Votre Nom</label>
                  <input type="text" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Ex: Jean Mukendi" />
                </div>
                <div>
                  <label className="block text-sm text-slate-400 mb-2">Votre Email</label>
                  <input type="email" className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Ex: jean@mukendi.com" />
                </div>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Sujet de votre demande</label>
                <select className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500">
                  <option>Diagnostic Infrastructure IT</option>
                  <option>Développement Web / App</option>
                  <option>Support / Réparation</option>
                  <option>Formation</option>
                  <option>Autre</option>
                </select>
              </div>
              <div>
                <label className="block text-sm text-slate-400 mb-2">Message</label>
                <textarea rows={4} className="w-full bg-slate-900 border border-slate-700 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-orange-500" placeholder="Décrivez votre projet ou votre besoin..."></textarea>
              </div>
              <button type="submit" className="w-full bg-orange-500 hover:bg-orange-600 text-slate-900 font-bold py-4 rounded-xl transition-all shadow-lg shadow-orange-500/20">
                Lancer la discussion
              </button>
              <p className="text-center text-xs text-slate-500">Réponse garantie sous 24h.</p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
