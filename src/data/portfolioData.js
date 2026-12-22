export const portfolioData = {
  branding: {
    name: "SUCHIT ORIGINALS",
    leadWord: "SUCHIT",
    accentWord: "ORIGINALS",
    tagline: "EVERY PROJECT HAS A STORY.",
    seriesLabel: "THE SERIES",
    heroTitle: "SUCHIT GOLED",
    heroSubtitle: "FULL-STACK DEVELOPER · ECE ENGINEER · AI & IoT ENTHUSIAST",
    heroDescription:
      "ECE graduate and Web Development Intern at DIGIKIT, Bengaluru, working with Next.js, TypeScript, NestJS, Go and Frappe to build web applications and business workflows."
  },

  personal: {
    name: "Suchit Goled",
    role: "Electronics & Communication Engineer | Full Stack Developer | IoT & AI Innovator",
    location: "Bangalore, India",
    email: "suchitgoled@gmail.com",
    phone: "+91 7676716597",
    github: "https://github.com/suchit-goled",
    linkedin: "https://www.linkedin.com/in/suchit-goled-09a933339",
    resume: "/Suchit_Goled_Resume.pdf",
    avatar: "/Suchit.jpeg",
    bio: "Electronics and Communication Engineering graduate from Acharya Institute of Technology, Bengaluru, and Web Development Intern at DIGIKIT. Building web interfaces, REST APIs, role-based access, database integrations and business workflows, alongside personal AI and IoT projects.",
    availability: "Available for Full-time Roles & Internships",
    stats: [
      { label: "Major Projects", value: "5+", desc: "Full Stack, IoT & AI Systems" },
      { label: "Hackathons", value: "2", desc: "Build for Bengaluru & Promptathon" },
      { label: "Academic CGPA", value: "7.9", desc: "Acharya Institute of Technology" },
      { label: "Certifications", value: "6+", desc: "Infosys, NPTEL, Coursera & Scaler" }
    ]
  },

  profiles: [
    {
      id: "recruiter",
      title: "Recruiter",
      subtitle: "Quick view of my skills, experience & achievements.",
      theme: "red",
      icon: "user",
      jumpTo: "top-moments",
      pill: "Verified Candidate"
    },
    {
      id: "developer",
      title: "Developer",
      subtitle: "Explore my projects, code & tech stack.",
      theme: "cyan",
      icon: "code",
      jumpTo: "projects",
      pill: "Architecture & Code"
    },
    {
      id: "explorer",
      title: "Explorer",
      subtitle: "Discover my experiments, AI & IoT innovations.",
      theme: "teal",
      icon: "flask",
      jumpTo: "journey",
      pill: "Hardware & AI Lab"
    },
    {
      id: "everyone",
      title: "Everyone",
      subtitle: "The complete portfolio experience.",
      theme: "purple",
      icon: "users",
      jumpTo: "home",
      pill: "Full Originals Tour"
    }
  ],

  continueExploring: [
    {
      id: "story",
      episode: "EPISODE 01",
      title: "THE FULL STORY",
      gradient: "linear-gradient(135deg, #4A00E0 0%, #8E2DE2 100%)",
      glowColor: "rgba(142, 45, 226, 0.4)",
      target: "full-story"
    },
    {
      id: "achievements",
      episode: "EPISODE 02",
      title: "MY ACHIEVEMENTS",
      gradient: "linear-gradient(135deg, #B70000 0%, #E50914 100%)",
      glowColor: "rgba(229, 9, 20, 0.45)",
      target: "top-moments"
    },
    {
      id: "skills",
      episode: "EPISODE 03",
      title: "MY SKILLS",
      gradient: "linear-gradient(135deg, #0052D4 0%, #4364F7 50%, #6FB1FC 100%)",
      glowColor: "rgba(67, 100, 247, 0.4)",
      target: "skills"
    },
    {
      id: "projects",
      episode: "EPISODE 04",
      title: "MY PROJECTS",
      gradient: "linear-gradient(135deg, #D31027 0%, #EA384D 50%, #F77737 100%)",
      glowColor: "rgba(234, 56, 77, 0.4)",
      target: "projects"
    },
    {
      id: "experience",
      episode: "EPISODE 05",
      title: "MY EXPERIENCE",
      gradient: "linear-gradient(135deg, #0F2027 0%, #203A43 50%, #2C5364 100%)",
      glowColor: "rgba(44, 83, 100, 0.4)",
      target: "full-story"
    },
    {
      id: "contact",
      episode: "EPISODE 06",
      title: "CONTACT ME",
      gradient: "linear-gradient(135deg, #7F00FF 0%, #E100FF 100%)",
      glowColor: "rgba(225, 0, 255, 0.35)",
      target: "contact"
    }
  ],

  topMoments: [
    {
      id: "moment-paper",
      category: "RESEARCH",
      title: "ICoICET 2026",
      description: "Research paper accepted with minor revisions on AI-Powered Smart Bandage.",
      badge: "RESEARCH",
      icon: "trophy",
      accent: "gold",
      link: "/project/ai-smart-bandage"
    },
    {
      id: "moment-internship",
      category: "INTERNSHIP",
      title: "Web Development at DIGIKIT",
      description: "Oct 2026 – Present · On-site in Bengaluru. Web development, APIs and business workflows.",
      badge: "INTERNSHIP",
      icon: "briefcase",
      accent: "gold",
      link: "#full-story"
    },
    {
      id: "moment-academic",
      category: "ACADEMIC",
      title: "B.Tech – ECE",
      description: "Acharya Institute of Technology, Bangalore CGPA: 7.9",
      badge: "ACADEMIC",
      icon: "star",
      accent: "gold",
      link: "#full-story"
    },
    {
      id: "moment-innovation",
      category: "INNOVATION",
      title: "IoT & AI Projects",
      description: "Smart Inhaler, Smart Bandage and other real-world engineering solutions.",
      badge: "INNOVATION",
      icon: "cpu",
      accent: "gold",
      link: "/project/smart-inhaler"
    }
  ],

  journeyCards: [
    {
      season: "S01",
      title: "THE AI BUILDER",
      subtitle: "Autonomous Agents & Multimodal AI",
      description:
        "Building human-reviewable AI workflows using LangGraph, Groq LLM, Google Gemini, OpenCV/Pillow image processing, and structured prompt pipelines.",
      tags: ["LangGraph", "Gemini", "Groq LLM", "OpenCV"],
      theme: "red",
      visual: "brain",
      projectId: "pharma-crm",
      features: ["Pharmaceutical CRM", "Product Catalog Generator", "LangGraph Pipelines", "Multimodal Vision"]
    },
    {
      season: "S02",
      title: "THE ENGINEER",
      subtitle: "Embedded Electronics & Bio-Telemetry",
      description:
        "Rooted in Electronics and Communication Engineering. Interfacing microcontrollers with electrochemical sensors, Bluetooth Low Energy, and hardware telemetry.",
      tags: ["ECE", "IoT", "Embedded", "Sensors"],
      theme: "blue",
      visual: "chip",
      projectId: "ai-smart-bandage",
      features: ["Smart Bandage Bio-Sensors", "Smart Inhaler AQI", "ESP32 & Arduino", "Proteus & Circuit Simulation"]
    },
    {
      season: "S03",
      title: "THE FULL-STACK DEVELOPER",
      subtitle: "High-Performance Web Platforms",
      description:
        "Architecting production web applications with React, Next.js, TypeScript, Node.js, NestJS, Express, FastAPI, PostgreSQL, and MongoDB.",
      tags: ["Next.js", "TypeScript", "MERN", "FastAPI"],
      theme: "purple",
      visual: "code",
      projectId: "electronova",
      features: ["ElectroNova Platform", "JWT & RBAC Security", "Razorpay Checkout", "Admin Dashboard"]
    },
    {
      season: "S04",
      title: "THE INNOVATOR",
      subtitle: "Peer-Reviewed Research & Rapid Prototypes",
      description:
        "Transforming experimental engineering concepts into tested, demonstrated prototypes. Built solutions at city hackathons and published IEEE ICoICET 2026 research.",
      tags: ["IEEE Research", "Hackathons", "IoT", "Prototypes"],
      theme: "amber",
      visual: "spark",
      projectId: "smart-inhaler",
      features: ["IEEE ICoICET 2026", "Build for Bengaluru", "Promptathon IVIS", "Continuous Exploration"]
    }
  ],

  projects: [
    {
      id: "ai-smart-bandage",
      episode: "S01 E01",
      series: "SUCHIT ORIGINALS",
      title: "AI-POWERED SMART BANDAGE",
      shortTitle: "Smart Bandage",
      subtitle: "Real-Time Wound Monitoring & CNN Classification",
      category: "IoT & Healthcare AI",
      badges: ["AI/ML", "IoT", "CNN", "IEEE ICoICET"],
      tagline:
        "An intelligent wound-care system combining ESP32 biomedical sensors (pH, DS18B20 temperature, ZnO substrate) with a CNN/EfficientNet classification module and wireless cloud monitoring.",
      description:
        "The AI-Powered Smart Bandage is an intelligent bio-sensing wearable engineered to monitor chronic wound environments in real time. Using an ESP32 microcontroller and biomedical sensors to continuously track pH, temperature, and moisture alongside a CNN-based wound classification module and wireless cloud telemetry, it supports early infection detection without disturbing sterile dressings. Research paper published through IEEE ICoICET 2026.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: false,
      github: "https://github.com/suchit-goled",
      demoUrl: null,
      liveUrl: null,
      videoUrl: "#",
      hudData: {
        label: "Telemetry Status",
        tag: "LIVE FEED",
        percentage: 78,
        title: "Healing (78%)",
        trend: "Positive Recovery",
        woundStatus: "Healing (78%)",
        healingPercentage: 78,
        temperature: "36.5 °C",
        phLevel: "7.1",
        status: "Stable",
        metrics: [
          { key: "Temperature", val: "36.5 °C", icon: "temp" },
          { key: "pH Level", val: "7.1", icon: "ph" },
          { key: "Biomarker Status", val: "Stable", icon: "status", ok: true }
        ]
      },
      tabs: {
        overview:
          "An AI-powered smart bandage combining biomedical sensors and CNN-based wound classification with wireless cloud monitoring for real-time infection detection and healing assessment.",
        problem:
          "Traditional wound care requires frequent bandage removals for visual inspection, causing patient discomfort, disruption of healing tissue, and heightened risk of secondary bacterial infection before clinical symptoms appear.",
        solution:
          "Engineered a multi-layer smart dressing integrating electrochemical pH sensors and precision DS18B20 temperature probes with an ultra-low-power ESP32 microcontroller. Real-time readings stream wirelessly to a cloud dashboard alongside a CNN (EfficientNet) wound classification model.",
        architecture:
          "Layer 1: Biocompatible ZnO nanoparticle sensing substrate. Layer 2: Signal conditioning circuit. Layer 3: ESP32 BLE/Wi-Fi telemetry controller. Layer 4: Cloud ingestion & CNN/EfficientNet wound classification module.",
        myRole:
          "Led system architecture, embedded hardware prototyping, sensor circuit calibration, C++ ESP32 firmware programming, cloud telemetry integration, and research documentation for IEEE ICoICET 2026.",
        results:
          "Demonstrated continuous non-invasive wound biomarker telemetry and wireless cloud logging; research paper accepted and published through IEEE ICoICET 2026."
      },
      techStackChips: [
        { name: "Python", icon: "FaPython", role: "CNN & Data Pipeline" },
        { name: "TensorFlow", icon: "SiTensorflow", role: "EfficientNet / CNN" },
        { name: "Arduino", icon: "SiArduino", role: "Sensor Firmware" },
        { name: "NanoEdge AI", icon: "FaBrain", role: "Edge Inference" },
        { name: "ESP32", icon: "FaMicrochip", role: "BLE/Wi-Fi MCU" }
      ],
      technologies: ["ESP32", "CNN / EfficientNet", "BLE & Cloud", "Arduino", "ThingSpeak", "Electrochemical Sensors", "TensorFlow"],
      images: [
        { src: "/Bandage_Layers.png", title: "Smart Bandage Layer Architecture" },
        { src: "/Testing_Sensors.png", title: "Electrochemical Sensor Testing Bench" },
        { src: "/Prototype.jpg", title: "Hardware Prototype Assembly" },
        { src: "/Presentation.jpg", title: "Technical Project Presentation" }
      ],
      hardware: [
        "ESP32 Dev Module",
        "Electrochemical pH Sensor",
        "Precision DS18B20 Temperature Probe",
        "ZnO Nanoparticle Substrate",
        "LiPo Battery Management Circuit"
      ]
    },
    {
      id: "smart-inhaler",
      episode: "S01 E02",
      series: "SUCHIT ORIGINALS",
      title: "SMART INHALER SYSTEM",
      shortTitle: "Smart Inhaler",
      subtitle: "Urban Air Quality Detection & Emergency Geolocation",
      category: "IoT & Hardware",
      badges: ["IoT", "Hardware", "Healthcare", "Emergency"],
      tagline:
        "IoT-enabled respiratory assistant combining MQ135 air quality detection, GPS geotagging, Bluetooth telemetry, and automated threshold alerts for asthma patients.",
      description:
        "Conceived and prototyped during the Build for Bengaluru Hackathon 2025, the Smart Inhaler System addresses urban air pollution and respiratory vulnerabilities. By integrating an Arduino Uno with an MQ135 air quality sensor, Bluetooth, and GPS module, the device correlates inhaler actuation timestamps with localized gas/particulate data and triggers alerts when thresholds are exceeded.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: false,
      github: "https://github.com/suchit-goled",
      demoUrl: null,
      liveUrl: null,
      hudData: {
        label: "Environmental Telemetry",
        tag: "IOT NODE",
        percentage: 64,
        title: "Air Quality Index: 64",
        trend: "GPS Geofenced",
        woundStatus: "Air Quality Index: 64",
        healingPercentage: 64,
        temperature: "28.2 °C",
        phLevel: "AQI: Moderate",
        status: "Normal",
        metrics: [
          { key: "Ambient Temp", val: "28.2 °C", icon: "temp" },
          { key: "Air Quality", val: "AQI Moderate", icon: "air" },
          { key: "Sensor Status", val: "Normal", icon: "status", ok: true }
        ]
      },
      tabs: {
        overview:
          "A connected respiratory inhaler add-on that continuously monitors surrounding air quality (CO, smoke, NOx) during patient medication dosage and logs geographic coordinates of respiratory triggers.",
        problem:
          "Asthma and COPD patients often suffer acute respiratory attacks without knowing the environmental atmospheric trigger, while clinicians lack contextual exposure history during emergency events.",
        solution:
          "Equipped the inhaler collar with a micro-switch trigger, an MQ135 gas sensor, Bluetooth connectivity, and a GPS module. Upon actuation, the unit captures air quality readings and coordinates, sounding local alerts and sending emergency notifications when thresholds are exceeded.",
        architecture:
          "Arduino microcontroller unit coupled to analog MQ135 sensor array, NMEA GPS receiver, Bluetooth/GSM telemetry interface, and on-device piezo buzzer for immediate hazard alerts.",
        myRole:
          "Hardware Lead: Designed circuit schematic, breadboard prototype, sensor threshold calibration, and rapid 12-hour hackathon firmware implementation.",
        results:
          "Demonstrated working live prototype at Build for Bengaluru Hackathon 2025; transmitted simulated emergency telemetry and geotagged asthma triggers."
      },
      techStackChips: [
        { name: "Arduino Uno", icon: "SiArduino", role: "Microcontroller" },
        { name: "MQ135 Gas Sensor", icon: "FaSmog", role: "Air Quality Telemetry" },
        { name: "GPS Module", icon: "FaMapMarkerAlt", role: "Geotagging" },
        { name: "Embedded C++", icon: "SiCplusplus", role: "Firmware Logic" }
      ],
      technologies: ["Arduino Uno", "MQ135 Sensor", "GPS Module", "Bluetooth", "Embedded C++", "IoT Telemetry"],
      images: [
        { src: "/BuildForBangalore.png", title: "Build for Bengaluru Hackathon Certificate" }
      ],
      hardware: ["Arduino Uno R3", "MQ135 Gas Sensor", "NEO-6M GPS Module", "Bluetooth Module", "Piezo Buzzer"]
    },
    {
      id: "pharma-crm",
      episode: "S01 E03",
      series: "SUCHIT ORIGINALS",
      title: "PHARMACEUTICAL CRM",
      shortTitle: "Pharma CRM",
      subtitle: "AI-Assisted Clinical Detailing & Role-Based Workflows",
      category: "AI & Full Stack",
      badges: ["AI/ML", "LangGraph", "TypeScript", "FastAPI"],
      tagline:
        "AI-powered Pharmaceutical CRM built with React, TypeScript, Redux Toolkit, FastAPI, LangGraph, and Groq LLMs to convert natural-language representative visits into structured CRM records.",
      description:
        "MedIntel Pharma CRM is a full-stack React, TypeScript, and Redux Toolkit application powered by a FastAPI backend, SQLAlchemy persistence, and a sequential LangGraph + Groq LLM pipeline. It automates interaction extraction, sentiment analysis, visit intelligence, compliance validation, and conversational follow-ups with mandatory human review.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: true,
      vercelLabel: "Published on Vercel",
      github: "https://github.com/suchit-goled/Pharmaceutical-CRM",
      demoUrl: "https://pharmaceutical-crm-omega.vercel.app",
      liveUrl: "https://pharmaceutical-crm-omega.vercel.app",
      vercelHighlights: [
        "AI Interaction Extraction & Visit Intelligence (LangGraph + Groq)",
        "Role-Based Access Control (Admin, Medical Director, Sales Rep)",
        "Compliance Validation, Sentiment Analysis & AI Assistant"
      ],
      hudData: {
        label: "Agentic Workflow",
        tag: "LANGGRAPH",
        percentage: 100,
        title: "Workflow: Sequential",
        trend: "Human-in-Loop",
        woundStatus: "Workflow: Sequential",
        healingPercentage: 100,
        temperature: "LangGraph + Groq",
        phLevel: "Review: Required",
        status: "Online",
        metrics: [
          { key: "AI Engine", val: "LangGraph + Groq", icon: "ai" },
          { key: "Backend API", val: "FastAPI + SQLAlchemy", icon: "server" },
          { key: "Access Control", val: "Role-Based RBAC", icon: "shield", ok: true }
        ]
      },
      tabs: {
        overview:
          "An AI-powered Pharmaceutical CRM supporting medical representatives, medical directors, and administrators. Converts natural-language doctor visit notes into structured records, summarizes interactions, scores sentiment and visit intelligence, validates compliance, and includes a conversational Pharma AI Assistant.",
        problem:
          "Pharmaceutical field representatives spend significant time manually logging doctor interactions, samples, follow-ups, and compliance checks across strict regulatory workflows.",
        solution:
          "Built a React + TypeScript + Redux Toolkit frontend integrated with FastAPI and a sequential LangGraph + Groq LLM pipeline for structured extraction, next-action recommendations, and conversational editing—falling back to deterministic rule-based drafts when no LLM provider is available, with human review required before saving.",
        architecture:
          "React + TypeScript + Redux Toolkit + Tailwind CSS frontend · FastAPI REST backend · SQLAlchemy (PostgreSQL / SQLite) · Sequential LangGraph & Groq LLM workflow · Role-based RBAC & immutable audit trail.",
        myRole:
          "Designed and implemented the React/TypeScript UI, Redux Toolkit state, FastAPI endpoints, SQLAlchemy data models, role-based access workflows, and LangGraph + Groq node pipeline.",
        results:
          "Delivered end-to-end interaction extraction, sentiment and visit intelligence workflows, compliance checks, and conversational email/follow-up drafting with synthetic regression test cases."
      },
      techStackChips: [
        { name: "React.js", icon: "FaReact", role: "Frontend UI" },
        { name: "TypeScript", icon: "SiTypescript", role: "Typed Client" },
        { name: "Redux Toolkit", icon: "SiRedux", role: "State Management" },
        { name: "LangGraph", icon: "FaBrain", role: "Agentic Pipeline" },
        { name: "FastAPI", icon: "SiFastapi", role: "REST Backend" }
      ],
      technologies: ["React", "TypeScript", "Redux Toolkit", "FastAPI", "LangGraph", "Groq LLM", "SQLAlchemy", "Tailwind CSS"],
      images: [
        {
          src: "/previews/pharma-crm-home.png",
          title: "MedIntel Pharma CRM — Clinical Enterprise Workspace",
          caption: "Role-based clinical operations login & compliance workspace"
        }
      ]
    },
    {
      id: "product-catalog",
      episode: "S01 E04",
      series: "SUCHIT ORIGINALS",
      title: "PRODUCT CATALOG GENERATOR",
      shortTitle: "Catalog Generator",
      subtitle: "Multimodal AI Cataloging, OCR & Multi-Format Publishing",
      category: "AI & Computer Vision",
      badges: ["AI/ML", "Google Gemini", "OpenCV", "Flask"],
      tagline:
        "Multimodal AI catalog studio using Flask, OpenCV/Pillow, OCR, Google Gemini, and Groq Vision to extract product specs from images or briefs and export PDF, Excel, CSV, and JSON.",
      description:
        "An enterprise-ready Flask product cataloging platform combining OpenCV/Pillow image validation, OCR + regex signal extraction, and structured Google Gemini / Groq LLM synthesis. Features catalog governance with human verification, audit trails, RBAC, and branded ReportLab PDF, OpenPyXL Excel (.xlsx), CSV, and JSON exports.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: true,
      vercelLabel: "Live on Vercel",
      github: "https://github.com/suchit-goled/Product-Management",
      demoUrl: "https://product-management-ochre-eight.vercel.app",
      liveUrl: "https://product-management-ochre-eight.vercel.app",
      vercelHighlights: [
        "Multimodal Vision & OCR Extraction (Gemini + Groq + OpenCV)",
        "Catalog Governance, Audit Trail & Role-Based Studio Access",
        "Export Center: Branded PDF (ReportLab), Excel, CSV & JSON"
      ],
      hudData: {
        label: "Catalog Studio",
        tag: "MULTIMODAL AI",
        percentage: 100,
        title: "AI Studio Ready",
        trend: "Verified Drafts",
        woundStatus: "Extraction: Complete",
        healingPercentage: 100,
        temperature: "OpenCV + Pillow",
        phLevel: "Gemini / Groq",
        status: "Ready",
        metrics: [
          { key: "Vision Engine", val: "OpenCV + Pillow", icon: "ai" },
          { key: "AI Synthesis", val: "Gemini / Groq", icon: "server" },
          { key: "Exports", val: "PDF · XLSX · CSV", icon: "export", ok: true }
        ]
      },
      tabs: {
        overview:
          "Upload product photographs, packaging labels, or technical briefs to generate editable catalog entries with OCR and multimodal AI, verify fields in the directory, and publish multi-format exports (PDF, Excel, CSV, JSON).",
        problem:
          "Manual product cataloging across high-volume retail inventories requires repetitive image inspection, specification formatting, and multi-channel export preparation.",
        solution:
          "Combines OpenCV image preprocessing, Pillow metadata scrubbing, OCR + regex signal extraction, and structured Google Gemini / Groq synthesis with anti-hallucination guardrails and a deterministic fallback when no AI key is configured.",
        architecture:
          "Flask 3.1 + SQLite / MongoDB + OpenCV & Pillow + Google Gemini / Groq Vision APIs + ReportLab PDF & OpenPyXL XLSX exporters + HMAC sessions, CSRF/Origin checks, and RBAC.",
        myRole:
          "Built the Flask backend, multimodal OCR/AI ingestion pipeline, editable catalog governance workflow, branded PDF/Excel/CSV/JSON export center, and frontend studio UI.",
        results:
          "Deployed live catalog directory, protected AI Studio, and Export Center supporting multi-template ReportLab PDFs, formula-safe CSVs, styled Excel workbooks, and JSON feeds."
      },
      techStackChips: [
        { name: "Python", icon: "FaPython", role: "Core Language" },
        { name: "Flask", icon: "SiFlask", role: "Web & REST API" },
        { name: "Google Gemini", icon: "SiGooglegemini", role: "Multimodal AI" },
        { name: "OpenCV", icon: "SiOpencv", role: "Image Processing" },
        { name: "Pillow", icon: "FaFilePdf", role: "OCR & PDF Export" }
      ],
      technologies: ["Python", "Flask", "Google Gemini", "Groq Vision", "OpenCV", "Pillow", "SQLite", "ReportLab PDF"],
      images: [
        {
          src: "/previews/product-catalog-home.png",
          title: "Live Website — Product Catalog Directory",
          caption: "Searchable directory with verified product entries, categories & pricing"
        },
        {
          src: "/previews/product-catalog-ai.png",
          title: "Product Catalog AI Studio",
          caption: "Server-side Groq Vision & LLM workflow for visual attribute extraction"
        },
        {
          src: "/previews/product-catalog-export.png",
          title: "Catalog Export Center (PDF, CSV & JSON)",
          caption: "Generate typeset multi-page PDF catalogs and structured JSON/CSV feeds"
        },
        {
          src: "/Hackathon_Certificate.jpeg",
          title: "Promptathon IVIS Labs Certificate",
          caption: "Promptathon IVIS Labs hackathon credential"
        }
      ]
    },
    {
      id: "electronova",
      episode: "S01 E05",
      series: "SUCHIT ORIGINALS",
      title: "ELECTRONOVA",
      shortTitle: "ElectroNova",
      subtitle: "Full-Stack Electronics E-Commerce (ElectroMart / ElectroNova)",
      category: "Full Stack MERN",
      badges: ["Full Stack", "MERN", "Razorpay", "JWT Auth"],
      tagline:
        "Full-stack MERN electronics e-commerce platform with category discovery, wishlist, cart synchronization, Razorpay checkout, order tracking, and an admin control dashboard.",
      description:
        "ElectroNova (developed as ElectroMart during the Prinston Smart Engineers internship) is an end-to-end full-stack MERN e-commerce platform for consumer electronics. Built with React 19, Express.js, Node.js, and MongoDB Atlas, featuring Razorpay & Cash on Delivery checkout, JWT authentication, verified customer reviews, and an administrative control panel.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: true,
      vercelLabel: "Published on Vercel",
      github: "https://github.com/suchit-goled/Project",
      demoUrl: "https://project-suchitgoled-6118s-projects.vercel.app",
      liveUrl: "https://project-suchitgoled-6118s-projects.vercel.app",
      vercelHighlights: [
        "Editorial Electronics Storefront, Search & Department Filters",
        "Cart, Wishlist, Order Tracking & Razorpay / COD Checkout",
        "JWT Auth, Helmet Security, Rate Limiting & Admin Dashboard"
      ],
      hudData: {
        label: "Platform Architecture",
        tag: "MERN STACK",
        percentage: 100,
        title: "Storefront + Admin",
        trend: "Full CRUD",
        woundStatus: "Database: Connected",
        healingPercentage: 100,
        temperature: "Razorpay + COD",
        phLevel: "JWT + Helmet",
        status: "Demo",
        metrics: [
          { key: "Payments", val: "Razorpay + COD", icon: "payment" },
          { key: "Security", val: "JWT + Helmet", icon: "shield" },
          { key: "Database", val: "MongoDB Atlas", icon: "db", ok: true }
        ]
      },
      tabs: {
        overview:
          "A full-stack electronics e-commerce ecosystem built with the MERN stack during the 4-month Prinston Smart Engineers internship and subsequently hardened with editorial collection UI, Razorpay checkout verification, order tracking, and admin analytics.",
        problem:
          "Electronics retail platforms require fast multi-spec product discovery, reliable cart/wishlist synchronization, secure payment signature verification, and strict authorization across customer and admin routes.",
        solution:
          "Constructed a layered Express.js MVC/repository architecture with MongoDB Atlas & Mongoose, JWT authentication with bcrypt password hashing, timing-safe Razorpay HMAC verification (with COD fallback), Helmet security headers, and rate limiting.",
        architecture:
          "React 19 SPA (React Router 7 + Axios interceptors) · Node.js + Express.js REST API · MongoDB Atlas & Mongoose · Razorpay, Cloudinary & Nodemailer · Helmet, BOLA/IDOR guards & automated security tests.",
        myRole:
          "Built the full-stack application: storefront UI, shopping cart and wishlist contexts, REST CRUD routes, Razorpay payment verification flow, email notifications, and admin management dashboard.",
        results:
          "Implemented end-to-end checkout, real-time order tracking, verified customer reviews, and automated backend security/integration tests covering auth, BOLA protection, and HMAC verification."
      },
      techStackChips: [
        { name: "React.js", icon: "FaReact", role: "Frontend UI" },
        { name: "Node.js", icon: "FaNodeJs", role: "Backend Runtime" },
        { name: "Express.js", icon: "SiExpress", role: "REST API & Helmet" },
        { name: "MongoDB", icon: "SiMongodb", role: "MongoDB Atlas" },
        { name: "Razorpay", icon: "SiRazorpay", role: "Checkout Gateway" }
      ],
      technologies: ["React 19", "Node.js", "Express.js", "MongoDB Atlas", "Razorpay", "JWT Auth", "Helmet", "Cloudinary"],
      images: [
        {
          src: "/previews/electronova-home.png",
          title: "ElectroNova Storefront — Collections & Departments",
          caption: "Editorial electronics storefront with department browsing & search"
        },
        {
          src: "/previews/electronova-contact.png",
          title: "ElectroNova Customer Support Portal",
          caption: "Integrated customer care & message submission interface"
        },
        {
          src: "/Internship%20Certificate.png",
          title: "Full Stack Internship Certificate",
          caption: "Prinston Smart Engineers full-stack internship completion"
        }
      ]
    }
  ],

  skills: {
    categories: [
      {
        id: "frontend",
        title: "Frontend Development",
        description: "Responsive, high-performance, and accessible web interfaces",
        items: [
          { name: "Next.js", level: "Hands-on", icon: "FaReact", desc: "Web application development" },
          { name: "TypeScript", level: "Hands-on", icon: "SiJavascript", desc: "Typed frontend and backend development" },
          { name: "React.js", level: "Advanced", icon: "FaReact", desc: "Hooks, SPA routing & component architecture" },
          { name: "JavaScript (ES6+)", level: "Advanced", icon: "SiJavascript", desc: "Async/await, closures, modern syntax" },
          { name: "HTML5 & CSS3", level: "Expert", icon: "SiHtml5", desc: "Semantic markup, modern grid & flexbox" },
          { name: "Tailwind CSS", level: "Advanced", icon: "SiTailwindcss", desc: "Utility-first design systems" },
          { name: "Framer Motion", level: "Intermediate", icon: "SiFramer", desc: "Cinematic fluid transitions" }
        ]
      },
      {
        id: "backend",
        title: "Backend Development & APIs",
        description: "Scalable server architectures and microservices",
        items: [
          { name: "NestJS", level: "Hands-on", icon: "FaNodeJs", desc: "Modular backend APIs" },
          { name: "Go", level: "Hands-on", icon: "FaNodeJs", desc: "Backend services" },
          { name: "Python", level: "Hands-on", icon: "FaPython", desc: "Business logic and workflow customization" },
          { name: "Frappe & ERPNext", level: "Hands-on", icon: "FaNodeJs", desc: "Business applications and workflow automation" },
          { name: "Node.js", level: "Advanced", icon: "FaNodeJs", desc: "Event-driven runtime & asynchronous pipelines" },
          { name: "Express.js", level: "Advanced", icon: "SiExpress", desc: "RESTful API routes, middleware & auth" },
          { name: "Flask", level: "Intermediate", icon: "SiFlask", desc: "Python lightweight web microservices" },
          { name: "FastAPI", level: "Intermediate", icon: "SiFastapi", desc: "High-performance Python asynchronous APIs" }
        ]
      },
      {
        id: "database",
        title: "Databases & Storage",
        description: "Data modeling, schema design, and query optimization",
        items: [
          { name: "PostgreSQL", level: "Hands-on", icon: "FaDatabase", desc: "Relational database integration" },
          { name: "Redis", level: "Hands-on", icon: "FaDatabase", desc: "In-memory data storage" },
          { name: "MongoDB", level: "Advanced", icon: "SiMongodb", desc: "Document schemas, aggregations & indexing" },
          { name: "SQLite & SQL", level: "Intermediate", icon: "SiMysql", desc: "Relational queries, JOINs & normalization" }
        ]
      },
      {
        id: "ai",
        title: "AI & Machine Learning",
        description: "Intelligent workflows, computer vision, and agent frameworks",
        items: [
          { name: "TensorFlow", level: "Intermediate", icon: "SiTensorflow", desc: "Model architecture & edge inference" },
          { name: "TensorFlow Lite", level: "Intermediate", icon: "FaBrain", desc: "Embedded on-device AI models" },
          { name: "LangGraph", level: "Intermediate", icon: "FaBrain", desc: "Stateful agentic graph workflows" },
          { name: "OpenCV", level: "Intermediate", icon: "SiOpencv", desc: "Computer vision & image preprocessing" },
          { name: "Prompt Engineering", level: "Advanced", icon: "FaLightbulb", desc: "Deterministic multi-modal prompting" }
        ]
      },
      {
        id: "embedded",
        title: "Embedded Systems & IoT",
        description: "Microcontroller architecture, telemetry, and hardware integration",
        items: [
          { name: "ESP32", level: "Advanced", icon: "FaMicrochip", desc: "Dual-core WiFi/BLE IoT telemetry" },
          { name: "Arduino Uno", level: "Advanced", icon: "SiArduino", desc: "Hardware timers & analog/digital sensors" },
          { name: "Proteus Simulation", level: "Intermediate", icon: "FaMicrochip", desc: "Circuit schematic & simulation" },
          { name: "Bio & Gas Sensors", level: "Advanced", icon: "FaVial", desc: "MQ135, DS18B20 & pH probe telemetry" }
        ]
      },
      {
        id: "tools",
        title: "Development Tools & Workflow",
        description: "Version control, build tools, and hardware IDEs",
        items: [
          { name: "Git", level: "Advanced", icon: "FaGitAlt", desc: "Distributed version control & branches" },
          { name: "GitHub", level: "Advanced", icon: "FaGithub", desc: "Repositories, collaboration & releases" },
          { name: "Arduino IDE", level: "Advanced", icon: "SiArduino", desc: "Firmware flashing & serial monitor" },
          { name: "VS Code", level: "Expert", icon: "VscVscode", desc: "Development workflow & debugging" }
        ]
      }
    ]
  },

  experience: [
    {
      role: "Web Development Intern",
      organization: "DIGIKIT",
      period: "Oct 2026 – Present",
      location: "Bengaluru, India · On-site",
      type: "Internship",
      highlights: [
        "Develop web interfaces and dashboards using Next.js, React, TypeScript and Tailwind CSS.",
        "Work on backend APIs and database integrations using NestJS, Go, PostgreSQL and Redis.",
        "Implement authentication, role-based access and frontend-to-backend integration.",
        "Customize business workflows using Python, Frappe and ERPNext."
      ],
      technologies: ["Next.js", "React", "TypeScript", "Tailwind CSS", "NestJS", "Go", "PostgreSQL", "Redis", "Python", "Frappe", "ERPNext"]
    },
    {
      role: "Full Stack Web Development Intern",
      organization: "Prinston Smart Engineers",
      period: "Jan 2026 – May 2026",
      location: "Bangalore, India",
      type: "Internship",
      highlights: [
        "Architected and deployed responsive frontend user interfaces and scalable backend services using React.js, Node.js, and Express.",
        "Integrated secure REST APIs and handled client-server state synchronization with optimized rendering cycles.",
        "Gained hands-on practical exposure to MongoDB database schema design, document indexing, and CRUD pipelines.",
        "Collaborated on modern web application architecture, cross-browser compatibility, and modular component reusability."
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "Git"]
    }
  ],

  education: [
    {
      institution: "Acharya Institute of Technology",
      location: "Bangalore, Karnataka",
      degree: "Bachelor of Technology / Engineering in Electronics and Communication Engineering",
      period: "2022 – 2026",
      score: "CGPA: 7.9 / 10",
      description:
        "Comprehensive curriculum covering Embedded Systems, Microcontroller Architecture, Digital Signal Processing, Communication Networks, Object-Oriented Programming, and Data Structures.",
      badge: "Degree Program"
    },
    {
      institution: "Konnur Science PU College",
      location: "Bagalkote, Karnataka",
      degree: "Pre-University Course (PCMB - Physics, Chemistry, Mathematics, Biology)",
      period: "2020 – 2022",
      score: "Percentage: 88.6%",
      description:
        "Rigorous scientific foundation with strong analytical, mathematical, and logical problem-solving coursework.",
      badge: "Pre-University"
    }
  ],

  hackathons: [
    {
      title: "Build for Bengaluru Hackathon 2025",
      organizer: "City Innovation Council",
      role: "IoT & Hardware Lead",
      period: "2025",
      description:
        "Conceived, prototyped, and demonstrated the Smart Inhaler healthcare solution during an intense 12-hour rapid innovation hackathon, integrating MQ135 sensor telemetry and GPS tracking.",
      certificate: "/BuildForBangalore.png"
    },
    {
      title: "Promptathon by IVIS Labs 2025",
      organizer: "IVIS Labs",
      role: "AI Developer",
      period: "2025",
      description:
        "Engineered an AI-powered Product Catalog Generator utilizing prompt engineering workflows and computer vision image processing to automate structured metadata extraction.",
      certificate: "/Hackathon_Certificate.jpeg"
    }
  ],

  certificates: [
    {
      id: "cert-python-springboard",
      title: "Python Fundamentals",
      issuer: "Infosys Springboard",
      category: "Programming",
      image: "/Screenshot%202026-06-15%20165423.png",
      skills: ["Python", "Object-Oriented Programming", "Data Structures"],
      description: "Comprehensive verification of core Python syntax, algorithms, control flow, and data manipulation."
    },
    {
      id: "cert-sql-scaler",
      title: "Python and SQL for Data Science",
      issuer: "Scaler Topics",
      category: "Data & Databases",
      image: "/SQL.png",
      skills: ["SQL", "Relational Databases", "Data Querying", "Python Integration"],
      description: "Relational database modeling, complex JOIN queries, schema normalization, and programmatic SQL integration."
    },
    {
      id: "cert-data-coursera",
      title: "Data Analysis with Python",
      issuer: "Coursera",
      category: "Data & Databases",
      image: "/Data%20Analysis%20with%20python.png",
      skills: ["Python", "Data Analysis", "Pandas", "Statistical Modeling"],
      description: "Exploratory data analysis, statistical evaluation, data cleansing, and structured dataset transformations."
    },
    {
      id: "cert-arduino-coursera",
      title: "The Arduino Platform and C Programming",
      issuer: "Coursera",
      category: "Embedded & IoT",
      image: "/Arduino%20and%20C%20programming.png",
      skills: ["Arduino", "Embedded C", "Microcontrollers", "Hardware Interfacing"],
      description: "Hardware timers, analog/digital I/O, serial communications, and embedded microcontrollers."
    },
    {
      id: "cert-arm-nptel",
      title: "Embedded System Design with ARM",
      issuer: "NPTEL",
      category: "Embedded & IoT",
      image: "/Embedded%20System%20Design.png",
      skills: ["ARM Architecture", "Embedded Systems", "Low-level Firmware", "RTOS Concepts"],
      description: "Rigorous academic certification on ARM processor architectures, memory registers, interrupts, and peripherals."
    },
    {
      id: "cert-bangalore-hackathon",
      title: "Build for Bengaluru Hackathon 2025",
      issuer: "City Innovation Council",
      category: "Hackathons",
      image: "/BuildForBangalore.png",
      skills: ["Rapid Prototyping", "IoT Hardware", "Healthcare Tech", "Smart Inhaler"],
      description: "Awarded for conceiving and executing the Smart Inhaler prototype during an intensive 12-hour city innovation hackathon."
    },
    {
      id: "cert-promptathon",
      title: "Promptathon — IVIS Labs 2025",
      issuer: "IVIS Labs",
      category: "Hackathons",
      image: "/Hackathon_Certificate.jpeg",
      skills: ["Prompt Engineering", "OpenCV", "AI Vision", "Product Catalog AI"],
      description: "Recognition for engineering the AI-driven automated Product Catalog generation pipeline."
    },
    {
      id: "cert-fullstack-internship",
      title: "Full Stack Web Development Internship",
      issuer: "Prinston Smart Engineers",
      category: "Internships",
      image: "/Internship%20Certifiacte.png",
      skills: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs"],
      description: "Certificate of completion for 4-month full-stack engineering internship covering scalable web applications and REST APIs."
    }
  ]
};
