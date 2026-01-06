
import React, { useState } from 'react';
import { Page, useTranslation } from '../App';
import { Language } from '../translations';

interface NavbarProps {
  currentPage: Page;
  onNavigate: (page: Page) => void;
}

const Navbar: React.FC<NavbarProps> = ({ currentPage, onNavigate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const { lang, setLang, t } = useTranslation();

  const links: { name: string; id: Page }[] = [
    { name: t.nav.home, id: 'home' },
    { name: t.nav.services, id: 'services' },
    { name: t.nav.expertise, id: 'solutions' },
    { name: t.nav.pricing, id: 'pricing' },
    { name: t.nav.contact, id: 'contact' },
  ];

  const handleNav = (id: Page) => {
    onNavigate(id);
    setIsOpen(false);
  };

  return (
    <nav className="bg-white/90 backdrop-blur-xl border-b border-slate-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-20 items-center">
          <div 
            className="flex-shrink-0 flex items-center cursor-pointer group"
            onClick={() => handleNav('home')}
          >
            <div className="w-10 h-10 bg-slate-950 rounded-xl flex items-center justify-center text-white font-bold text-xl mr-3 group-hover:bg-blue-600 transition-all duration-500 transform group-hover:rotate-[360deg]">
              A
            </div>
            <div className="flex flex-col">
              <span className="text-base sm:text-lg font-black text-slate-900 leading-tight tracking-tight">ALEXIS MUPOLE</span>
              <span className="text-[9px] uppercase tracking-[0.2em] text-blue-600 font-bold">Digital Engineering</span>
            </div>
          </div>
          
          <div className="hidden md:flex items-center space-x-2">
            {links.map((link) => (
              <button
                key={link.id}
                onClick={() => handleNav(link.id)}
                className={`px-4 py-2 rounded-lg text-xs font-black uppercase tracking-widest transition-all duration-300 ${
                  currentPage === link.id 
                    ? 'text-white bg-slate-950 shadow-lg' 
                    : 'text-slate-600 hover:text-blue-600 hover:bg-blue-50'
                }`}
              >
                {link.name}
              </button>
            ))}
            <div className="ml-4 pl-4 border-l border-slate-100 flex gap-2">
              {(['fr', 'en', 'sw'] as Language[]).map(l => (
                <button
                  key={l}
                  onClick={() => setLang(l)}
                  className={`text-[10px] font-black uppercase px-2 py-1 rounded ${lang === l ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
                >
                  {l}
                </button>
              ))}
            </div>
          </div>

          <div className="md:hidden flex items-center gap-4">
             <div className="flex gap-1">
                {(['fr', 'en', 'sw'] as Language[]).map(l => (
                  <button
                    key={l}
                    onClick={() => setLang(l)}
                    className={`text-[9px] font-black uppercase px-2 py-1 rounded ${lang === l ? 'bg-blue-600 text-white' : 'text-slate-400'}`}
                  >
                    {l}
                  </button>
                ))}
             </div>
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-slate-900 p-2"
            >
              <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                {isOpen ? (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
                ) : (
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
                )}
              </svg>
            </button>
          </div>
        </div>
      </div>

      {isOpen && (
        <div className="md:hidden bg-white border-t border-slate-100 py-6 px-4 space-y-2 animate-entrance">
          {links.map((link) => (
            <button
              key={link.id}
              onClick={() => handleNav(link.id)}
              className={`block w-full text-left px-6 py-4 rounded-2xl text-sm font-black uppercase tracking-widest transition-colors ${
                currentPage === link.id 
                  ? 'text-white bg-blue-600 shadow-xl shadow-blue-600/20' 
                  : 'text-slate-600 hover:bg-slate-50'
              }`}
            >
              {link.name}
            </button>
          ))}
        </div>
      )}
    </nav>
  );
};

export default Navbar;
