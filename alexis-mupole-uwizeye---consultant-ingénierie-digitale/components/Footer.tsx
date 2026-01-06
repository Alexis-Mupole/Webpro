
import React from 'react';
import { Page } from '../App';

interface FooterProps {
  onNavigate: (page: Page) => void;
}

const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-slate-950 text-slate-500 py-32 border-t border-white/5 relative overflow-hidden">
      <div className="absolute bottom-0 right-0 w-[500px] h-[500px] bg-blue-600/5 blur-[150px] rounded-full"></div>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-20 mb-24">
          <div className="col-span-1 md:col-span-1">
            <div className="flex items-center mb-8">
              <div className="w-10 h-10 bg-blue-600 rounded-xl flex items-center justify-center text-white font-black mr-3">A</div>
              <span className="text-2xl font-black text-white italic uppercase tracking-tighter">Alexis Mupole</span>
            </div>
            <p className="text-sm leading-relaxed mb-8 font-medium">
              Digital Engineering & IT Strategic Consulting. <br/>
              Expertise certifiée pour architectures numériques performantes.
            </p>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 uppercase tracking-widest text-xs">Navigation</h4>
            <ul className="text-sm space-y-4 font-bold">
              <li><button onClick={() => onNavigate('home')} className="hover:text-blue-500 transition-colors">Accueil</button></li>
              <li><button onClick={() => onNavigate('services')} className="hover:text-blue-500 transition-colors">Solutions</button></li>
              <li><button onClick={() => onNavigate('solutions')} className="hover:text-blue-500 transition-colors">Expertise</button></li>
              <li><button onClick={() => onNavigate('pricing')} className="hover:text-blue-500 transition-colors">Tarification</button></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 uppercase tracking-widest text-xs">Engagements</h4>
            <ul className="text-sm space-y-4 font-bold">
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span> Intégrité technique</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span> Efficience opérationnelle</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span> Support de haut niveau</li>
              <li className="flex items-center"><span className="w-1.5 h-1.5 bg-blue-600 rounded-full mr-3"></span> Excellence académique</li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-black mb-8 uppercase tracking-widest text-xs">Direct Contact</h4>
            <ul className="text-sm space-y-4 font-bold">
              <li className="text-blue-500 underline">alexismupole@gmail.com</li>
              <li>+256 768 949 392</li>
              <li>Available via WhatsApp Pro</li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-white/5 flex flex-col md:flex-row justify-between items-center text-[10px] font-black uppercase tracking-[0.3em]">
          <p>© {currentYear} ALEXIS MUPOLE UWIZEYE. DESIGNED FOR PERFORMANCE.</p>
          <div className="flex space-x-8 mt-6 md:mt-0">
             <button onClick={() => onNavigate('contact')} className="hover:text-white transition-colors">Support</button>
             <a href="#" className="hover:text-white transition-colors">Legal</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;