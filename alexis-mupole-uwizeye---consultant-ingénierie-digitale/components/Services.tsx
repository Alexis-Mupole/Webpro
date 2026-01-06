
import React from 'react';
import { ServiceItem } from '../types';

const companyServices: ServiceItem[] = [
  {
    title: "Infrastructure IT Basique",
    description: "Socle technologique solide pour vos opérations quotidiennes.",
    items: ["Réseaux locaux", "WiFi professionnel", "Sauvegardes automatisées", "Impression partagée"]
  },
  {
    title: "Cybersécurité Essentielle",
    description: "Protection contre les menaces modernes sans complexité inutile.",
    items: ["Protection antivirus", "Sécurisation emails", "Pare-feux basiques", "Formation du personnel"]
  },
  {
    title: "Solutions Bureautiques",
    description: "Maximisez la productivité de vos équipes.",
    items: ["Microsoft 365 / Office", "Templates sur mesure", "Automatisation Excel", "Facturation simplifiée"]
  },
  {
    title: "Gestion de Données",
    description: "Transformez vos données en outils de décision.",
    items: ["Bases de données clients", "Kobo Toolbox / Google Forms", "Suivi d'activités", "Rapports automatisés"]
  }
];

const individualServices: ServiceItem[] = [
  {
    title: "Support Technique",
    description: "Réparation et optimisation de vos équipements personnels.",
    items: ["Réparation PC/Smartphones", "Logiciels essentiels", "Récupération données", "Nettoyage système"]
  },
  {
    title: "Accompagnement Digital",
    description: "Devenez autonome dans l'univers numérique.",
    items: ["Premiers pas internet", "Services bancaires en ligne", "Outils de productivité (CV)", "Protection familiale"]
  }
];

const ServiceCard: React.FC<{ service: ServiceItem, iconColor: string }> = ({ service, iconColor }) => (
  <div className="bg-white p-6 rounded-xl border border-slate-100 shadow-sm hover:shadow-md transition-shadow">
    <div className={`w-12 h-12 rounded-lg mb-4 flex items-center justify-center text-white ${iconColor}`}>
      <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
      </svg>
    </div>
    <h3 className="text-lg font-bold mb-2">{service.title}</h3>
    <p className="text-sm text-slate-500 mb-4">{service.description}</p>
    <ul className="space-y-2">
      {service.items.map((item, idx) => (
        <li key={idx} className="flex items-center text-sm text-slate-700">
          <svg className="w-4 h-4 mr-2 text-green-500" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
          {item}
        </li>
      ))}
    </ul>
  </div>
);

const Services: React.FC = () => {
  return (
    <section id="services" className="py-20 bg-slate-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl font-bold mb-4">Mes Compétences & Services</h2>
          <p className="text-slate-600 max-w-2xl mx-auto">
            Des solutions conçues pour répondre aux défis réels des entreprises et des citoyens en Afrique.
          </p>
        </div>

        <div className="mb-16">
          <div className="flex items-center mb-8">
            <span className="h-px bg-slate-200 flex-grow"></span>
            <h3 className="px-4 text-xl font-bold text-slate-800">Pour les Entreprises & ONG</h3>
            <span className="h-px bg-slate-200 flex-grow"></span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {companyServices.map((s, idx) => (
              <ServiceCard key={idx} service={s} iconColor="bg-blue-600" />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center mb-8">
            <span className="h-px bg-slate-200 flex-grow"></span>
            <h3 className="px-4 text-xl font-bold text-slate-800">Pour les Particuliers</h3>
            <span className="h-px bg-slate-200 flex-grow"></span>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {individualServices.map((s, idx) => (
              <ServiceCard key={idx} service={s} iconColor="bg-orange-500" />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Services;
