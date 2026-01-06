
export type Language = 'fr' | 'en' | 'sw';

export const translations = {
  fr: {
    nav: { home: 'Accueil', services: 'Services', expertise: 'Mon Approche', pricing: 'Tarifs', contact: 'Contact' },
    hero: {
      badge: 'Disponible pour vous aider',
      title: "Des solutions numériques ",
      titleAccent: 'simples et utiles',
      desc: "Je suis Alexis Mupole Uwizeye. Je vous aide à installer vos systèmes, réparer vos ordinateurs et créer des sites web adaptés à vos besoins réels.",
      ctaPrimary: 'Me contacter',
      ctaSecondary: 'Mes services',
      tagline: 'Informaticien & Développeur Web'
    },
    home: {
      vision: 'Ma Vision',
      visionText: '"La technologie doit être un outil simple qui fonctionne pour tout le monde, chaque jour."',
      stack: 'Mes Outils',
      stackDesc: 'Les technologies que j\'utilise pour vos projets.',
      values: {
        analysis: { t: 'Écoute', d: 'On discute d\'abord de ce dont vous avez vraiment besoin.' },
        rigor: { t: 'Travail Bien Fait', d: 'Installation propre et code structuré pour durer.' },
        support: { t: 'Accompagnement', d: 'Je reste disponible pour vous montrer comment utiliser vos outils.' }
      }
    },
    services: {
      title: 'Ce que je propose',
      desc: "Services informatiques de base et création de sites internet.",
      infra: {
        title: 'Informatique de Base',
        os: { t: 'Systèmes d\'exploitation', d: 'Installation et configuration de Windows et Linux sur vos ordinateurs.' },
        maintenance: { t: 'Maintenance & Réparation', d: 'Nettoyage, réparation et optimisation de vos PC pour qu\'ils soient rapides.' },
        data: { t: 'Données & Sauvegarde', d: 'Récupération de fichiers et mise en place de sauvegardes simples.' }
      },
      web: {
        title: 'Développement Web',
        stack: { t: 'Maîtrise Technique', d: 'Vue.js, Next.js, Laravel, PHP, SQL, JS, HTML, CSS, Bootstrap.' },
        apps: { t: 'Création de Sites', d: 'Sites vitrines, petits systèmes de gestion et catalogues en ligne.' }
      }
    },
    contact: {
      title: 'Parlons de votre projet',
      desc: 'Je réponds généralement en moins de 24 heures.',
      form: { name: 'Votre Nom', email: 'Votre Email', subject: 'Objet', msg: 'Message', send: 'Envoyer' }
    }
  },
  en: {
    nav: { home: 'Home', services: 'Services', expertise: 'My Approach', pricing: 'Pricing', contact: 'Contact' },
    hero: {
      badge: 'Available to help you',
      title: "Simple and useful ",
      titleAccent: 'digital solutions',
      desc: "I am Alexis Mupole Uwizeye. I help you install systems, repair computers, and create websites tailored to your actual needs.",
      ctaPrimary: 'Contact me',
      ctaSecondary: 'My services',
      tagline: 'IT Technician & Web Developer'
    },
    home: {
      vision: 'My Vision',
      visionText: '"Technology should be a simple tool that works for everyone, every day."',
      stack: 'My Tools',
      stackDesc: 'The technologies I use for your projects.',
      values: {
        analysis: { t: 'Listening', d: 'We first discuss what you truly need.' },
        rigor: { t: 'Quality Work', d: 'Clean installation and structured code built to last.' },
        support: { t: 'Guidance', d: 'I stay available to show you how to use your tools.' }
      }
    },
    services: {
      title: 'What I offer',
      desc: "Basic IT services and website creation.",
      infra: {
        title: 'Basic IT Support',
        os: { t: 'Operating Systems', d: 'Installation and configuration of Windows and Linux on your computers.' },
        maintenance: { t: 'Maintenance & Repair', d: 'Cleaning, repairing, and optimizing your PCs to keep them fast.' },
        data: { t: 'Data & Backup', d: 'File recovery and setting up simple backups.' }
      },
      web: {
        title: 'Web Development',
        stack: { t: 'Technical Stack', d: 'Vue.js, Next.js, Laravel, PHP, SQL, JS, HTML, CSS, Bootstrap.' },
        apps: { t: 'Website Creation', d: 'Business websites, small management systems, and online catalogs.' }
      }
    },
    contact: {
      title: 'Let\'s talk about your project',
      desc: 'I usually respond within 24 hours.',
      form: { name: 'Your Name', email: 'Your Email', subject: 'Subject', msg: 'Message', send: 'Send' }
    }
  },
  sw: {
    nav: { home: 'Nyumbani', services: 'Huduma', expertise: 'Njia Yangu', pricing: 'Bei', contact: 'Mawasiliano' },
    hero: {
      badge: 'Napatikana kukusaidia',
      title: "Suluhisho rahisi na ",
      titleAccent: 'muhimu za kidijitali',
      desc: "Mimi ni Alexis Mupole Uwizeye. Ninakusaidia kusakinisha mifumo, kutengeneza kompyuta, na kutengeneza tovuti kulingana na mahitaji yako halisi.",
      ctaPrimary: 'Wasiliana nami',
      ctaSecondary: 'Huduma zangu',
      tagline: 'Mtaalamu wa IT na Msanidi Programu wa Wavuti'
    },
    home: {
      vision: 'Maono Yangu',
      visionText: '"Teknolojia inapaswa kuwa chombo rahisi kinachofanya kazi kwa kila mtu, kila siku."',
      stack: 'Vifaa Vyangu',
      stackDesc: 'Teknolojia ninazotumia kwa miradi yako.',
      values: {
        analysis: { t: 'Kusikiliza', d: 'Kwanza tunajadili kile unachohitaji kweli.' },
        rigor: { t: 'Kazi Bora', d: 'Usakinishaji safi na nambari zilizoundwa vizuri ili kudumu.' },
        support: { t: 'Usaidizi', d: 'Ninabaki kupatikana ili kukuonyesha jinsi ya kutumia vifaa vyako.' }
      }
    },
    services: {
      title: 'Ninachotoa',
      desc: "Huduma za kimsingi za IT na uundaji wa tovuti.",
      infra: {
        title: 'Usaidizi wa Kimsingi wa IT',
        os: { t: 'Mifumo ya Uendeshaji', d: 'Usakinishaji na usanidi wa Windows na Linux kwenye kompyuta zako.' },
        maintenance: { t: 'Matengenezo na Ukarabati', d: 'Kusafisha, kutengeneza na kuboresha PC zako ili ziwe na kasi.' },
        data: { t: 'Data na Hifadhi', d: 'Kupata faili zilizopotea na kuweka hifadhi rahisi.' }
      },
      web: {
        title: 'Uendelezaji wa Wavuti',
        stack: { t: 'Utaalamu wa Kiufundi', d: 'Vue.js, Next.js, Laravel, PHP, SQL, JS, HTML, CSS, Bootstrap.' },
        apps: { t: 'Uundaji wa Tovuti', d: 'Tovuti za biashara, mifumo ndogo ya usimamizi na katalogi za mtandaoni.' }
      }
    },
    contact: {
      title: 'Tuzungumzie mradi wako',
      desc: 'Kwa kawaida mimi hujibu ndani ya saa 24.',
      form: { name: 'Jina Lako', email: 'Barua Pepe', subject: 'Mada', msg: 'Ujumbe', send: 'Tuma' }
    }
  }
};
