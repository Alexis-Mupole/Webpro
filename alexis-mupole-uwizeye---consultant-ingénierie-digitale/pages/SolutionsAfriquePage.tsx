
import React from 'react';
import { Page } from '../App';

interface SolutionsAfriquePageProps {
  onNavigate: (page: Page) => void;
}

const SolutionsAfriquePage: React.FC<SolutionsAfriquePageProps> = ({ onNavigate }) => {
  return (
    <div className="animate-3d-in bg-white min-h-screen overflow-hidden">
      <section className="py-32 bg-slate-50 border-b border-slate-100 px-4">
        <div className="max-w-7xl mx-auto">
          <span className="text-blue-600 font-black tracking-[0.4em] uppercase text-[10px] mb-6 block">Ingénierie & Savoir-faire</span>
          <h1 className="text-5xl lg:text-7xl font-black mb-10 text-slate-950 leading-[1.1] tracking-tighter uppercase italic">Expertise Technologique</h1>
          <p className="text-xl text-slate-500 max-w-3xl leading-relaxed font-medium">
            Architecturer des systèmes robustes au croisement de la rigueur académique et des réalités opérationnelles.
          </p>
        </div>
      </section>

      <section className="py-32">
        <div className="max-w-7xl mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10 mb-24 perspective-1000">
            <ExpertiseBlock 
              title="Génie Systèmes" 
              desc="Cisco Networking Elite" 
              items={["Maintenance curative L3", "Ingénierie de secours", "Audit infra réseau", "Asset Lifecycle Mgmt"]} 
              icon="🔧"
            />
            <ExpertiseBlock 
              title="Engineering Web" 
              desc="Modern Stack Development" 
              items={["React / TypeScript Ecosystem", "Headless Architectures", "SEO & Performance Core", "Cloud-native Scaling"]} 
              icon="🌐"
            />
            <ExpertiseBlock 
              title="Défense Cyber" 
              desc="Threat Management" 
              items={["Analyse de vulnérabilités", "UICT Compliance", "Data Privacy Protocols", "Endpoint Hardening"]} 
              icon="🛡️"
            />
            <ExpertiseBlock 
              title="Data Engineering" 
              desc="Pipelines & Governance" 
              items={["Relational SQL Modeling", "Kobo Ecosystem Deployment", "Workflow Automation", "Intelligence Business"]} 
              icon="📊"
            />
            <ExpertiseBlock 
              title="Architecture Cloud" 
              desc="Hosted Ecosystems" 
              items={["Azure / AWS Provisioning", "Microsoft 365 Enterprise", "Sync & Backup Strategy", "Edge Computing Ops"]} 
              icon="☁️"
            />
            <ExpertiseBlock 
              title="Elite ICDL" 
              desc="Advanced Productivity" 
              items={["Complex Financial Excel", "Technical Document Design", "Process Optimization", "Bespoke Automation"]} 
              icon="📂"
            />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-24 items-center mb-32">
            <div className="animate-3d-in">
              <h2 className="text-4xl font-black text-slate-950 mb-10 tracking-tighter uppercase italic">Philosophie de Service</h2>
              <div className="space-y-6">
                <AssetRow label="Diagnostic analytique de précision" />
                <AssetRow label="Rigueur d'exécution absolue" />
                <AssetRow label="Transparence & Éthique professionnelle" />
                <AssetRow label="Culture du transfert de compétences" />
              </div>
            </div>
            <div className="relative p-12 bg-slate-950 rounded-[4rem] overflow-hidden text-white shadow-3xl preserve-3d">
               <div className="absolute top-0 right-0 w-64 h-64 bg-blue-600/10 rounded-full -mr-32 -mt-32 blur-[100px]"></div>
               <h3 className="text-2xl font-black mb-10 text-blue-400 uppercase tracking-widest italic">Certifications Actives</h3>
               <div className="space-y-6">
                 <CertEntry title="Cisco Networking Academy" desc="Maintenance & Systèmes Réseaux" dark />
                 <CertEntry title="HP Enterprise IT" desc="Technologie pour la performance business" dark />
                 <CertEntry title="Udemy Analytics Elite" desc="Cybersécurité & Fondations Cyber" dark />
                 <CertEntry title="ICDL Certified Professional" desc="Standard Global de Productivité" dark />
               </div>
            </div>
          </div>

          <div className="relative h-[40rem] rounded-[4rem] overflow-hidden shadow-3xl group mb-20 border border-slate-100">
            <img src="https://images.unsplash.com/photo-1543286386-713bdd548da4?q=80&w=2070&auto=format&fit=crop" alt="Excellence Excellence" className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-1000" />
            <div className="absolute inset-0 bg-slate-950/80 flex items-center justify-center p-12 text-center">
               <div className="max-w-3xl perspective-1000">
                  <h3 className="text-4xl lg:text-5xl font-black text-white mb-10 italic leading-tight" style={{ transform: 'translateZ(50px)' }}>
                    "Bâtir des outils de précision pour libérer votre potentiel."
                  </h3>
                  <div className="h-2 w-32 bg-blue-600 mx-auto rounded-full"></div>
                  <p className="text-slate-500 mt-10 text-sm uppercase tracking-[0.5em] font-black">Alexis Mupole Uwizeye</p>
               </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

const ExpertiseBlock: React.FC<{title: string, desc: string, items: string[], icon: string}> = ({title, desc, items, icon}) => (
  <div className="card-3d bg-white p-10 rounded-[2.5rem] border border-slate-100 shadow-sm hover:border-b-blue-600 border-b-4 transition-all">
    <div className="text-4xl mb-8">{icon}</div>
    <h3 className="text-xl font-black text-slate-950 mb-1 uppercase tracking-tighter italic">{title}</h3>
    <div className="text-[10px] text-blue-600 font-black uppercase tracking-widest mb-6">{desc}</div>
    <ul className="space-y-3">
      {items.map(i => <li key={i} className="text-xs text-slate-500 font-bold flex items-center"><span className="w-1.5 h-1.5 bg-blue-100 rounded-full mr-4"></span> {i}</li>)}
    </ul>
  </div>
);

const AssetRow: React.FC<{label: string}> = ({label}) => (
  <div className="flex items-center p-6 bg-slate-50 rounded-2xl border border-slate-100 shadow-sm hover:shadow-xl transition-all group">
    <div className="w-12 h-12 bg-white rounded-xl flex items-center justify-center mr-6 text-blue-600 shadow-sm font-black group-hover:bg-blue-600 group-hover:text-white transition-all transform group-hover:rotate-6">
      ✓
    </div>
    <span className="font-black text-slate-800 text-sm uppercase tracking-tight">{label}</span>
  </div>
);

const CertEntry: React.FC<{title: string, desc: string, dark?: boolean}> = ({title, desc, dark}) => (
  <div className={`border-l-4 border-blue-600 pl-8 py-3 ${dark ? 'bg-white/5' : 'bg-white/50'} rounded-r-2xl group hover:bg-white/10 transition-colors`}>
    <h4 className={`font-black text-sm uppercase tracking-tight ${dark ? 'text-white' : 'text-slate-950'}`}>{title}</h4>
    <p className={`text-[11px] font-bold mt-1 ${dark ? 'text-slate-500' : 'text-slate-500'}`}>{desc}</p>
  </div>
);

export default SolutionsAfriquePage;