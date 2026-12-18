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
      subtitle: "Autonomous Agents & Machine Intelligence",
      description:
        "Building reviewable AI workflows using LangGraph, Python image processing and structured LLM prompts.",
      tags: ["AI", "ML", "Python", "Flask"],
      theme: "red",
      visual: "brain",
      projectId: "pharma-crm",
      features: ["Pharmaceutical CRM", "Product Catalog Generator", "LangGraph Statecharts", "Computer Vision"]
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
        "Architecting production-ready web applications with React, Node.js, Express, and MongoDB. Scalable REST APIs, responsive UIs, and real-time state management.",
      tags: ["MERN", "React", "Node.js", "MongoDB"],
      theme: "purple",
      visual: "code",
      projectId: "electronova",
      features: ["ElectroNova Platform", "JWT Secure Auth", "Admin Dashboard", "Responsive Layouts"]
    },
    {
      season: "S04",
      title: "THE INNOVATOR",
      subtitle: "Peer-Reviewed Research & Rapid Prototypes",
      description:
        "Transforming experimental engineering concepts into tested, demonstrated prototypes. Winner at city hackathons and author of international conference research.",
      tags: ["Research", "Experiments", "Concepts", "Personal innovations"],
      theme: "amber",
      visual: "spark",
      projectId: "smart-inhaler",
      features: ["ICoICET 2026 Paper", "Build for Bengaluru", "Promptathon IVIS", "Continuous Exploration"]
    }
  ],

  projects: [
    {
      id: "ai-smart-bandage",
      episode: "S01 E01",
      series: "SUCHIT ORIGINALS",
      title: "AI-POWERED SMART BANDAGE",
      shortTitle: "Smart Bandage",
      subtitle: "Real-Time Wound Monitoring & Automated Healing",
      category: "IoT & Healthcare AI",
      badges: ["AI/ML", "IoT", "Healthcare", "Research"],
      tagline:
        "An intelligent wound-care solution using ZnO nanoparticles, DS18B20, pH sensors and AI (EfficientNet) for real-time wound monitoring and automated healing insights.",
      description:
        "The AI-Powered Smart Bandage is an intelligent bio-sensing wearable engineered to monitor chronic wound environments in real time. By continuously tracking physiological biomarkers including pH level, temperature, and moisture dynamics without removing the sterile dressing, the system predicts infection onsets and accelerates clinical decision-making.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: false,
      github: "https://github.com/suchit-goled",
      demoUrl: null,
      liveUrl: null,
      videoUrl: "#",
      hudData: {
        woundStatus: "Healing (78%)",
        healingPercentage: 78,
        temperature: "36.5 °C",
        phLevel: "7.1",
        status: "Stable",
        trend: "Positive Recovery"
      },
      tabs: {
        overview:
          "An AI-powered smart bandage that monitors wound conditions in real time using biosensors and computer vision, enabling early detection of infection and personalized healing support. Incorporates embedded micro-circuitry on a flexible substrate for non-invasive patient care.",
        problem:
          "Traditional wound care requires frequent bandage removals for visual inspection, causing acute patient discomfort, disruption of epithelial tissue, and heightened risk of secondary bacterial infection. Healthcare providers currently lack non-invasive telemetry to detect early sepsis prior to visible symptoms.",
        solution:
          "We engineered a multi-layer smart dressing integrating electrochemical pH sensors and precision DS18B20 temperature probes connected to an ultra-low-power ESP32 microcontroller. Real-time telemetry streams over Bluetooth Low Energy (BLE) to a predictive AI model that computes infection indices and automated healing analytics.",
        architecture:
          "Layer 1: Biocompatible ZnO nanoparticle sensing substrate in direct contact with wound exudate. Layer 2: Signal conditioning amplifier circuit. Layer 3: ESP32 telemetry controller with sleep-wake power gating. Layer 4: Mobile/Cloud ingestion dashboard running EfficientNet inference.",
        myRole:
          "Led system design, embedded hardware prototyping, sensor circuit calibration, C++ firmware programming, BLE GATT profile configuration, and empirical validation for the ICoICET 2026 research submission.",
        results:
          "Successfully maintained continuous 24-hour non-invasive telemetry logging in laboratory testing. Detects pH alkalinity shifts (>7.4) associated with bacterial colonisation hours before visible symptoms. Research paper accepted with minor revisions at ICoICET 2026."
      },
      techStackChips: [
        { name: "Python", icon: "FaPython", role: "AI & Data Pipeline" },
        { name: "TensorFlow", icon: "SiTensorflow", role: "Model Training" },
        { name: "Arduino", icon: "SiArduino", role: "Hardware Control" },
        { name: "NanoEdge AI", icon: "FaBrain", role: "Edge Inference" },
        { name: "ESP32", icon: "FaMicrochip", role: "BLE Microcontroller" }
      ],
      technologies: ["ESP32", "BLE", "IoT", "Arduino", "ThingSpeak", "Electrochemical Sensors", "Predictive AI"],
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
        "IoT-enabled respiratory assistant combining MQ135 air quality detection, GPS geotagging, and automated emergency alerts for chronic asthma patients.",
      description:
        "Conceived and prototyped during the Build for Bengaluru Hackathon 2025, the Smart Inhaler System addresses urban air pollution and respiratory vulnerabilities. By integrating an Arduino Uno with an MQ135 air quality sensor and GPS module, the device correlates inhaler actuation timestamps with localized particulate/gas data, alerting emergency contacts when hazardous triggers are detected.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: false,
      github: "https://github.com/suchit-goled",
      demoUrl: null,
      liveUrl: null,
      hudData: {
        woundStatus: "Air Quality Index: 64",
        healingPercentage: 64,
        temperature: "28.2 °C",
        phLevel: "AQI: Moderate",
        status: "Normal",
        trend: "GPS Geofenced"
      },
      tabs: {
        overview:
          "A connected respiratory inhaler add-on that continuously monitors particulate air pollution (CO, smoke, NOx) during patient medication dosage, recording geographic coordinates of respiratory attacks to identify urban pollution triggers.",
        problem:
          "Asthma and COPD patients often suffer acute respiratory attacks without knowing the environmental atmospheric trigger. Doctors lack contextual exposure history regarding where and under what AQI levels the patient required emergency doses.",
        solution:
          "Equipped the inhaler canister collar with a micro-switch trigger, an MQ135 electrochemical gas sensor, and a high-precision GPS module. Whenever the inhaler is depressed, the system logs the exact air quality readings and coordinates, broadcasting SMS alerts if toxic thresholds are exceeded.",
        architecture:
          "Arduino microcontroller unit coupled to analog MQ135 sensor array, NMEA GPS receiver, GSM/SMS module, and on-device buzzer for immediate patient hazard notification.",
        myRole:
          "Hardware Lead: Designed circuit schematic, breadboard prototype, sensor calibration routines, and rapid 12-hour hackathon firmware implementation.",
        results:
          "Demonstrated working live prototype at Build for Bengaluru Hackathon 2025; successfully transmitted simulated emergency telemetry and geotagged asthma triggers within seconds."
      },
      techStackChips: [
        { name: "Arduino Uno", icon: "SiArduino", role: "Microcontroller" },
        { name: "MQ135 Gas Sensor", icon: "FaSmog", role: "Air Quality Telemetry" },
        { name: "GPS Module", icon: "FaMapMarkerAlt", role: "Geotagging" },
        { name: "Embedded C++", icon: "SiCplusplus", role: "Firmware Logic" }
      ],
      technologies: ["Arduino Uno", "MQ135 Sensor", "GPS Module", "Embedded C++", "IoT Telemetry"],
      images: [
        { src: "/BuildForBangalore.png", title: "Build for Bengaluru Hackathon Certificate" }
      ],
      hardware: ["Arduino Uno R3", "MQ135 Gas Sensor", "NEO-6M GPS Module", "Piezo Buzzer", "9V Power Pack"]
    },
    {
      id: "pharma-crm",
      episode: "S01 E03",
      series: "SUCHIT ORIGINALS",
      title: "PHARMACEUTICAL CRM",
      shortTitle: "Pharma CRM",
      subtitle: "AI-Assisted Visit Logging & Role-Based Workflows",
      category: "AI & Full Stack",
      badges: ["AI/ML", "LangGraph", "Python", "Full Stack"],
      tagline:
        "Agentic customer relationship management application for pharmaceutical pipelines built with LangGraph, Python, and React.",
      description:
        "React and TypeScript CRM with a FastAPI backend, SQLAlchemy persistence, role-based workflows, and a sequential LangGraph pipeline for structuring representative visit notes. AI results require human review.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: true,
      vercelLabel: "Published on Vercel",
      github: "https://github.com/suchit-goled/Pharmaceutical-CRM",
      demoUrl: "https://pharmaceutical-crm-omega.vercel.app",
      liveUrl: "https://pharmaceutical-crm-omega.vercel.app",
      vercelHighlights: [
        "Role-Based Access Control (Admin, Medical Director, Sales Rep)",
        "HCP Clinical Detailing & Digital Prescription Management",
        "Schedule H1 Compliance & Immutable Audit Trail"
      ],
      hudData: {
        woundStatus: "Workflow: Sequential",
        healingPercentage: 0,
        temperature: "Graph: Stable",
        phLevel: "Review: Required",
        status: "Online",
        trend: "Demo Data"
      },
      tabs: {
        overview:
          "A demonstration CRM for representative visit logging and synthetic healthcare workflows, including patient, doctor, pharmacist and administration views.",
        problem:
          "Representatives need a structured way to record visits, track follow-ups and review notes without repeatedly entering the same details.",
        solution:
          "A React form and FastAPI API integrate structured AI extraction, reviewable suggestions and role-gated records. When the AI provider is unavailable, deterministic rules produce a draft.",
        architecture:
          "React/TypeScript + FastAPI + SQLAlchemy (PostgreSQL or SQLite) + a sequential LangGraph pipeline. Persistent graph checkpointing and autonomous scheduling are not implemented.",
        myRole:
          "Built the React interfaces, FastAPI endpoints, data models, role workflows and LangGraph node integration.",
        results:
          "Implemented note-to-record drafts, interaction history, role workflows and synthetic extraction regression examples. No measured productivity improvement or clinical accuracy is claimed."
      },
      techStackChips: [
        { name: "LangGraph", icon: "FaBrain", role: "Agentic Orchestration" },
        { name: "Python", icon: "FaPython", role: "Backend & Logic" },
        { name: "React.js", icon: "FaReact", role: "User Interface" },
        { name: "FastAPI", icon: "SiFastapi", role: "REST Services" }
      ],
      technologies: ["LangGraph", "Python", "React.js", "AI Agents", "State Machines", "REST APIs"],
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
      subtitle: "Automated Visual Attribute Extraction & Prompt Workflows",
      category: "AI & Computer Vision",
      badges: ["AI/ML", "Pillow", "Prompt Engineering", "Retail"],
      tagline:
        "Flask catalog studio that creates editable product drafts from images or text and exports PDF, CSV and JSON.",
      description:
        "Product catalog application using Flask, SQLite, Pillow image validation and optional Groq or Gemini generation. Users review generated attributes before saving or exporting them.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: true,
      vercelLabel: "Live on Vercel",
      github: "https://github.com/suchit-goled/Product-Management",
      demoUrl: "https://product-management-ochre-eight.vercel.app",
      liveUrl: "https://product-management-ochre-eight.vercel.app",
      vercelHighlights: [
        "Live Enterprise Product Catalog Directory & Instant Filtering",
        "AI Studio Powered by Groq Vision & Structured LLM Prompts",
        "Export Center for Typeset PDF Catalogs, CSV & JSON Feeds"
      ],
      hudData: {
        woundStatus: "Extraction: Complete",
        healingPercentage: 0,
        temperature: "Inference: Provider-dependent",
        phLevel: "Accuracy: Not benchmarked",
        status: "Ready",
        trend: "Review Draft"
      },
      tabs: {
        overview:
          "Upload a product image or enter a brief, review an editable catalog draft, save it and export PDF, CSV or JSON.",
        problem:
          "Manual product cataloging for high-volume retail merchants requires tedious manual measurement, colour tagging, and copy writing, introducing human error and prolonged time-to-market.",
        solution:
          "Pillow validates and normalizes uploaded images. Server-side provider integrations generate editable catalog fields, with a local draft fallback when no provider is available.",
        architecture:
          "Flask + SQLite + Pillow + optional Groq/Gemini APIs + ReportLab exports. Serverless temporary storage is suitable only for a disposable demo.",
        myRole:
          "Built catalog ingestion, editable drafts, persistence, export generation and frontend integration.",
        results:
          "Implemented image/text-to-draft workflows and multi-format exports. No measured extraction accuracy, latency or turnaround reduction is claimed."
      },
      techStackChips: [
        { name: "Python", icon: "FaPython", role: "Core Language" },
        { name: "Pillow", icon: "FaPython", role: "Computer Vision" },
        { name: "Prompt Eng", icon: "FaLightbulb", role: "LLM Pipeline" },
        { name: "Flask", icon: "SiFlask", role: "REST Microservice" }
      ],
      technologies: ["Python", "Pillow", "Prompt Engineering", "Image Processing", "REST API", "AI"],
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
      subtitle: "Full-Stack Electronics E-Commerce & Administrative Hub",
      category: "Full Stack MERN",
      badges: ["Full Stack", "MERN", "React", "Node.js"],
      tagline:
        "Full-stack electronics shopping platform with dynamic product catalog, cart management, and administrative portal.",
      description:
        "ElectroNova is an end-to-end full-stack e-commerce web application tailored for consumer electronics. Built with MongoDB, Express.js, React.js, and Node.js (MERN), it features dynamic inventory management, granular category filters, shopping cart synchronization, and an administrative control panel for real-time order and product updates.",
      featured: true,
      hasDetailsPage: true,
      isVercelPublished: true,
      vercelLabel: "Published on Vercel",
      github: "https://github.com/suchit-goled/Project",
      demoUrl: "https://project-suchitgoled-6118s-projects.vercel.app",
      liveUrl: "https://project-suchitgoled-6118s-projects.vercel.app",
      vercelHighlights: [
        "Editorial Electronics Storefront (Audio, Workspace & Camera)",
        "Department Navigation, Search, Cart & Wishlist Synchronization",
        "Customer Support Portal, Seller Onboarding & Razorpay Checkout"
      ],
      hudData: {
        woundStatus: "Database: Connected",
        healingPercentage: 100,
        temperature: "API: 200 OK",
        phLevel: "Auth: JWT Valid",
        status: "Demo",
        trend: "Full CRUD"
      },
      tabs: {
        overview:
          "A comprehensive full-stack e-commerce ecosystem built from scratch with the MERN stack during the 4-month Prinston Smart Engineers internship, providing robust customer storefront and admin controls.",
        problem:
          "Electronics retail web apps require low latency filtering across multiple hardware specs, reliable cart management, atomic inventory checks, and administrative security.",
        solution:
          "Constructed a clean Model-View-Controller architecture with Express and Node.js, indexed MongoDB document stores, and dynamic React components backed by JWT authorization.",
        architecture:
          "React Single Page Application + Express.js REST API + MongoDB Atlas cloud database with Mongoose ORM + secure authentication middleware.",
        myRole:
          "Built full application stack: front-end UI state, shopping cart actions, backend CRUD routing, and administrative product inventory management.",
        results:
          "Successfully implemented end-to-end purchasing flows, responsive product catalogs, and immediate local cart feedback followed by server synchronization."
      },
      techStackChips: [
        { name: "React.js", icon: "FaReact", role: "Frontend UI" },
        { name: "Node.js", icon: "FaNodeJs", role: "Backend Runtime" },
        { name: "Express.js", icon: "SiExpress", role: "API Framework" },
        { name: "MongoDB", icon: "SiMongodb", role: "Document Database" }
      ],
      technologies: ["React.js", "Node.js", "Express.js", "MongoDB", "REST APIs", "JWT Auth", "CSS3"],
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
