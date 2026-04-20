import { useEffect, useRef, useState } from "react";

// Home component - Main page component for ALBA TERRA VIVA CENTER website
const Home = () => {
  // State variables for menu, active step, and language
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeStep, setActiveStep] = useState(0);
  const [language, setLanguage] = useState('en');
  const scrollRevealRef = useRef(null);

  const heroStepTitlesByLanguage = {
    en: [
      "Discover culture, preserve heritage, and empower communities for a sustainable future.",
      "Tourism that inspires, every step a responsibility.",
      "From art to travel, toward a sustainable future."
    ],
    al: [
      "Zbulo kulturën, ruaj trashëgiminë dhe fuqizo komunitetet për një të ardhme të qëndrueshme.",
      "Turizëm që frymëzon, çdo hap një përgjegjësi.",
      "Nga arti tek udhëtimi, drejt një të ardhmeje të qëndrueshme."
    ],
    fn: [
      "Decouvrez la culture, preservez le patrimoine et donnez de la force aux communautes pour un avenir durable.",
      "Un tourisme qui inspire, chaque pas est une responsabilite.",
      "De l'art au voyage, vers un avenir durable."
    ]
  };

  const createContactItems = (content) => [
    {
      label: content.emailLabel,
      value: "albaterravivacenter@gmail.com",
      href: "mailto:albaterravivacenter@gmail.com",
      icon: "ri-mail-line"
    },
    {
      label: content.phoneLabel,
      value: "00355692573658",
      href: "tel:00355692573658",
      icon: "ri-phone-line"
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/albaterraviva/",
      icon: "ri-instagram-line",
      iconOnly: true,
      ariaLabel: content.instagramAria,
      newTab: true
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/",
      icon: "ri-linkedin-line",
      iconOnly: true,
      ariaLabel: content.linkedinAria,
      newTab: true
    }
  ];

  const contactItemsByLanguage = {
    en: createContactItems({
      emailLabel: "Email",
      phoneLabel: "Phone",
      instagramAria: "Open Instagram",
      linkedinAria: "Open LinkedIn"
    }),
    al: createContactItems({
      emailLabel: "Email",
      phoneLabel: "Telefon",
      instagramAria: "Hap Instagram",
      linkedinAria: "Hap LinkedIn"
    }),
    fn: createContactItems({
      emailLabel: "Email",
      phoneLabel: "Telephone",
      instagramAria: "Ouvrir Instagram",
      linkedinAria: "Ouvrir LinkedIn"
    })
  };

  const discoverCardsByLanguage = {
    en: [
      {
        title: "RURAL",
        subtitle: "Rural initiatives",
        icon: "ri-leaf-line"
      },
      {
        title: "ACTIVITIES",
        subtitle: "Activities",
        icon: "ri-run-line"
      },
      {
        title: "PROMOTION",
        subtitle: "Promotion",
        icon: "ri-megaphone-line"
      }
    ],
    al: [
      {
        title: "RURAL",
        subtitle: "Nisma rurale",
        icon: "ri-leaf-line"
      },
      {
        title: "AKTIVITETE",
        subtitle: "Aktivitete",
        icon: "ri-run-line"
      },
      {
        title: "PROMOVIM",
        subtitle: "Promovim",
        icon: "ri-megaphone-line"
      }
    ],
    fn: [
      {
        title: "RURAL",
        subtitle: "Initiatives rurales",
        icon: "ri-leaf-line"
      },
      {
        title: "ACTIVITES",
        subtitle: "Activites",
        icon: "ri-run-line"
      },
      {
        title: "PROMOTION",
        subtitle: "Promotion",
        icon: "ri-megaphone-line"
      }
    ]
  };

  const footerContentByLanguage = {
    en: {
      description:
        "Discover culture, preserve heritage, and empower communities for a sustainable future.",
      quickLinksTitle: "Quick Links",
      contactTitle: "Contact Us",
      location: "Tirana, Albania",
      policies: ["Terms", "Privacy", "Cookies"]
    },
    al: {
      description:
        "Zbulo kulturën, ruaj trashëgiminë dhe fuqizo komunitetet për një të ardhme të qëndrueshme.",
      quickLinksTitle: "Lidhje Te Shpejta",
      contactTitle: "Na Kontaktoni",
      location: "Tirane, Shqiperi",
      policies: ["Kushtet", "Privatesia", "Cookies"]
    },
    fn: {
      description:
        "Decouvrez la culture, preservez le patrimoine et donnez de la force aux communautes pour un avenir durable.",
      quickLinksTitle: "Liens Rapides",
      contactTitle: "Contact",
      location: "Tirana, Albanie",
      policies: ["Conditions", "Confidentialite", "Cookies"]
    }
  };

  // Translations object for English, Albanian, and French languages
  const translations = {
    en: {
      nav: {
        home: "HOME",
        about: "ABOUT",
        tour: "TOURISM",
        package: "PROJECT",
        contact: "CONTACT",
        bookTrip: "CONTACT US"
      },
      hero: {
        elevate: "",
        step1Title: heroStepTitlesByLanguage.en[0],
        step1Desc: "",
        step2Title: heroStepTitlesByLanguage.en[1],
        step2Desc: "",
        step3Title: heroStepTitlesByLanguage.en[2],
        step3Desc: "",
        bookButton: "Discover More"
      },
      about: {
        label: "ABOUT",
        title: "ALBA TERRA VIVA CENTER",
        paragraphs: [
          "ALBA TERRA VIVA CENTER is an institution whose purpose is to strengthen civic sustainability, promote cultural development, advance tourism, and foster environmental sustainability; to empower individuals through education and intercultural exchange between Albania and other international cultures; to raise awareness; and to encourage, promote, and support the development of Albanian society. The Center also aims to establish an inclusive, multifunctional space for the implementation of intercultural, environmental, artistic, ecological, academic, gastronomic, sporting, recreational, and social activities.",
          "Furthermore, the Center seeks to enhance social well-being through the implementation of projects and initiatives undertaken in accordance with the objectives set out in its statute and strategic plan."
        ],

        imageAlt: "ALBA TERRA VIVA CENTER community"
      },
      tourism: {
        title: "TOURISM & SUSTAINABILITY & PROJECTS",
        paragraphs: [
          "ALBA TERRA VIVA CENTER carries out activities in the field of sustainable tourism development by undertaking concrete actions and implementing both theoretical and practical initiatives for young people in tourism-related fields, with the aim of protecting local communities and preserving their ways of life."
        ],
        cards: [
          {
            title: "Project 1",
            location: "Project 1 description",
            rating: "4.7",
            image: "/assets/destination-1.jpg"
          },
          {
            title: "Project 2",
            location: "Project 2 description",
            rating: "4.5",
            image: "/assets/destination-2.jpg"
          },
          {
            title: "Project 3",
            location: "Project 3 description",
            rating: "4.8",
            image: "/assets/destination-3.jpg"
          }
        ],
        button: "See More Projects"
      },
      showcase: {
        title: "CULTURE & SUSTAINABILITY",
        paragraphs: [
          "ALBA TERRA VIVA CENTER is committed to the protection and promotion of all cultures present in Albania and beyond through art and cultural heritage, fostering constructive social and economic reflection, and strengthening national and international cultural exchanges while preserving and promoting authenticity."
        ],
        button: "Contact Us"
      },
      sustainability: {
        title: "SUSTAINABILITY",
        paragraphs: [
          "ALBA TERRA VIVA CENTER provides services and supports the organization and promotion of initiatives related to ecological activities; the protection of natural ecosystems and biodiversity; tourism development; and intercultural, environmental, artistic, academic, gastronomic, sporting, recreational, and social activities.",
          "These initiatives contribute to improving quality of life and generating a positive impact on society, while also promoting sustainable development by empowering local communities to enhance their social and economic well-being and to ensure long-term continuity."
        ]
      },
      banner: {
        items: ["TOURISM", "CULTURE", "SUSTAINABILITY"]
      },
      discover: {
        title: "Focus Areas",
        description: "Rural initiatives, activities, and promotion."
      },
      consulting: {
        title: "CONSULTING & SUSTAINABILITY",
        features: [
          {
            title: "EVENTE",
            subtitle: "Events",
            icon: "ri-calendar-event-line"
          },
          {
            title: "SOCIALE",
            subtitle: "Social",
            icon: "ri-team-line"
          },
          {
            title: "QËNDRUESHMËRI / ZHVILLIM",
            subtitle: "Developement",
            icon: "ri-leaf-line"
          }
        ],
        paragraphs: [
          "ALBA TERRA VIVA CENTER provides consultancy services to public institutions, local authorities, non-governmental organizations, and private stakeholders in Albania throughout the entire project development cycle in the humanitarian, tourism, cultural, and technological fields, with an educational, cultural, and social focus—from territorial analysis and strategic planning to product structuring and destination positioning.",
          "Our approach integrates field-based knowledge of Albanian territories with international methodologies in sustainable tourism, spatial planning, and destination management. By collaborating with a network of national and international experts, we deliver concrete and implementable solutions focused on long-term value creation, community engagement, and the responsible development of emerging destinations."
        ]
      },
      contact: {
        title: "CONTACT",
        description: "Reach us by email, phone, Instagram, or LinkedIn, or send a message.",
        items: contactItemsByLanguage.en,
        form: {
          nameLabel: "Full Name",
          namePlaceholder: "Enter your name",
          emailLabel: "Email Address",
          emailPlaceholder: "Enter your email",
          messageLabel: "Message",
          messagePlaceholder: "Write your message",
          button: "Send Message"
        }
      }
    },
    al: {
      nav: {
        home: "KRYEFAQE",
        about: "RRETH",
        tour: "TURIZMI",
        package: "PROJEKTE",
        contact: "KONTAKT",
        bookTrip: "NA KONTAKTONI"
      },
      hero: {
        elevate: "",
        step1Title: heroStepTitlesByLanguage.al[0],
        step1Desc: "",
        step2Title: heroStepTitlesByLanguage.al[1],
        step2Desc: "",
        step3Title: heroStepTitlesByLanguage.al[2],
        step3Desc: "",
        bookButton: "Zbulo Me Shume"
      },
      about: {
        label: "RRETH NESH",
        title: "ALBA TERRA VIVA CENTER",
        paragraphs: [
          "ALBA TERRA VIVA CENTER është një Qendër që ka për qëllim forcimin e qëndrueshmërisë qytetare, zhvillimin kulturor, zhvillimin e turzmit dhe qëndrueshmërinë mjedisore, fuqizimin e individëve nëpërmjet arsimit dhe shkëmbimit kulturor mes Shqipërisë dhe kulturave të tjera të huaja, rritjen e sensibilizimit, inkurajimin, promovimin dhe zhvillimin e shoqërisë shqiptare, ndërtimin e një hapësire multifunksionale gjithëpërfshirëse për zhvillimin e aktiviteteve ndërkulturore, mjedisore, artistike, ekologjike, akademike, gastronomike, sportive, rekreative dhe sociale.",
          "Gjithashtu Qendra ka për qëllim përmirësimin e jetës sociale përmes zbatimit të projekteve dhe të aksioneve që do të ndërmerren, bazuar në objektivat e parashikuara nga statuti dhe nga plani i saj strategjik."
        ],
  
        imageAlt: "Komuniteti ALBA TERRA VIVA CENTER"
      },
      tourism: {
        title: "TURIZMI & QENDRUESHMERI & PROJEKTE",
        paragraphs: [
          "Qendra ALBA TERRA VIVA CENTER ushtron veprimtari në zhvillimin e Turizmit  të qëndrueshëm duke ndërmarë aksione konkrete në zhvillimin e aktiviteteve teorike dhe praktike për të rinj në fushat e turizmit me qëllim mbrojtjen e komuniteteve dhe mënyrën së tyre të jetesës."
        ],
        cards: [
          {
            title: "Traditë dhe Futurizëm",
            location: "Nju Jork, SHBA",
            rating: "4.7",
            image: "/assets/destination-1.jpg"
          },
          {
            title: "Qyteti i Dritave",
            location: "Paris, Francë",
            rating: "4.5",
            image: "/assets/destination-2.jpg"
          },
          {
            title: "Ishulli i Perëndive",
            location: "Bali, Indonezi",
            rating: "4.8",
            image: "/assets/destination-3.jpg"
          }
        ],
        cardsOverride: [
          {
            title: "Projekti 1",
            location: "Pershkrimi i projektit 1",
            rating: "4.7",
            image: "/assets/destination-1.jpg"
          },
          {
            title: "Projekti 2",
            location: "Pershkrimi i projektit 2",
            rating: "4.5",
            image: "/assets/destination-2.jpg"
          },
          {
            title: "Projekti 3",
            location: "Pershkrimi i projektit 3",
            rating: "4.8",
            image: "/assets/destination-3.jpg"
          }
        ],
        button: "Shiko me shum projekte"
      },
      showcase: {
        title: "KULTURE & QENDRUESHMERI",
        paragraphs: [
          "ALBA TERRA VIVA CENTER është e angazhuar në mbrojtjen dhe promovimin e të gjitha kulturave të pranishme në Shqipëri dhe më gjerë nëpërmjet artit dhe trashëgimisë kulturore, reflektimeve produktive, sociale dhe ekonomike si dhe forcimin e shkëmbimeve kulturore kombëtare e më gjerë duke ruajtur dhe promovuar autenticitetin."
        ],
        button: "Na Kontaktoni"
      },
      sustainability: {
        title: "QENDRUESHMERI",
        paragraphs: [
          "ALBA TERRA VIVA CENTER ofron dhënien e shërbimeve, organizimin, promovimin dhe mbështetjen për: realizimin e aktiviteteve ekologjike, mbrojtjen e ekosistemeve në natyrë, biodiversitetin, realizimin aktiviteteve për turizmin, aktiviteteve ndërkulturore, mjedisore, artistike, akademike, gastronomike, sportive, rekreative dhe sociale,",
          "të cilat ndihmojnë në përmirësimin e jetës dhe që kane impakt pozitiv në shoqëri, gjithashtu nxisin zhvillimin e qëndrueshëm duke fuqizuar komunitetet lokale për rritje të mirqënies së tyre sociale e ekonomike duke krijuar vazhdimësi."
        ]
      },
      banner: {
        items: ["TURIZMI", "KULTURE", "QENDRUESHMERI"],
        exp: "Vite Përvoje",
        clients: "Klientë të Lumtur",
        ratings: "Vlerësimet Në Përgjithësi"
      },
      discover: {
        title: "Fushat e Veprimtarisë",
        description: "Nisma rurale, aktivitete dhe promovim."
      },
      clients: {
        title: "I Dashur Nga Mijëra Udhëtarë",
        description: "Zbulohet Historitë e Dëshirës për Udhëtim dhe Kujtimeve të Dashura Nëpërmjet Syve të Klientëve Tanë të Vlerësuar."
      },
      consulting: {
        title: "CONSULTING & QENDRUESHMERI",
        features: [
          {
            title: "EVENTE",
            subtitle: "Events",
            icon: "ri-calendar-event-line"
          },
          {
            title: "SOCIALE",
            subtitle: "Social",
            icon: "ri-team-line"
          },
          {
            title: "QËNDRUESHMËRI / ZHVILLIM",
            subtitle: "Developement",
            icon: "ri-leaf-line"
          }
        ],
        paragraphs: [
          "ALBA TERRA VIVA CENTER ofron sherimin e konsulencës për institucionet publike, autoritetet vendore, organizatat joqeveritare dhe aktorët privatë në Shqipëri përgjatë të gjithë ciklit të projekteve të zhvillimit në fushat humanitare, turizmit, kulturore, teknologjike me fokus edukativ, kulturor e social: nga analiza territoriale, planifikimi strategjik, strukturimi i produkteve, deri te pozicionimi i destinacioneve.",
          "Qasja jonë kombinon njohuritë e bazuara në terren mbi territorët shqiptare me metodologji ndërkombëtare në turizmin e qëndrueshëm, planifikimin hapësinor dhe menaxhimin e destinacioneve. Duke bashkëpunuar me një rrjet ekspertësh vendas dhe ndërkombëtarë, ne ofrojmë zgjidhje konkrete dhe të zbatueshme, të fokusuara në krijimin e vlerës afatgjatë, përfshirjen e komuniteteve dhe zhvillimin e përgjegjshëm të destinacioneve në zhvillim."
        ]
      },
      contact: {
        title: "KONTAKT",
        description: "Na kontaktoni me email, telefon, Instagram ose LinkedIn, ose dergoni nje mesazh.",
        items: contactItemsByLanguage.al,
        form: {
          nameLabel: "Emri i Plote",
          namePlaceholder: "Shkruani emrin tuaj",
          emailLabel: "Adresa e Emailit",
          emailPlaceholder: "Shkruani emailin tuaj",
          messageLabel: "Mesazhi",
          messagePlaceholder: "Shkruani mesazhin tuaj",
          button: "Dergoni Mesazhin"
        }
      }
    }
  };

  const frenchTranslations = {
    ...translations.en,
    nav: {
      ...translations.en.nav,
      home: "ACCUEIL",
      about: "A PROPOS",
      tour: "TOURISME",
      package: "PROJETS",
      contact: "CONTACT",
      bookTrip: "NOUS CONTACTER"
    },
    hero: {
      ...translations.en.hero,
      elevate: "",
      step1Title: heroStepTitlesByLanguage.fn[0],
      step1Desc: "",
      step2Title: heroStepTitlesByLanguage.fn[1],
      step2Desc: "",
      step3Title: heroStepTitlesByLanguage.fn[2],
      step3Desc: "",
      bookButton: "Decouvrir plus"
    },
    about: {
      ...translations.en.about,
      label: "A PROPOS",
      paragraphs: [
        "ALBA TERRA VIVA CENTER est une institution dont la mission est de renforcer la durabilite civique, de promouvoir le developpement culturel, de faire avancer le tourisme et de soutenir la durabilite environnementale; d'accompagner les individus par l'education et l'echange interculturel entre l'Albanie et d'autres cultures internationales; de sensibiliser; et d'encourager, promouvoir et soutenir le developpement de la societe albanaise. Le Centre vise egalement a creer un espace inclusif et multifonctionnel pour la mise en oeuvre d'activites interculturelles, environnementales, artistiques, ecologiques, academiques, gastronomiques, sportives, recreatives et sociales.",
        "En outre, le Centre cherche a ameliorer le bien-etre social grace a la mise en oeuvre de projets et d'initiatives realises conformement aux objectifs prevus par son statut et son plan strategique."
      ],
      imageAlt: "Communaute ALBA TERRA VIVA CENTER"
    },
    tourism: {
      ...translations.en.tourism,
      title: "TOURISME & DURABILITE & PROJETS",
      paragraphs: [
        "ALBA TERRA VIVA CENTER mene des activites dans le domaine du developpement du tourisme durable en entreprenant des actions concretes et en mettant en oeuvre des initiatives theoriques et pratiques pour les jeunes dans les domaines lies au tourisme, afin de proteger les communautes locales et de preserver leur mode de vie."
      ],
      cards: [
        {
          title: "Projet 1",
          location: "Description du projet 1",
          rating: "4.7",
          image: "/assets/destination-1.jpg"
        },
        {
          title: "Projet 2",
          location: "Description du projet 2",
          rating: "4.5",
          image: "/assets/destination-2.jpg"
        },
        {
          title: "Projet 3",
          location: "Description du projet 3",
          rating: "4.8",
          image: "/assets/destination-3.jpg"
        }
      ],
      button: "Voir Plus De Projets"
    },
    showcase: {
      ...translations.en.showcase,
      title: "CULTURE & DURABILITE",
      paragraphs: [
        "ALBA TERRA VIVA CENTER s'engage a proteger et a promouvoir toutes les cultures presentes en Albanie et au-dela a travers l'art et le patrimoine culturel, en favorisant une reflexion sociale et economique constructive, et en renforcant les echanges culturels nationaux et internationaux tout en preservant et en valorisant l'authenticite."
      ],
      button: "Nous Contacter"
    },
    sustainability: {
      ...translations.en.sustainability,
      title: "DURABILITE",
      paragraphs: [
        "ALBA TERRA VIVA CENTER fournit des services et soutient l'organisation et la promotion d'initiatives liees aux activites ecologiques; a la protection des ecosystemes naturels et de la biodiversite; au developpement du tourisme; ainsi qu'aux activites interculturelles, environnementales, artistiques, academiques, gastronomiques, sportives, recreatives et sociales.",
        "Ces initiatives contribuent a ameliorer la qualite de vie et a generer un impact positif sur la societe, tout en favorisant le developpement durable par l'autonomisation des communautes locales afin d'ameliorer leur bien-etre social et economique et d'assurer une continuite a long terme."
      ]
    },
    banner: {
      ...translations.en.banner,
      items: ["TOURISME", "CULTURE", "DURABILITE"]
    },
    discover: {
      ...translations.en.discover,
      title: "Domaines d'action",
      description: "Initiatives rurales, activites et promotion."
    },
    clients: {
      ...translations.en.clients,
      title: "Aime par des milliers de voyageurs",
      description: "Decouvrez les histoires d'evasion et de souvenirs precieux a travers les yeux de nos clients apprecies."
    },
    consulting: {
      ...translations.en.consulting,
      title: "CONSEIL & DURABILITE",
      features: [
        {
          title: "EVENEMENTS",
          subtitle: "Evenements",
          icon: "ri-calendar-event-line"
        },
        {
          title: "SOCIAL",
          subtitle: "Social",
          icon: "ri-team-line"
        },
        {
          title: "DURABILITE / DEVELOPPEMENT",
          subtitle: "Developpement",
          icon: "ri-leaf-line"
        }
      ],
      paragraphs: [
        "ALBA TERRA VIVA CENTER fournit des services de conseil aux institutions publiques, aux autorites locales, aux organisations non gouvernementales et aux acteurs prives en Albanie tout au long du cycle de developpement de projets dans les domaines humanitaire, touristique, culturel et technologique, avec un accent educatif, culturel et social, de l'analyse territoriale et de la planification strategique jusqu'a la structuration des produits et au positionnement des destinations.",
        "Notre approche integre une connaissance de terrain des territoires albanais avec des methodologies internationales en tourisme durable, en planification spatiale et en gestion des destinations. En collaborant avec un reseau d'experts nationaux et internationaux, nous proposons des solutions concretes et applicables, centrees sur la creation de valeur a long terme, l'implication des communautes et le developpement responsable des destinations emergentes."
      ]
    },
    contact: {
      ...translations.en.contact,
      title: "CONTACT",
      description: "Contactez-nous par email, telephone, Instagram ou LinkedIn, ou envoyez un message.",
      items: contactItemsByLanguage.fn,
      form: {
        ...translations.en.contact.form,
        nameLabel: "Nom complet",
        namePlaceholder: "Entrez votre nom",
        emailLabel: "Adresse email",
        emailPlaceholder: "Entrez votre email",
        messageLabel: "Message",
        messagePlaceholder: "Ecrivez votre message",
        button: "Envoyer le message"
      }
    }
  };

  translations.fn = frenchTranslations;
  translations.al = {
    ...translations.al,
    tourism: {
      ...translations.al.tourism,
      cards: translations.al.tourism.cardsOverride ?? translations.al.tourism.cards
    }
  };

  const handleLanguageChange = (lang) => {
    setLanguage(lang);
  };

  const t = translations[language] ?? translations.en;
  const languageOptions = [
    { code: "en", label: "EN" },
    { code: "al", label: "AL" },
    { code: "fn", label: "FN" }
  ];
  const localizedContactItems =
    contactItemsByLanguage[language] ?? contactItemsByLanguage.en;
  const footerContent =
    footerContentByLanguage[language] ?? footerContentByLanguage.en;
  const discoverCards =
    discoverCardsByLanguage[language] ?? discoverCardsByLanguage.en;
  const contactInfoItems = localizedContactItems.filter((item) => !item.iconOnly);
  const contactSocialItems = localizedContactItems.filter((item) => item.iconOnly);
  const steps = heroStepTitlesByLanguage[language] ?? heroStepTitlesByLanguage.en;

  useEffect(() => {
    const scrollRevealOption = {
      origin: "bottom",
      distance: "50px",
      duration: 1000,
    };

    if (typeof window.ScrollReveal === "function") {
      const scrollReveal = window.ScrollReveal();
      scrollRevealRef.current = scrollReveal;

      scrollReveal.reveal(".header__image img", {
        ...scrollRevealOption,
        origin: "right",
      });
      scrollReveal.reveal(".header__content p", {
        ...scrollRevealOption,
        delay: 500,
      });
      scrollReveal.reveal(".header__content h1", {
        ...scrollRevealOption,
        delay: 1000,
      });
      scrollReveal.reveal(".header__btns", {
        ...scrollRevealOption,
        delay: 1500,
      });

      scrollReveal.reveal(".about__content", {
        ...scrollRevealOption,
      });
      scrollReveal.reveal(".about__image", {
        ...scrollRevealOption,
        origin: "right",
        delay: 300,
      });

      scrollReveal.reveal(".destination__card", {
        ...scrollRevealOption,
        interval: 500,
      });

      scrollReveal.reveal(".showcase__image img", {
        ...scrollRevealOption,
        origin: "left",
      });
      scrollReveal.reveal(".showcase__content h4", {
        ...scrollRevealOption,
        delay: 500,
      });
      scrollReveal.reveal(".showcase__content p", {
        ...scrollRevealOption,
        delay: 1000,
      });
      scrollReveal.reveal(".showcase__btn", {
        ...scrollRevealOption,
        delay: 1500,
      });
      scrollReveal.reveal(".sustainability__content", {
        ...scrollRevealOption,
      });
      scrollReveal.reveal(".sustainability__art", {
        ...scrollRevealOption,
        origin: "right",
        delay: 300,
      });

      scrollReveal.reveal(".banner__card", {
        ...scrollRevealOption,
        interval: 500,
      });

      scrollReveal.reveal(".discover__card", {
        ...scrollRevealOption,
        interval: 500,
      });
      scrollReveal.reveal(".consulting__card", {
        ...scrollRevealOption,
        delay: 300,
      });
      scrollReveal.reveal(".contact__info", {
        ...scrollRevealOption,
      });
      scrollReveal.reveal(".contact__form", {
        ...scrollRevealOption,
        origin: "right",
        delay: 300,
      });
      scrollReveal.reveal(".contact__item", {
        ...scrollRevealOption,
        interval: 200,
      });
    }

    // Auto-rotate steps every 5 seconds
    const stepInterval = setInterval(() => {
      setActiveStep((prevStep) => (prevStep + 1) % 3);
    }, 5000);

    return () => {
      clearInterval(stepInterval);
      if (
        scrollRevealRef.current &&
        typeof scrollRevealRef.current.destroy === "function"
      ) {
        scrollRevealRef.current.destroy();
        scrollRevealRef.current = null;
      }
    };
  }, []);

  const handleMenuToggle = () => {
    setIsMenuOpen((open) => !open);
  };

  const handleNavClick = () => {
    setIsMenuOpen(false);
  };

  const handleStepClick = (index) => {
    setActiveStep(index);
  };

  return (
    <>
      {/* Navigation Section */}
      <nav>
        <div className="nav__header">
          <div className="nav__logo">
            <a href="#" className="logo" aria-label="Alba Terra Viva Center">
              <img
                src="/assets/20off.jpg"
                alt="Alba Terra Viva Center logo"
                className="logo__image"
              />
            </a>
          </div>
          <div className="nav__menu__btn" onClick={handleMenuToggle}>
            <i className={isMenuOpen ? "ri-close-line" : "ri-menu-line"}></i>
          </div>
        </div>
        <ul
          className={`nav__links${isMenuOpen ? " open" : ""}`}
          onClick={handleNavClick}
        >
          <li>
            <a href="#home">{t.nav.home}</a>
          </li>
          <li>
            <a href="#about">{t.nav.about}</a>
          </li>
          <li>
            <a href="#tour">{t.nav.tour}</a>
          </li>
          <li>
            <a href="#package">{t.nav.package}</a>
          </li>
          <li>
            <a href="#contact">{t.nav.contact}</a>
          </li>
          <li
            className="nav__lang__item"
            onClick={(event) => event.stopPropagation()}
          >
            <div
              className="nav__lang nav__lang--mobile"
              role="group"
              aria-label="Language selector"
            >
              {languageOptions.map((option) => (
                <button
                  key={option.code}
                  type="button"
                  className={`lang__btn ${
                    language === option.code ? "active" : ""
                  }`}
                  onClick={() => handleLanguageChange(option.code)}
                  aria-pressed={language === option.code}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </li>
        </ul>
        <div className="nav__btns">
          <div className="nav__lang" role="group" aria-label="Language selector">
            {languageOptions.map((option) => (
              <button
                key={option.code}
                type="button"
                className={`lang__btn ${
                  language === option.code ? "active" : ""
                }`}
                onClick={() => handleLanguageChange(option.code)}
                aria-pressed={language === option.code}
              >
                {option.label}
              </button>
            ))}
          </div>
          <button className="btn">{t.nav.bookTrip}</button>
        </div>
      </nav>

      <header id="home" className="hero">
        <div className="hero__panel">
          <div className="header__container">
            <div className="header__content">
              <div className="hero__steps" aria-hidden="true">
                <span 
                  className={`hero__step ${activeStep === 0 ? "is-active" : ""}`}
                  onClick={() => handleStepClick(0)}
                  role="button"
                  tabIndex={0}
                >
                  1
                </span>
                <span 
                  className={`hero__step ${activeStep === 1 ? "is-active" : ""}`}
                  onClick={() => handleStepClick(1)}
                  role="button"
                  tabIndex={0}
                >
                  2
                </span>
                <span 
                  className={`hero__step ${activeStep === 2 ? "is-active" : ""}`}
                  onClick={() => handleStepClick(2)}
                  role="button"
                  tabIndex={0}
                >
                  3
                </span>
              </div>
              <h1 className="hero__content-fade">{steps[activeStep]}</h1>
              <div className="header__btns">
                <button className="btn">{t.hero.bookButton}</button>
                <button
                  className="hero__play"
                  type="button"
                  aria-label="Watch video"
                >
                  <i className="ri-play-fill"></i>
                </button>
              </div>
            </div>
          </div>
        </div>

      </header>

      <section className="section__container about__container" id="about">
        <div className="about__card">
          <div className="about__content">
            <span className="about__pill">{t.about.label}</span>
            <h2 className="about__title">{t.about.title}</h2>
            <div className="about__copy">
              {t.about.paragraphs.map((paragraph, index) => (
                <p className="about__text" key={index}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className="about__image">
            <img src="/assets/showcase.jpg" alt={t.about.imageAlt} />
          </div>
        </div>
      </section>

      <section className="section__container destination__container tourism__container" id="tour">
        <h2 className="section__header">{t.tourism.title}</h2>
        <div className="tourism__description">
          {t.tourism.paragraphs.map((paragraph, index) => (
            <p className="section__description" key={index}>
              {paragraph}
            </p>
          ))}
        </div>
        <div className="destination__grid">
          {t.tourism.cards.map((card, index) => (
            <div className="destination__card" key={`${card.title}-${index}`}>
              <img src={card.image} alt={card.title} />
              <div className="destination__card__details">
                <div>
                  <h4>{card.title}</h4>
                  <p>{card.location}</p>
                </div>
                <div className="destination__rating">
                  <span>
                    <i className="ri-star-fill"></i>
                  </span>
                  {card.rating}
                </div>
              </div>
            </div>
          ))}
        </div>
        <div className="tourism__cta">
          <a className="btn tourism__btn" href="#package">
            {t.tourism.button}
            <span>
              <i className="ri-arrow-right-line"></i>
            </span>
          </a>
        </div>
      </section>

      <section className="section__container showcase__container" id="package">
        <div className="showcase__image">
          <img src="/assets/showcase.jpg" alt="showcase" />
        </div>
        <div className="showcase__content">
          <h4>{t.showcase.title}</h4>
          {t.showcase.paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
          <div className="showcase__btn">
            <button className="btn">
              {t.showcase.button}
              <span>
                <i className="ri-arrow-right-line"></i>
              </span>
            </button>
          </div>
        </div>
      </section>

      <section className="section__container banner__container">
        {t.banner.items.map((item, index) => (
          <div className="banner__card" key={`${item}-${index}`}>
            <h4>{item}</h4>
          </div>
        ))}
      </section>

      <section className="section__container discover__container">
        <h2 className="section__header">{t.discover.title}</h2>
        <p className="section__description">
          {t.discover.description}
        </p>
        <div className="discover__grid">
          {discoverCards.map((card, index) => (
            <div className="discover__card" key={`${card.title}-${index}`}>
              <span>
                <i className={card.icon}></i>
              </span>
              <h4>{card.title}</h4>
              <p className="discover__subtitle">{card.subtitle}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="section__container sustainability__container" id="sustainability">
        <div className="sustainability__card">
          <div className="sustainability__content">
            <h2 className="sustainability__title">{t.sustainability.title}</h2>
            <div className="sustainability__copy">
              {t.sustainability.paragraphs.map((paragraph, index) => (
                <p className="sustainability__text" key={index}>
                  {paragraph}
                </p>
              ))}
            </div>
          </div>
          <div className="sustainability__art" aria-hidden="true">
            <div className="sustainability__icon">
              <i className="ri-leaf-line"></i>
            </div>
          </div>
        </div>
      </section>

      <section className="section__container consulting__container" id="consulting">
        <h2 className="section__header consulting__title">{t.consulting.title}</h2>
        <div className="consulting__card">
          <div className="consulting__copy">
            {t.consulting.paragraphs.map((paragraph, index) => (
              <p className="consulting__text" key={index}>
                {paragraph}
              </p>
            ))}
          </div>
        </div>
      </section>

      <section className="section__container contact__container" id="contact">
        <div className="contact__card">
          <div className="contact__info">
            <h2 className="contact__title">{t.contact.title}</h2>
            <p className="contact__description">{t.contact.description}</p>
            <div className="contact__list">
              {contactInfoItems.map((item, index) => (
                <div className="contact__item" key={`${item.label}-${index}`}>
                  <span>
                    <i className={item.icon}></i>
                  </span>
                  <div>
                    <h4>{item.label}</h4>
                    <a
                      href={item.href}
                      {...(item.newTab ? { target: "_blank", rel: "noreferrer" } : {})}
                    >
                      {item.value}
                    </a>
                  </div>
                </div>
              ))}
            </div>
            {contactSocialItems.length > 0 && (
              <div className="contact__socials" aria-label="Social links">
                {contactSocialItems.map((item, index) => (
                  <a
                    className="contact__social"
                    key={`${item.label}-${index}`}
                    href={item.href}
                    aria-label={item.ariaLabel ?? item.label}
                    {...(item.newTab ? { target: "_blank", rel: "noreferrer" } : {})}
                  >
                    <i className={item.icon}></i>
                  </a>
                ))}
              </div>
            )}
          </div>
          <form className="contact__form" action="#">
            <div className="contact__field">
              <label htmlFor="contact-name">{t.contact.form.nameLabel}</label>
              <input
                id="contact-name"
                type="text"
                placeholder={t.contact.form.namePlaceholder}
              />
            </div>
            <div className="contact__field">
              <label htmlFor="contact-email">{t.contact.form.emailLabel}</label>
              <input
                id="contact-email"
                type="email"
                placeholder={t.contact.form.emailPlaceholder}
              />
            </div>
            <div className="contact__field">
              <label htmlFor="contact-message">{t.contact.form.messageLabel}</label>
              <textarea
                id="contact-message"
                rows="5"
                placeholder={t.contact.form.messagePlaceholder}
              ></textarea>
            </div>
            <button className="btn contact__btn" type="submit">
              {t.contact.form.button}
            </button>
          </form>
        </div>
      </section>

      <footer>
        <div className="section__container footer__container">
          <div className="footer__main">
            <div className="footer__col footer__brand">
              <div className="footer__logo">
                <a href="#" className="logo" aria-label="Alba Terra Viva Center">
                  <img
                    src="/assets/20off.jpg"
                    alt="Alba Terra Viva Center logo"
                    className="logo__image"
                  />
                </a>
              </div>
              <p>
                {footerContent.description}
              </p>
              <a
                className="footer__email"
                href="mailto:albaterravivacenter@gmail.com"
              >
                albaterravivacenter@gmail.com
              </a>
              <ul className="footer__socials">
                <li>
                  <a href="#" aria-label="Open Facebook">
                    <i className="ri-facebook-fill"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.instagram.com/albaterraviva/"
                    aria-label="Open Instagram"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="ri-instagram-line"></i>
                  </a>
                </li>
                <li>
                  <a
                    href="https://www.linkedin.com/"
                    aria-label="Open LinkedIn"
                    target="_blank"
                    rel="noreferrer"
                  >
                    <i className="ri-linkedin-line"></i>
                  </a>
                </li>
              </ul>
            </div>
            <div className="footer__columns">
              <div className="footer__col">
                <h4>{footerContent.quickLinksTitle}</h4>
                <ul className="footer__links">
                  <li>
                    <a href="#home">{t.nav.home}</a>
                  </li>
                  <li>
                    <a href="#about">{t.nav.about}</a>
                  </li>
                  <li>
                    <a href="#tour">{t.nav.tour}</a>
                  </li>
                  <li>
                    <a href="#package">{t.nav.package}</a>
                  </li>
                </ul>
              </div>
              <div className="footer__col">
                <h4>{footerContent.contactTitle}</h4>
                <ul className="footer__links">
                  <li>
                    <a href="tel:00355692573658">
                      <span>
                        <i className="ri-phone-fill"></i>
                      </span>
                      00355692573658
                    </a>
                  </li>
                  <li>
                    <a href="mailto:albaterravivacenter@gmail.com">
                      <span>
                        <i className="ri-record-mail-line"></i>
                      </span>
                      albaterravivacenter@gmail.com
                    </a>
                  </li>
                  <li>
                    <a href="#">
                      <span>
                        <i className="ri-map-pin-2-fill"></i>
                      </span>
                      {footerContent.location}
                    </a>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
        <div className="section__container footer__bar">
          <ul className="footer__policy">
            <li>
              <a href="#">{footerContent.policies[0]}</a>
            </li>
            <li>
              <a href="#">{footerContent.policies[1]}</a>
            </li>
            <li>
              <a href="#">{footerContent.policies[2]}</a>
            </li>
          </ul>
          <p>Copyright © 2026 EAI DEV. All rights reserved.</p>
        </div>
      </footer>
    </>
  );
};

export default Home;



