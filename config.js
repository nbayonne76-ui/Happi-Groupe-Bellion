window.CONFIG = {

  /* ─── IDENTITÉ CLIENT ─── */
  client: {
    name:    "Groupe Bellion",
    initials:"GB",
    tagline: "Un siècle de négoce · 5 filiales · Métaux · Maritime · Logistique · Immobilier",
    colors: {
      primary:   "#1A2A4A",   /* navy institutionnel    */
      secondary: "#2EA3F2",   /* bleu signature Bellion */
      accent:    "#1E88E5"    /* bleu action            */
    }
  },

  /* ─── SLIDE 1 — COVER ─── */
  cover: {
    headline:  "H'appi pour Groupe Bellion",
    sub:       "Un guichet unique intelligent pour vos 5 filiales, sans toucher à votre SI existant",
    chips: [
      { label: "🤖 Bot guichet unique multi-filiales" },
      { label: "🎯 Qualification & routage des leads"  },
      { label: "📊 Dashboard groupe consolidé"        },
      { label: "🔗 Intégration CRM/ERP"               }
    ],
    presenter: "Nicolas Bayonne",
    role:      "Fondateur H'appi",
    contact:   "nbayonne76@gmail.com · contact@happi-bot.com",
    date:      "Mars 2026"
  },

  /* ─── SLIDE 2 — PROBLÈME ─── */
  problems: [
    {
      icon:  "🔀",
      title: "Sollicitations mal orientées entre filiales",
      desc:  "Les demandes entrantes ne correspondent pas toujours à la bonne filiale du groupe. Sans qualification automatique, vos équipes perdent du temps à rediriger les contacts, et certaines opportunités commerciales se perdent dans la mauvaise boîte email."
    },
    {
      icon:  "📋",
      title: "Suivi des prospects B2B fragmenté",
      desc:  "Dans un groupe multi-métiers, les prospects interagissent avec plusieurs entités sans vision centralisée. La qualification des leads, leur relance et leur transmission au bon commercial sont trop souvent manuelles et dispersées."
    },
    {
      icon:  "🔌",
      title: "Données de contact non exploitées en temps réel",
      desc:  "Les demandes de devis, questions logistiques et suivis de dossier transitent par email et téléphone sans traçabilité consolidée. Ces données pourraient alimenter votre pilotage commercial et améliorer la réactivité de chaque filiale."
    }
  ],

  /* ─── SLIDE 3 — SOLUTION ─── */
  features: [
    {
      icon:  "🤖",
      title: "Bot guichet unique : qualification & routage automatique",
      desc:  "Un seul point d'entrée pour toutes les demandes du groupe. Le bot qualifie la nature de la demande et route automatiquement vers la bonne filiale (Belmet, Belmar, BelQuest, NaviOuest, Bellion Immobilier). Disponible 24h/24. Réduction estimée de 65% des mauvaises redirections.",
      tag:   "En production"
    },
    {
      icon:  "🎯",
      title: "Qualification et suivi des leads B2B",
      desc:  "Capture automatique des informations clés (secteur, besoin, volume, urgence), transmission au bon commercial avec fiche prospect pré-remplie. Chaque filiale reçoit des leads qualifiés, pas des demandes brutes.",
      tag:   "En production"
    },
    {
      icon:  "📊",
      title: "Dashboard groupe : vision consolidée",
      desc:  "Vue unifiée des interactions, demandes et leads par filiale. Votre direction dispose d'un tableau de bord temps réel pour piloter la performance commerciale de l'ensemble du groupe.",
      tag:   "Phase 2"
    }
  ],

  /* ─── SLIDE 4 — DÉMO CHATBOT ─── */
  chatbot: {
    name:    "Bot H'appi · Guichet Unique Groupe Bellion",
    welcome: "Bonjour et bienvenue chez Groupe Bellion. 🏛️\nJe suis votre assistant digital. Dans quel domaine puis-je vous orienter ?",
    steps: {
      start: {
        opts: [
          ["🏗️ Négoce métaux & matériaux (Belmet)",    "belmet"],
          ["⚓ Maritime & services portuaires (Belmar)", "belmar"],
          ["🚢 Navigation & logistique (NaviOuest)",    "naviouest"],
          ["🔍 Services & accompagnement (BelQuest)",   "belquest"],
          ["🏠 Immobilier (Bellion Immobilier)",        "immo"]
        ]
      },

      /* ── BELMET ── */
      belmet: {
        fan: "🏗️ Négoce métaux & matériaux (Belmet)",
        bot: "Bienvenue chez Belmet, notre filiale spécialisée dans le négoce de métaux et matériaux. Quelle est la nature de votre demande ?",
        opts: [
          ["📦 Demande de devis matériaux",             "belmet_devis"],
          ["🚚 Suivi d'une commande en cours",          "belmet_suivi"],
          ["📞 Contacter un commercial Belmet",         "belmet_contact"],
          ["← Retour",                                  "start"]
        ]
      },
      belmet_devis: {
        fan: "📦 Demande de devis matériaux",
        bot: "Je transmets votre demande de devis à l'équipe commerciale Belmet. Indiquez-moi le type de matériau souhaité, les quantités estimées et votre délai. Un commercial vous recontacte sous 24h ouvrées avec une offre personnalisée.",
        opts: [["← Retour", "start"]]
      },
      belmet_suivi: {
        fan: "🚚 Suivi d'une commande en cours",
        bot: "Je consulte votre dossier. Indiquez-moi votre numéro de commande (format BM-XXXXX) et je vous communique l'état exact de votre livraison en temps réel.",
        opts: [["← Retour", "start"]]
      },
      belmet_contact: {
        fan: "📞 Contacter un commercial Belmet",
        bot: "Je transmets vos coordonnées à l'équipe commerciale Belmet. Un responsable vous recontacte sous 24h ouvrées pour discuter de vos besoins et vous proposer une offre adaptée.",
        opts: [["← Retour", "start"]]
      },

      /* ── BELMAR ── */
      belmar: {
        fan: "⚓ Maritime & services portuaires (Belmar)",
        bot: "Bienvenue chez Belmar, notre filiale spécialisée dans les services maritimes et portuaires. Comment puis-je vous aider ?",
        opts: [
          ["🚢 Demande de services portuaires",         "belmar_services"],
          ["📋 Renseignement sur une escale",           "belmar_escale"],
          ["📞 Contacter l'équipe Belmar",              "belmar_contact"],
          ["← Retour",                                  "start"]
        ]
      },
      belmar_services: {
        fan: "🚢 Demande de services portuaires",
        bot: "Je transmets votre demande à l'équipe Belmar. Précisez-moi le type de service souhaité (avitaillement, assistance, manutention) et le port concerné. Notre équipe vous revient sous 4h ouvrées.",
        opts: [["← Retour", "start"]]
      },
      belmar_escale: {
        fan: "📋 Renseignement sur une escale",
        bot: "Pour toute demande relative à une escale, indiquez-moi le port, les dates prévues et le type de navire. Notre équipe Belmar vous fournit toutes les informations nécessaires sous 2h ouvrées.",
        opts: [["← Retour", "start"]]
      },
      belmar_contact: {
        fan: "📞 Contacter l'équipe Belmar",
        bot: "Je transmets vos coordonnées à l'équipe Belmar. Un spécialiste maritime vous recontacte dans les plus brefs délais pour étudier votre besoin.",
        opts: [["← Retour", "start"]]
      },

      /* ── NAVIOUEST ── */
      naviouest: {
        fan: "🚢 Navigation & logistique (NaviOuest)",
        bot: "Bienvenue chez NaviOuest, notre filiale spécialisée dans la navigation et la logistique. Quelle est votre demande ?",
        opts: [
          ["📦 Demande de transport & logistique",      "navi_transport"],
          ["🗺️ Renseignement sur une route maritime",  "navi_route"],
          ["📞 Contacter NaviOuest",                   "navi_contact"],
          ["← Retour",                                  "start"]
        ]
      },
      navi_transport: {
        fan: "📦 Demande de transport & logistique",
        bot: "Je transmets votre demande logistique à l'équipe NaviOuest. Précisez l'origine, la destination, le type de marchandise et le volume estimé. Un devis vous est adressé sous 24h ouvrées.",
        opts: [["← Retour", "start"]]
      },
      navi_route: {
        fan: "🗺️ Renseignement sur une route maritime",
        bot: "Notre équipe NaviOuest dispose d'une expertise approfondie des routes maritimes de l'Ouest. Indiquez-moi les ports d'origine et de destination et notre équipe vous propose les meilleures options sous 4h.",
        opts: [["← Retour", "start"]]
      },
      navi_contact: {
        fan: "📞 Contacter NaviOuest",
        bot: "Je transmets vos coordonnées à l'équipe NaviOuest. Un expert logistique vous recontacte sous 24h ouvrées.",
        opts: [["← Retour", "start"]]
      },

      /* ── BELQUEST ── */
      belquest: {
        fan: "🔍 Services & accompagnement (BelQuest)",
        bot: "Bienvenue chez BelQuest, notre filiale de services et d'accompagnement. Comment puis-je vous orienter ?",
        opts: [
          ["🤝 Demande d'accompagnement",              "belquest_accompagnement"],
          ["📞 Contacter BelQuest",                    "belquest_contact"],
          ["← Retour",                                  "start"]
        ]
      },
      belquest_accompagnement: {
        fan: "🤝 Demande d'accompagnement",
        bot: "Je transmets votre demande à l'équipe BelQuest. Décrivez brièvement votre besoin et un conseiller vous recontacte sous 24h ouvrées pour qualifier ensemble la meilleure approche.",
        opts: [["← Retour", "start"]]
      },
      belquest_contact: {
        fan: "📞 Contacter BelQuest",
        bot: "Je transmets vos coordonnées à l'équipe BelQuest. Un conseiller vous recontacte dans les plus brefs délais.",
        opts: [["← Retour", "start"]]
      },

      /* ── IMMOBILIER ── */
      immo: {
        fan: "🏠 Immobilier (Bellion Immobilier)",
        bot: "Bienvenue chez Bellion Immobilier. Quelle est la nature de votre projet ?",
        opts: [
          ["🏢 Acquisition ou location professionnelle", "immo_pro"],
          ["📋 Estimation ou expertise immobilière",     "immo_expertise"],
          ["📞 Contacter Bellion Immobilier",            "immo_contact"],
          ["← Retour",                                   "start"]
        ]
      },
      immo_pro: {
        fan: "🏢 Acquisition ou location professionnelle",
        bot: "Je transmets votre projet à notre équipe Bellion Immobilier. Précisez la surface souhaitée, la localisation et votre calendrier. Un conseiller immobilier vous recontacte sous 24h ouvrées.",
        opts: [["← Retour", "start"]]
      },
      immo_expertise: {
        fan: "📋 Estimation ou expertise immobilière",
        bot: "Notre équipe Bellion Immobilier réalise des estimations et expertises sur mesure. Indiquez-moi le type de bien et la localisation — un expert vous contacte sous 48h ouvrées pour organiser la visite.",
        opts: [["← Retour", "start"]]
      },
      immo_contact: {
        fan: "📞 Contacter Bellion Immobilier",
        bot: "Je transmets vos coordonnées à l'équipe Bellion Immobilier. Un conseiller vous recontacte dans les plus brefs délais.",
        opts: [["← Retour", "start"]]
      }
    }
  },

  /* ─── SLIDE 5 — TÉMOIGNAGE CLIENT ─── */
  testimonial: {
    show: true,
    client: {
      name:     "Mobilier de France",
      initials: "MF",
      sector:   "Ameublement · Distribution multi-magasins · SAV national"
    },
    built: [
      { icon: "🤖", title: "Bot SAV intelligent",               desc: "Texte, vocal et tableau de bord opérateur — en production" },
      { icon: "📱", title: "Application mobile de traçabilité",  desc: "Suivi terrain en temps réel des interventions et livraisons" }
    ],
    quote:   "Olivier Bouteiller peut témoigner directement de la qualité de notre travail et de la valeur concrète apportée à Mobilier de France.",
    contact: "Olivier Bouteiller · Référence client Mobilier de France",
    note:    "Coordonnées LinkedIn et téléphone disponibles sur demande"
  },

  /* ─── SLIDE 6 — CONTACT ─── */
  cta: {
    title:    "Prochaine étape",
    subtitle: "30 minutes pour une démo personnalisée sur vos cas d'usage multi-filiales",
    chips: [
      "📅 Démo sur vos données réelles",
      "🔗 Intégration API votre CRM/ERP",
      "📋 Référence client disponible",
      "🚀 Déploiement en 4 semaines"
    ],
    contact: {
      name:   "Nicolas Bayonne",
      role:   "Fondateur H'appi",
      email:  "nbayonne76@gmail.com",
      email2: "contact@happi-bot.com",
      site:   "happi-bot.com"
    }
  }

};
