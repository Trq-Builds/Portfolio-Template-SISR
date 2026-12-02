/* DATA.JS — contenu éditorial.
   Remplacer les valeurs d'exemple par les vôtres. */

// Profil
export const profileData = {
  name: "Prénom Nom",
  role: "Étudiant BTS SIO SISR",
  email: "prenom.nom@exemple.com",
  avatar: "./assets/images/avatar.webp",
  avatarDark: "",
  favicon: "./assets/images/favicon.ico",
  faviconDark: "",
  cv: "",
  socials: [
    {
      icon: "logo-github",
      label: "GitHub",
      link: "https://github.com/votre-pseudo"
    }
  ]
};

// À propos
export const aboutData = {
  tagline:
    "Décrivez en deux ou trois phrases votre profil, votre formation et ce que vous recherchez. Ce texte présente votre portfolio en quelques lignes.",
  stack: ["Compétence 1", "Compétence 2", "Compétence 3", "Compétence 4", "Compétence 5"],
  ctas: [
    {
      label: "Télécharger mon CV",
      href: "",
      icon: "download",
      variant: "primary",
      download: true
    }
  ],
  cards: [
    {
      icon: "server",
      title: "Votre spécialité",
      text: "Décrivez ici votre spécialité, vos domaines de prédilection ou votre formation."
    },
    {
      icon: "reseau_et_internet",
      title: "Votre veille",
      text: "Décrivez ici les sujets que vous suivez ou les technologies qui vous intéressent."
    },
    {
      icon: "cpu",
      title: "Vos méthodes",
      text: "Décrivez ici votre façon de travailler, vos outils ou vos compétences clés."
    }
  ]
};

// Parcours
export const resumeData = {
  education: [
    {
      school: "BTS SIO option SISR",
      subtitle: "Lycée [Nom de l'établissement]",
      location: "Ville",
      date: "20XX–20XX",
      desc: "Décrivez votre formation en une phrase.",
      tags: ["Tag 1", "Tag 2"]
    },
    {
      school: "Baccalauréat [Série]",
      subtitle: "Lycée [Nom de l'établissement]",
      location: "Ville",
      date: "20XX–20XX",
      desc: "Décrivez votre parcours.",
      tags: []
    }
  ],
  experience: [
    {
      title: "Stage — [Intitulé du poste]",
      subtitle: "[Nom de l'entreprise]",
      date: "20XX",
      desc: "Décrivez vos missions principales en une ou deux phrases.",
      tags: ["Tag 1"]
    },
    {
      title: "Expérience — [Intitulé du poste]",
      subtitle: "[Nom de l'entreprise]",
      date: "20XX",
      desc: "Décrivez vos missions principales en une ou deux phrases.",
      tags: []
    }
  ],
  skills: [
    {
      key: "categorie-1",
      label: "Catégorie 1",
      items: [
        { name: "Compétence 1", icon: "wrench", level: "Niveau" },
        { name: "Compétence 2", icon: "cpu", level: "Niveau" },
        { name: "Compétence 3", icon: "headset", level: "Niveau" }
      ]
    },
    {
      key: "categorie-2",
      label: "Catégorie 2",
      items: [
        { name: "Compétence 4", icon: "windows", level: "Niveau" },
        { name: "Compétence 5", icon: "linux", level: "Niveau" },
        { name: "Compétence 6", icon: "virtu", level: "Niveau" }
      ]
    },
    {
      key: "categorie-3",
      label: "Catégorie 3",
      items: [
        { name: "Compétence 7", icon: "documentation_et_organisation", level: "Niveau" },
        { name: "Compétence 8", icon: "rss", level: "Niveau" },
        { name: "Compétence 9", icon: "code", level: "Niveau" }
      ]
    }
  ]
};

// Stage
export const stageData = [
  {
    company: "Nom de l'entreprise",
    role: "Intitulé du poste",
    date: "20XX",
    diploma: "BTS SIO SISR",
    badge: "",
    missions: [
      {
        category: "Catégorie de mission 1",
        icon: "headset",
        items: ["Mission 1", "Mission 2"]
      },
      {
        category: "Catégorie de mission 2",
        icon: "documentation_et_organisation",
        items: ["Mission 3"]
      }
    ],
    techStack: ["Technologie 1", "Technologie 2"]
  }
];

// Outils
export const outilsData = [
  {
    title: "Catégorie 1",
    icon: "wrench",
    items: [
      {
        name: "Nom de l'outil 1",
        badge: "Badge 1",
        icon: "code",
        description: "Description de l'outil 1.",
        link: "https://exemple.com/outil-1",
        image: ""
      },
      {
        name: "Nom de l'outil 2",
        badge: "Badge 2",
        icon: "documentation_et_organisation",
        description: "Description de l'outil 2.",
        link: "https://exemple.com/outil-2"
      }
    ]
  },
  {
    title: "Catégorie 2",
    icon: "intelligence_artificielle",
    items: [
      {
        name: "Nom de l'outil 3",
        icon: "wrench",
        description: "Description de l'outil 3.",
        link: ""
      },
      {
        name: "Nom de l'outil 4",
        icon: "video",
        description: "Description de l'outil 4.",
        link: "https://exemple.com/outil-4"
      }
    ]
  }
];

// Certifications
export const certificationsData = [
  {
    name: "Nom de la certification 1",
    issuer: "Organisme 1",
    logo: { type: "icon", icon: "certifications" },
    status: "obtenu",
    kind: "certification",
    date: "20XX",
    description: "Description de la certification 1.",
    tags: ["Tag 1"],
    link: "https://exemple.com/certification-1",
    linkLabel: "Voir la certification"
  },
  {
    name: "Nom du badge 1",
    issuer: "Organisme 2",
    logo: { type: "icon", icon: "shield" },
    status: "obtenu",
    kind: "badge",
    date: "20XX",
    description: "Description du badge 1.",
    tags: ["Tag 2"],
    badgeLink: "https://exemple.com/badge-1",
    badgeLinkLabel: "Voir le badge",
    link: "https://exemple.com/formation-1",
    linkLabel: "Voir la formation"
  },
  {
    name: "Nom de la certification 2",
    issuer: "Organisme 3",
    logo: { type: "text", label: "LOGO" },
    status: "en_cours",
    kind: "certification",
    date: "Objectif : 20XX",
    description: "Description de la certification en cours de préparation.",
    tags: ["Tag 3"],
    link: "",
    linkLabel: "Voir l'attestation"
  }
];

// Veille
export const veilleTopics = [
  {
    tag: "TAG1",
    date: "20XX",
    name: "Titre du sujet de veille 1",
    tech: "Technologie concernée",
    description: "Description du sujet de veille 1.",
    link: "https://exemple.com/veille-1"
  },
  {
    tag: "TAG2",
    date: "20XX",
    name: "Titre du sujet de veille 2",
    tech: "Technologie concernée",
    description: "Description du sujet de veille 2.",
    link: "https://exemple.com/veille-2"
  }
];

export const veilleSources = [
  {
    name: "Nom de la source 1",
    description: "Description de la source 1.",
    link: "https://exemple.com/source-1",
    favicon: ""
  },
  {
    name: "Nom de la source 2",
    description: "Description de la source 2.",
    link: "https://exemple.com/source-2",
    favicon: ""
  }
];

// Portfolio
export const portfolioData = [
  {
    title: "Titre du projet 1",
    category: "Catégorie 1",
    desc: "Description du projet 1.",
    tags: ["Tag 1"],
    link: "https://exemple.com/projet-1",
    icon: "logo-github",
    image: ""
  },
  {
    title: "Titre du projet 2",
    category: "Catégorie 1",
    desc: "Description du projet 2.",
    tags: ["Tag 2"],
    link: "https://exemple.com/projet-2",
    icon: "logo-github"
  },
  {
    title: "Titre du projet 3",
    category: "Catégorie 2",
    desc: "Description du projet 3.",
    tags: ["Tag 3"],
    link: "https://exemple.com/projet-3",
    icon: "logo-github"
  }
];