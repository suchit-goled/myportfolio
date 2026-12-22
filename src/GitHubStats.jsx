import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import {
  FaGithub,
  FaArrowLeft,
  FaCodeBranch,
  FaExternalLinkAlt,
  FaCode,
  FaLayerGroup,
  FaTerminal,
  FaFolderOpen
} from "react-icons/fa";
import { portfolioData } from "./data/portfolioData";

function GitHubStats() {
  const { personal } = portfolioData;

  const repositories = [
    {
      name: "Project (ElectroNova / ElectroMart)",
      desc: "Full-stack MERN electronics storefront with category discovery, cart/wishlist sync, Razorpay & COD checkout, JWT + Helmet security, and admin dashboard.",
      lang: "JavaScript / MERN",
      tech: ["React 19", "Node.js", "Express", "MongoDB", "Razorpay"],
      url: "https://github.com/suchit-goled/Project",
      liveUrl: "https://project-suchitgoled-6118s-projects.vercel.app"
    },
    {
      name: "Product-Management (Catalog Generator)",
      desc: "Multimodal AI catalog studio using Flask, OpenCV/Pillow, OCR, Google Gemini & Groq Vision with PDF, Excel (.xlsx), CSV, and JSON exports.",
      lang: "Python / Flask AI",
      tech: ["Python", "Flask", "Google Gemini", "OpenCV", "ReportLab"],
      url: "https://github.com/suchit-goled/Product-Management",
      liveUrl: "https://product-management-ochre-eight.vercel.app"
    },
    {
      name: "Pharmaceutical-CRM (MedIntel)",
      desc: "AI-powered Pharmaceutical CRM using React, TypeScript, Redux Toolkit, FastAPI, LangGraph, and Groq LLMs with RBAC and visit intelligence.",
      lang: "TypeScript / FastAPI / LangGraph",
      tech: ["TypeScript", "React", "FastAPI", "LangGraph", "Groq LLM"],
      url: "https://github.com/suchit-goled/Pharmaceutical-CRM",
      liveUrl: "https://pharmaceutical-crm-omega.vercel.app"
    },
    {
      name: "myportfolio (SUCHIT ORIGINALS)",
      desc: "Personal developer portfolio engineered with React 19, Framer Motion, interactive project glimpses, and responsive dark-mode UI.",
      lang: "React / CSS3",
      tech: ["React 19", "Framer Motion", "Jest", "Vercel"],
      url: "https://github.com/suchit-goled/myportfolio",
      liveUrl: "https://suchit-goled.vercel.app"
    }
  ];

  const githubMetrics = [
    { label: "Public Repositories", value: "10+", icon: <FaFolderOpen /> },
    { label: "Core Tech Focus", value: "Full Stack • IoT • AI", icon: <FaLayerGroup /> },
    { label: "Primary Languages", value: "TS • JS • Python • Go • C++", icon: <FaCode /> },
    { label: "Developer Workflow", value: "Git • GitHub • VS Code", icon: <FaTerminal /> }
  ];

  return (
    <div className="github-stats-container">
      {/* Back to Home Breadcrumb */}
      <Link to="/" className="back-nav-link">
        <FaArrowLeft aria-hidden="true" />
        <span>Back to Portfolio</span>
      </Link>

      <div className="section-header" style={{ marginBottom: "40px" }}>
        <div className="section-tag">
          <FaGithub /> Open Source & Activity
        </div>
        <h1 className="section-title">
          GitHub <span>Statistics & Activity</span>
        </h1>
        <p className="section-subtitle">
          Real-time metrics, language distributions, and featured repositories hosted under @suchit-goled.
        </p>
      </div>

      {/* High-Level Developer Metrics */}
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: "18px", marginBottom: "36px" }}>
        {githubMetrics.map((metric, idx) => (
          <div key={idx} className="stat-card" style={{ padding: "20px" }}>
            <div style={{ display: "flex", alignItems: "center", gap: "10px", color: "var(--teal-light)", fontSize: "1.2rem", marginBottom: "8px" }}>
              {metric.icon}
              <span style={{ fontSize: "0.82rem", fontWeight: "700", textTransform: "uppercase", color: "var(--text-muted)", letterSpacing: "0.05em" }}>
                {metric.label}
              </span>
            </div>
            <div style={{ fontSize: "1.2rem", fontWeight: "800", color: "var(--text-primary)" }}>
              {metric.value}
            </div>
          </div>
        ))}
      </div>

      {/* GitHub Readme Stats Embeds */}
      <div className="github-cards-grid">
        <motion.div
          className="github-embed-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
        >
          <img
            src="https://github-readme-stats.vercel.app/api?username=suchit-goled&show_icons=true&theme=tokyonight&hide_border=true&bg_color=0c1724&title_color=2dd4bf&icon_color=14b8a6&text_color=94a3b8"
            alt="Suchit Goled GitHub Stats"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </motion.div>

        <motion.div
          className="github-embed-card"
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <img
            src="https://github-readme-stats.vercel.app/api/top-langs/?username=suchit-goled&layout=compact&theme=tokyonight&hide_border=true&bg_color=0c1724&title_color=2dd4bf&text_color=94a3b8"
            alt="Suchit Goled Top Languages"
            loading="lazy"
            onError={(e) => {
              e.target.style.display = 'none';
            }}
          />
        </motion.div>
      </div>

      {/* Verified Core Repositories Section */}
      <div style={{ marginTop: "40px" }}>
        <h3 style={{ fontSize: "1.4rem", fontWeight: "700", color: "var(--text-primary)", marginBottom: "20px" }}>
          Key Code Repositories
        </h3>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(280px, 1fr))", gap: "20px" }}>
          {repositories.map((repo, idx) => (
            <motion.div
              key={idx}
              className="stat-card"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.4, delay: idx * 0.08 }}
              style={{ justifyContent: "space-between" }}
            >
              <div>
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "8px" }}>
                  <span style={{ fontSize: "0.75rem", color: "var(--teal-light)", fontWeight: "700" }}>
                    {repo.lang}
                  </span>
                  <FaCodeBranch style={{ color: "var(--text-muted)", fontSize: "0.85rem" }} />
                </div>
                <h4 style={{ fontSize: "1.1rem", fontWeight: "700", color: "var(--text-primary)", marginBottom: "8px" }}>
                  {repo.name}
                </h4>
                <p style={{ fontSize: "0.88rem", color: "var(--text-secondary)", lineHeight: 1.5, marginBottom: "16px" }}>
                  {repo.desc}
                </p>
                <div style={{ display: "flex", flexWrap: "wrap", gap: "6px", marginBottom: "16px" }}>
                  {repo.tech.map((t, tIdx) => (
                    <span key={tIdx} className="tech-pill" style={{ fontSize: "0.72rem" }}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "10px" }}>
                <a
                  href={repo.url}
                  target="_blank"
                  rel="noreferrer"
                  className="btn-secondary btn-sm"
                  style={{ width: "fit-content" }}
                >
                  <span>Browse Code</span>
                  <FaExternalLinkAlt style={{ fontSize: "0.75rem" }} />
                </a>
                {repo.liveUrl && (
                  <a
                    href={repo.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="btn-primary btn-sm"
                    style={{ width: "fit-content" }}
                  >
                    <span>Live Site</span>
                    <FaExternalLinkAlt style={{ fontSize: "0.75rem" }} />
                  </a>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* GitHub Call to Action */}
      <div className="github-direct-cta">
        <a
          href={personal.github}
          target="_blank"
          rel="noreferrer"
          className="btn-primary"
        >
          <FaGithub />
          <span>Follow @suchit-goled on GitHub</span>
          <FaExternalLinkAlt />
        </a>
      </div>
    </div>
  );
}

export default GitHubStats;
