export type Lang = "en" | "it";

export const translations = {
  en: {
    nav: {
      about: "About",
      projects: "Projects",
      experience: "Experience",
      skills: "Skills",
      contact: "Contact",
      hobby: "Hobby",
      certifications: "Certifications",
      cta: "Get in touch",
    },
    hero: {
      badge: "Open to IT and web development opportunities",
      title1: "Antonio",
      title2: "Del Giudice",
      subtitle: "Web Developer & Computer Science Graduate",
      tagline: "I develop web solutions and AI-oriented software with a practical background in IT support, databases, and human-robot interaction.",
      viewProjects: "View Projects",
      downloadCV: "Download CV",
    },
    about: {
      label: "About",
      headline1: "Computer science,",
      headline2: "web and applied AI.",
      p1: "I'm Antonio Del Giudice, a Computer Science graduate from the University of Salerno with a technical background that started with an IT diploma.",
      p2: "My CV combines web development, IT support, database fundamentals, and AI-assisted software development. I have worked on websites, technical maintenance, and a human-robot interaction project integrating LLMs with a Furhat social robot.",
      p3: "I like practical software: clear interfaces, reliable systems, and tools that help people solve real problems.",
      stats: [
        { value: "2026", label: "Computer Science degree" },
        { value: "B2", label: "English level" },
        { value: "35", label: "Verified certifications" },
        { value: "HRI", label: "AI thesis project" },
      ],
    },
    projects: {
      label: "Real Work",
      headline: "Projects and work from my CV.",
      items: [
        {
          title: "ADG Merengue Vault",
          description:
            "Full-stack, multi-page platform for my private Real Madrid trading card collection. It combines a searchable catalogue, sale and archive sections, grails and a Top XI with a separate admin panel, serverless APIs, image uploads, Supabase authentication and cloud saves, plus two browser games with persistent achievements.",
          year: "2025-2026",
          status: "Full-stack app",
        },
        {
          title: "The Postural Interview",
          description:
            "Human-Robot Interaction project integrating Large Language Models into a Furhat social robot. The work includes conversational AI, Kotlin and Java development, sEMG signal analysis, prompt engineering, and experimental data management.",
          year: "2025-2026",
          status: "HRI project",
        },
        {
          title: "Kore Studio",
          description:
            "Design and development of korestudioadv.it, the website of a creative and communication agency based in Torre del Greco and Casoria. A bold, animated interface built with Next.js and React that presents the agency's services, client work, brand story and partner network, with a reduced-motion option and a fully responsive layout.",
          year: "2026",
          status: "Web design & development",
        },
        {
          title: "DimeSport",
          description:
            "Design and development of dimesport.it, a live-first sports magazine covering football, transfer news and other sports. Built on WordPress with a custom editorial theme: an automatically composed front page, a breaking-news ticker, competition-based navigation, standings and dedicated advertising spaces.",
          year: "2026",
          status: "Web design & development",
        },
      ],
    },
    experience: {
      label: "Timeline",
      headline: "Experience and education.",
      items: [
        {
          role: "Full Stack Developer",
          org: "Wonderlab srl - Salerno (SA)",
          period: "Jul 2026 - Present",
          description:
            "Design and development of REST/JSON APIs for iOS/Android mobile apps, development and maintenance of a CMS for content management, integration of external video streaming services, database query optimization, application security and personal data protection (GDPR), definition of API contracts with the mobile developer and the client, and version control with Git/GitLab.",
          tech: ["Ruby on Rails", "MySQL", "REST API", "Git/GitLab"],
        },
        {
          role: "Web Developer",
          org: "Kore Studio, Dime Sport, Il Meridiano Sport - Poggiomarino (NA)",
          period: "Nov 2025 - Jan 2026",
          description:
            "Designed and developed korestudioadv.it, dimesport.it and ilmeridianosport.it: managed structure and content, optimized the user experience and page organization, and provided technical support and maintenance.",
        },
        {
          role: "IT Support / General Operations",
          org: "Pro Loco Poggiomarino - Poggiomarino (NA)",
          period: "Sep 2021 - Jul 2022",
          description:
            "Maintenance and technical support for computers and devices, operational and administrative management of activities, creation and management of the association's website, and organization of the 31st \"Città di Poggiomarino\" National Poetry Award.",
        },
        {
          role: "Gym Coach / Personal Trainer",
          other: true,
          org: "Evolve ASD",
          period: "Sep 2022 - Jul 2024",
          description:
            "Postural exercise instructor. Created personalized training programs, supervised and assisted members on the gym floor, led postural exercise sessions and coordinated staff operations.",
        },
        {
          role: "Computer Science Degree",
          education: true,
          org: "University of Salerno (UNISA) - Fisciano (SA)",
          period: "Sep 2017 - Mar 2026",
          description:
            "Studied software programming, web development, databases and SQL, algorithms and data structures, operating systems and networks, AI, Large Language Models, Human-Robot Interaction, Git, and collaborative software development.",
        },
        {
          role: "IT Diploma",
          education: true,
          org: "I.I.S. Enrico Fermi - Sarno (SA)",
          period: "Sep 2012 - Jul 2017",
          description:
            "Built foundations in software development, computer systems and networks, databases, computer architecture, electronics, problem solving, and teamwork.",
        },
      ],
    },
    skills: {
      label: "Technical Stack",
      headline: "The tools I work with.",
    },
    contact: {
      label: "Contact",
      headline1: "Let's talk about",
      headline2: "web, IT and AI.",
      sub: "From Poggiomarino (NA), I design web interfaces and practical software across IT support and AI-assisted development.",
      links: [
        { label: "LinkedIn", sub: "antonio-del-giudice" },
        { label: "GitHub", sub: "github.com/antoniodg517" },
        { label: "CV", sub: "Download PDF" },
      ],
    },
    hobby: {
      label: "Hobby",
      headline: "Passions beyond code.",
      intro: "The interests that shape how I train, observe, collect and explore.",
      items: [
        {
          title: "Bodybuilding and running",
          kicker: "Training & discipline",
          description:
            "I train with weights and I run, with dedication and consistency. Two passions that have developed my discipline, attention to detail and a mindset focused on continuous improvement.",
        },
        {
          title: "Trading Cards",
          kicker: "Sports memorabilia",
          description:
            "I collect sports trading cards and football memorabilia. A hobby that combines sport, market research and attention to detail, with a focus on modern collecting and limited-run editions.",
        },
        {
          title: "Real Madrid",
          kicker: "Supporter",
          description:
            "Real Madrid Supporter. Fascinated by the culture of excellence, ambition and relentless improvement that distinguishes one of the most iconic clubs in the world.",
        },
        {
          title: "Backpacking",
          kicker: "Travel & cultures",
          description:
            "Backpacking & Travel. Exploring new countries and cultures develops curiosity, adaptability and open-mindedness. I consider these qualities fundamental both in life and at work.",
        },
      ],
    },
    certifications: {
      label: "Certifications",
      headline: "35 verified certifications.",
      provider: "Learnn, 2025",
      verified: "Verified",
      lessons: "lessons",
    },
    footer: "Crafted with precision.",
  },
  it: {
    nav: {
      about: "Chi sono",
      projects: "Progetti",
      experience: "Esperienza",
      skills: "Competenze",
      contact: "Contatti",
      hobby: "Hobby",
      certifications: "Certificazioni",
      cta: "Scrivimi",
    },
    hero: {
      badge: "Disponibile per opportunità IT e web development",
      title1: "Antonio",
      title2: "Del Giudice",
      subtitle: "Web Developer & Laureato in Informatica",
      tagline: "Sviluppo soluzioni web e software orientato all'AI con basi pratiche in supporto IT, database e Human-Robot Interaction.",
      viewProjects: "Vedi Progetti",
      downloadCV: "Scarica CV",
    },
    about: {
      label: "Chi sono",
      headline1: "Informatica, web",
      headline2: "e AI applicata.",
      p1: "Sono Antonio Del Giudice, laureato in Informatica presso l'Università degli Studi di Salerno, con un percorso tecnico iniziato dal diploma di Perito Informatico.",
      p2: "Il mio CV unisce sviluppo web, supporto IT, basi di database e sviluppo software assistito dall'AI. Ho lavorato su siti web, manutenzione tecnica e su un progetto di Human-Robot Interaction con integrazione di LLM in un robot sociale Furhat.",
      p3: "Mi interessa il software pratico: interfacce chiare, sistemi affidabili e strumenti che aiutano le persone a risolvere problemi reali.",
      stats: [
        { value: "2026", label: "Laurea in Informatica" },
        { value: "B2", label: "Livello inglese" },
        { value: "35", label: "Certificazioni verificate" },
        { value: "HRI", label: "Progetto AI di tesi" },
      ],
    },
    projects: {
      label: "Lavori reali",
      headline: "Progetti ed esperienze dal mio CV.",
      items: [
        {
          title: "ADG Merengue Vault",
          description:
            "Piattaforma full-stack multipagina per la mia collezione privata di trading card del Real Madrid. Unisce catalogo con ricerca, sezioni vendita e archivio, grail e Top XI a un pannello admin separato, API serverless, upload delle immagini, autenticazione e cloud save Supabase, oltre a due giochi browser con obiettivi persistenti.",
          year: "2025-2026",
          status: "Full-stack app",
        },
        {
          title: "The Postural Interview",
          description:
            "Progetto di Human-Robot Interaction con integrazione di Large Language Models in un robot sociale Furhat. Include AI conversazionale, sviluppo in Kotlin e Java, analisi di segnali sEMG, prompt engineering e gestione di dati sperimentali.",
          year: "2025-2026",
          status: "Progetto HRI",
        },
        {
          title: "Kore Studio",
          description:
            "Progettazione e sviluppo di korestudioadv.it, il sito di un'agenzia di marketing e comunicazione con sede a Torre del Greco e Casoria. Un'interfaccia d'impatto e animata, realizzata con Next.js e React, che presenta servizi, lavori, brand e network di partner dell'agenzia, con opzione per fermare le animazioni e layout completamente responsive.",
          year: "2026",
          status: "Web design & development",
        },
        {
          title: "DimeSport",
          description:
            "Progettazione e sviluppo di dimesport.it, magazine sportivo live-first dedicato a calcio, calciomercato e altri sport. Realizzato su WordPress con un tema editoriale su misura: prima pagina composta automaticamente dagli articoli, ticker delle ultime notizie, navigazione per competizioni, classifiche e spazi pubblicitari dedicati.",
          year: "2026",
          status: "Web design & development",
        },
      ],
    },
    experience: {
      label: "Timeline",
      headline: "Esperienza e formazione.",
      items: [
        {
          role: "Full Stack Developer",
          org: "Wonderlab srl - Salerno (SA)",
          period: "Lug 2026 - Presente",
          description:
            "Progettazione e sviluppo di API REST/JSON per app mobile iOS/Android, sviluppo e manutenzione di un CMS per la gestione dei contenuti, integrazione di servizi esterni di streaming video, ottimizzazione delle query sul database, sicurezza applicativa e protezione dei dati personali (GDPR), definizione dei contratti delle API con lo sviluppatore mobile e con il cliente, versionamento con Git/GitLab.",
          tech: ["Ruby on Rails", "MySQL", "REST API", "Git/GitLab"],
        },
        {
          role: "Web Developer",
          org: "Kore Studio, Dime Sport, Il Meridiano Sport - Poggiomarino (NA)",
          period: "Nov 2025 - Gen 2026",
          description:
            "Progettazione e sviluppo dei siti korestudioadv.it, dimesport.it e ilmeridianosport.it: gestione della struttura e dei contenuti, ottimizzazione dell'esperienza utente e dell'organizzazione delle pagine, supporto tecnico e manutenzione.",
        },
        {
          role: "Supporto IT / Factotum aziendale",
          org: "Pro Loco Poggiomarino - Poggiomarino (NA)",
          period: "Set 2021 - Lug 2022",
          description:
            "Manutenzione e supporto tecnico di computer e dispositivi, gestione operativa e amministrativa delle attività, creazione e gestione del sito web dell'associazione e organizzazione del 31º Premio Nazionale di Poesia \"Città di Poggiomarino\".",
        },
        {
          role: "Coach di sala / Personal Trainer",
          other: true,
          org: "Evolve ASD",
          period: "Set 2022 - Lug 2024",
          description:
            "Istruttore di ginnastica posturale. Creazione di programmi di allenamento personalizzati, supervisione e assistenza in sala, conduzione di attività di ginnastica posturale e coordinamento operativo del personale.",
        },
        {
          role: "Laurea in Informatica",
          education: true,
          org: "Università degli Studi di Salerno (UNISA) - Fisciano (SA)",
          period: "Set 2017 - Mar 2026",
          description:
            "Percorso su programmazione software e sviluppo web, database e SQL, algoritmi e strutture dati, sistemi operativi e reti, Intelligenza Artificiale, Large Language Models, Human-Robot Interaction, Git e sviluppo collaborativo.",
        },
        {
          role: "Diploma di Perito Informatico",
          education: true,
          org: "I.I.S. Enrico Fermi - Sarno (SA)",
          period: "Set 2012 - Lug 2017",
          description:
            "Formazione su sviluppo software, sistemi informatici e reti, database, architettura dei computer, fondamenti di elettronica e informatica, problem solving e lavoro di gruppo.",
        },
      ],
    },
    skills: {
      label: "Stack Tecnico",
      headline: "Gli strumenti che uso.",
    },
    contact: {
      label: "Contatti",
      headline1: "Parliamo di",
      headline2: "web, IT e AI.",
      sub: "Da Poggiomarino (NA), progetto interfacce web e software concreto tra supporto IT e sviluppo assistito dall'AI.",
      links: [
        { label: "LinkedIn", sub: "antonio-del-giudice" },
        { label: "GitHub", sub: "github.com/antoniodg517" },
        { label: "CV", sub: "Scarica PDF" },
      ],
    },
    hobby: {
      label: "Hobby",
      headline: "Passioni oltre il codice.",
      intro: "Gli interessi che raccontano come mi alleno, osservo, colleziono ed esploro.",
      items: [
        {
          title: "Bodybuilding e corsa",
          kicker: "Allenamento & disciplina",
          description:
            "Mi alleno con i pesi e corro, con dedizione e costanza. Due passioni che hanno sviluppato la mia disciplina, attenzione ai dettagli e una mentalità orientata al miglioramento continuo.",
        },
        {
          title: "Trading Card",
          kicker: "Memorabilia sportiva",
          description:
            "Appassionato di trading card sportive e memorabilia calcistica. Un interesse che unisce sport, ricerca di mercato e attenzione ai dettagli, con focus sul collezionismo moderno e le edizioni limitate.",
        },
        {
          title: "Real Madrid",
          kicker: "Supporter",
          description:
            "Real Madrid Supporter. Affascinato dalla cultura dell’eccellenza, dell’ambizione e del miglioramento continuo che contraddistingue uno dei club più iconici del mondo.",
        },
        {
          title: "Backpacking",
          kicker: "Travel",
          description:
            "Backpacking & Travel. Esplorare nuovi Paesi e culture sviluppa curiosità, adattabilità e apertura mentale. Considero queste qualità fondamentali sia nella vita che nel lavoro.",
        },
      ],
    },
    certifications: {
      label: "Certificazioni",
      headline: "35 certificazioni verificate.",
      provider: "Learnn, 2025",
      verified: "Verificato",
      lessons: "lezioni",
    },
    footer: "Realizzato con precisione.",
  },
} as const;
