// resources/js/data/site.js
// Toutes les données statiques du site ACTION VITALE
// À remplacer progressivement par des appels API/Inertia

// ─── NAVIGATION ───────────────────────────────────────────
export const NAV_ITEMS = [
  { label: 'Accueil', href: '/', active: true },
  {
    label: 'À propos', href: '/a-propos',
    children: [
      { label: 'Notre histoire', href: '/a-propos#histoire' },
      { label: 'Notre mission', href: '/a-propos#mission' },
      { label: 'Notre équipe', href: '/a-propos#equipe' },
    ],
  },
  {
    label: 'Nos prestations', href: '/prestations',
    children: [
      { label: 'Confection & Broderie Textile', href: '/prestations/confection' },
      { label: 'Sérigraphie & Graphisme', href: '/prestations/serigraphie' },
      { label: 'Agence Événementielle', href: '/prestations/evenements' },
      { label: 'Signalétique & Enseigne', href: '/prestations/signaletique' },
    ],
  },
  {
    label: 'Centre de formation', href: '/formation',
    children: [
      { label: 'Nos filières', href: '/formation/filieres' },
      { label: 'Calendrier', href: '/formation/calendrier' },
      { label: 'Inscription', href: '/formation/inscription' },
    ],
  },
  {
    label: 'Nos projets', href: '/projets',
    children: [
      { label: 'EMVE-BENIN', href: '/projets/emve-benin' },
      { label: 'CATA-AFRIQUE 2027', href: '/projets/cata-afrique' },
      { label: 'AV FASHION', href: '/projets/av-fashion' },
    ],
  },
  { label: 'Nos réalisations', href: '/realisations' },
  { label: 'Actualités', href: '/actualites' },
  { label: 'Partenaires', href: '/partenaires' },
  { label: 'Contact', href: '/contact' },
];

// ─── COORDONNÉES ──────────────────────────────────────────
export const CONTACT = {
  adresse: 'Abomey-Calavi (Gbétagbo), Carrefour Kangloué – Annexe : Zogbadjè',
  telephones: ['0166932911', '0151589998'],
  email: 'contact@actionvitalebenin.com',
  site: 'www.actionvitalebenin.com',
};

export const SOCIAL = [
  { label: 'Facebook', href: 'https://facebook.com', icon: 'Facebook' },
  { label: 'TikTok', href: 'https://tiktok.com', icon: 'Music2' },
  { label: 'YouTube', href: 'https://youtube.com', icon: 'Youtube' },
  { label: 'Instagram', href: 'https://instagram.com', icon: 'Instagram' },
];

// ─── FILIÈRES DE FORMATION ────────────────────────────────
export const FILIERES = [
  {
    id: 'stylisme',
    label: 'Stylisme\nModélisme',
    icon: 'Shirt',
    image: '/images/filiere-stylisme.jpg',
    alt: 'Stylisme et modélisme',
  },
  {
    id: 'serigraphie',
    label: 'Sérigraphie\n& Graphisme',
    icon: 'Printer',
    image: '/images/filiere-serigraphie.jpg',
    alt: 'Sérigraphie et graphisme',
  },
  {
    id: 'ebenisterie',
    label: 'Ébénisterie &\nDécoration intérieure',
    icon: 'Sofa',
    image: '/images/filiere-ebenisterie.jpg',
    alt: 'Ébénisterie et décoration intérieure',
  },
  {
    id: 'soudure',
    label: 'Soudure',
    icon: 'Flame',
    image: '/images/filiere-soudure.jpg',
    alt: 'Soudure',
  },
  {
    id: 'carrelage',
    label: 'Carrelage',
    icon: 'Grid3x3',
    image: '/images/filiere-carrelage.jpg',
    alt: 'Carrelage',
  },
  {
    id: 'staff',
    label: 'Staff\n& Peinture',
    icon: 'PaintBucket',
    image: '/images/filiere-staff.jpg',
    alt: 'Staff et peinture',
  },
  {
    id: 'plomberie',
    label: 'Plomberie',
    icon: 'Wrench',
    image: '/images/filiere-plomberie.jpg',
    alt: 'Plomberie',
  },
  {
    id: 'esthetique',
    label: 'Esthétique\ngénérale',
    icon: 'Sparkles',
    image: '/images/filiere-esthetique.jpg',
    alt: 'Esthétique générale',
  },
  {
    id: 'hotellerie',
    label: 'Hôtellerie\n& Restauration',
    icon: 'UtensilsCrossed',
    image: '/images/filiere-hotellerie.jpg',
    alt: 'Hôtellerie et restauration',
  },
];

// ─── POURQUOI CHOISIR AV ──────────────────────────────────
export const WHY_AV = [
  'Formations pratiques et qualifiantes',
  'Formateurs qualifiés et expérimentés',
  'Équipements et ateliers modernes',
  'Stages en entreprise',
  'Accompagnement à l\'insertion',
  'Bourses et appuis aux jeunes vulnérables',
];

// ─── PROJETS PHARES ───────────────────────────────────────
export const PROJETS_PHARES = [
  {
    id: 'emve',
    nom: 'EMVE-BENIN',
    sousTitre: 'En Marche Vers l\'Emploi',
    description: 'Programme national de formation et d\'insertion professionnelle des jeunes vulnérables.',
    image: '/images/projet-emve.jpg',
    alt: 'Projet EMVE-BENIN — jeune travailleur',
    borderColor: 'border-orange-500',
    href: '/projets/emve-benin',
    points: [
      'Formation qualifiante et certifiante',
      'Insertion en entreprise',
      'Accompagnement à l\'emploi',
      'Bourses de formation',
    ],
  },
  {
    id: 'cata',
    nom: 'CATA-AFRIQUE 2027',
    sousTitre: 'Camp Africain des Talents et de l\'Autonomisation',
    description: 'Formation, compétition, valorisation des métiers et d\'autonomisation des jeunes en Afrique.',
    image: '/images/projet-cata.jpg',
    alt: 'CATA-AFRIQUE 2027 — jeune talent',
    borderColor: 'border-purple-500',
    href: '/projets/cata-afrique',
    points: [
      'Formations intensives',
      'Compétitions de talents',
      'Expositions et distinctions',
      'Camp de jeunesse africain',
    ],
  },
];

// ─── STATISTIQUES ─────────────────────────────────────────
export const STATS = [
  { valeur: '+1 000', label: 'jeunes formés', icon: 'Users' },
  { valeur: '+20', label: 'filières', icon: 'GraduationCap' },
  { valeur: '+50', label: 'projets réalisés', icon: 'Handshake' },
  { valeur: 'Depuis\nAvril 2019', label: '', icon: 'Calendar' },
];

export const IMPACTS = [
  { valeur: '+1 000', label: 'jeunes formés', icon: 'Users' },
  { valeur: '+20', label: 'filières\nde formation', icon: 'GraduationCap' },
  { valeur: '+50', label: 'projets réalisés', icon: 'Settings' },
  { valeur: '+10', label: 'partenaires\nengagés', icon: 'Handshake' },
  { valeur: 'Insertion', label: 'socio-professionnelle\ndurable', icon: 'TrendingUp' },
];

// ─── PRESTATIONS ──────────────────────────────────────────
export const PRESTATIONS = [
  {
    id: 'confection',
    label: 'Confection &\nBroderie Textile',
    icon: 'Shirt',
    image: '/images/prestation-confection.jpg',
    alt: 'Confection et broderie textile',
  },
  {
    id: 'serigraphie',
    label: 'Sérigraphie,\nImprimerie & Graphisme',
    icon: 'Printer',
    image: '/images/prestation-serigraphie.jpg',
    alt: 'Sérigraphie et graphisme',
  },
  {
    id: 'evenements',
    label: 'Agence\nÉvénementielle',
    description: '(traiteur, location, déco, sono…)',
    icon: 'Calendar',
    image: '/images/prestation-evenements.jpg',
    alt: 'Agence événementielle',
  },
  {
    id: 'signaletique',
    label: 'Signalétique &\nEnseigne lumineuse',
    icon: 'Lightbulb',
    image: '/images/prestation-signaletique.jpg',
    alt: 'Signalétique et enseigne lumineuse',
  },
];

// ─── ACTUALITÉS ───────────────────────────────────────────
export const ACTUALITES = [
  {
    id: 1,
    titre: 'Ouverture des inscriptions 2026-2027 au Centre de formation ACTION VITALE',
    date: '12 Octobre 2026',
    image: '/images/actu-inscriptions.jpg',
    alt: 'Inscriptions 2026-2027',
    href: '/actualites/inscriptions-2026',
  },
  {
    id: 2,
    titre: 'Grand Défilé de Mode & Remise des Certificats – Édition 2026',
    date: '26 Septembre 2026',
    image: '/images/actu-defile.jpg',
    alt: 'Défilé de mode 2026',
    href: '/actualites/defile-2026',
  },
  {
    id: 3,
    titre: 'Lancement de CATA-AFRIQUE 2027 : les préparatifs se poursuivent',
    date: 'Novembre 2026',
    image: '/images/actu-cata.jpg',
    alt: 'CATA-AFRIQUE 2027',
    href: '/actualites/cata-afrique-2027',
  },
];

// ─── PARTENAIRES ──────────────────────────────────────────
export const PARTENAIRES = [
  { id: 'unjdb', nom: 'ONG UNJDB', image: '/images/logo-unjdb.png', alt: 'ONG UNJDB' },
  { id: 'enfant-sourire', nom: 'Un Enfant Un Sourire', image: '/images/logo-enfant-sourire.png', alt: 'Un Enfant Un Sourire' },
  { id: 'amjb', nom: 'AMJB — Mairie des Jeunes du Bénin', image: '/images/logo-amjb.png', alt: 'AMJB' },
  { id: 'emve', nom: 'EMVE-BENIN', image: '/images/logo-emve.png', alt: 'EMVE-BENIN' },
  { id: 'cpt', nom: 'CPT Action Vitale', image: '/images/logo-cpt.png', alt: 'CPT Action Vitale' },
  { id: 'av-fashion', nom: 'AV FASHION', image: '/images/logo-av-fashion.png', alt: 'AV FASHION' },
];

// ─── PROJETS PAGE COMPLÈTE ────────────────────────────────
export const TOUS_PROJETS = [
  {
    ...PROJETS_PHARES[0],
    couleurBordure: 'orange',
  },
  {
    ...PROJETS_PHARES[1],
    couleurBordure: 'purple',
  },
  {
    id: 'av-fashion',
    nom: 'AV FASHION',
    sousTitre: 'Mode, Stylisme & Création',
    description: 'Création et promotion de la mode africaine par les jeunes talents formés.',
    image: '/images/projet-av-fashion.jpg',
    alt: 'AV FASHION — mode africaine',
    borderColor: 'border-blue-500',
    href: '/projets/av-fashion',
    couleurBordure: 'blue',
    points: [
      'Formation en stylisme et modélisme',
      'Confection de tenues sur mesure',
      'Création de collections et défilés',
      'Promotion des jeunes créateurs',
    ],
  },
];
