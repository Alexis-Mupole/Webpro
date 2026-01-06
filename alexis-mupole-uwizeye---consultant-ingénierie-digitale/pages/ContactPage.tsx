
import React from 'react';
import { useTranslation } from '../App';

const ContactPage: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="bg-white min-h-screen animate-entrance overflow-hidden">
      <section className="py-20 lg:py-32 bg-slate-950 text-white relative px-4">
        <div className="max-w-7xl mx-auto text-center relative z-10">
          <h1 className="text-4xl lg:text-7xl font-black mb-8 tracking-tighter italic uppercase">{t.contact.title}</h1>
          <p className="text-base lg:text-xl text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {t.contact.desc}
          </p>
        </div>
        <div className="absolute inset-0 bg-blue-600/5 blur-[150px]"></div>
      </section>

      <section className="py-16 lg:py-24">
        <div className="max-w-6xl mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20">
            <div className="order-2 lg:order-1">
              <div className="space-y-8">
                <ContactInfo icon="📧" label="Email" value="alexismupole@gmail.com" link="mailto:alexismupole@gmail.com" />
                <ContactInfo icon="📱" label="WhatsApp" value="+256 768 949 392" link="tel:+256768949392" />
                <ContactInfo icon="📍" label="Zones" value="Uganda • RDC • Remote" />
              </div>
            </div>

            <div className="order-1 lg:order-2 bg-white p-8 lg:p-12 rounded-[2.5rem] lg:rounded-[3.5rem] border border-slate-100 shadow-3xl">
              <form className="space-y-6">
                <Input label={t.contact.form.name} placeholder="Ex: Jean Mukendi" />
                <Input label={t.contact.form.email} placeholder="jean@example.com" type="email" />
                <div className="space-y-2">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{t.contact.form.msg}</label>
                  <textarea rows={4} className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all placeholder-slate-300"></textarea>
                </div>
                <button className="w-full py-5 bg-blue-600 text-white font-black rounded-2xl uppercase tracking-widest text-xs hover:bg-slate-950 transition-all shadow-xl shadow-blue-600/20">
                  {t.contact.form.send}
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ContactInfo: React.FC<{icon: string, label: string, value: string, link?: string}> = ({icon, label, value, link}) => (
  <div className="flex items-center group">
    <div className="w-12 h-12 lg:w-14 lg:h-14 bg-slate-50 rounded-2xl flex items-center justify-center text-xl lg:text-2xl mr-4 lg:mr-6 group-hover:bg-blue-600 group-hover:text-white transition-all shadow-sm">
      {icon}
    </div>
    <div>
      <div className="text-[9px] font-black uppercase tracking-widest text-slate-400 mb-1">{label}</div>
      {link ? (
        <a href={link} className="text-base lg:text-xl font-bold text-slate-950 hover:text-blue-600 transition-colors">{value}</a>
      ) : (
        <div className="text-base lg:text-xl font-bold text-slate-950">{value}</div>
      )}
    </div>
  </div>
);

const Input: React.FC<{label: string, placeholder: string, type?: string}> = ({label, placeholder, type = "text"}) => (
  <div className="space-y-2">
    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">{label}</label>
    <input 
      type={type} 
      className="w-full px-6 py-4 bg-slate-50 border border-slate-100 rounded-2xl text-xs font-bold text-slate-900 focus:ring-2 focus:ring-blue-600 focus:outline-none transition-all placeholder-slate-300" 
      placeholder={placeholder}
    />
  </div>
);

export default ContactPage;
