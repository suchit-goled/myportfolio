import React from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import { FaPlay, FaGithub, FaInfoCircle, FaExternalLinkAlt, FaGlobe } from "react-icons/fa";
import { portfolioData } from "./data/portfolioData";
import {
  useProjectTransition,
  SHARED_LAYOUT_TRANSITION,
  FADE_TRANSITION
} from "./ProjectTransitionContext";

export default function Projects({ isExitingHome = false, isReturningFromProject = false }) {
  const prefersReducedMotion = useReducedMotion();
  const {
    projectFilter: filter,
    updateProjectFilter: setFilter,
    activeProjectId,
    navigateToProject
  } = useProjectTransition();

  const filterOptions = [
    { id: "all", label: "All Projects" },
    { id: "iot", label: "IoT & Bio-Sensors" },
    { id: "ai", label: "AI & Agents" },
    { id: "fullstack", label: "Full Stack & MERN" }
  ];

  const projects = portfolioData.projects;

  const filtered =
    filter === "all"
      ? projects
      : projects.filter((p) => {
          const cat = p.category.toLowerCase();
          const badges = p.badges.map((b) => b.toLowerCase());
          if (filter === "iot") {
            return cat.includes("iot") || badges.some((b) => b.includes("iot") || b.includes("hardware"));
          }
          if (filter === "ai") {
            return cat.includes("ai") || badges.some((b) => b.includes("ai"));
          }
          if (filter === "fullstack") {
            return cat.includes("full stack") || cat.includes("mern") || badges.some((b) => b.includes("mern") || b.includes("full stack"));
          }
          return true;
        });

  const getPosterGradient = (id) => {
    switch (id) {
      case "ai-smart-bandage":
        return "radial-gradient(circle at top right, rgba(229, 9, 20, 0.35), #0d1527 80%)";
      case "smart-inhaler":
        return "radial-gradient(circle at top right, rgba(0, 112, 243, 0.35), #0a1120 80%)";
      case "pharma-crm":
        return "radial-gradient(circle at top right, rgba(168, 85, 247, 0.35), #120d20 80%)";
      case "product-catalog":
        return "radial-gradient(circle at top right, rgba(245, 158, 11, 0.35), #1a1209 80%)";
      case "electronova":
      default:
        return "radial-gradient(circle at top right, rgba(16, 185, 129, 0.35), #091a14 80%)";
    }
  };

  const handleCardSurfaceClick = (projectId, e) => {
    if (e.target.closest('a[target="_blank"]')) {
      return;
    }
    navigateToProject(projectId, e, true);
  };

  const surroundingInitial =
    isReturningFromProject && !prefersReducedMotion ? { opacity: 0 } : false;
  const surroundingAnimate = { opacity: isExitingHome ? 0 : 1 };
  const surroundingTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : isReturningFromProject
      ? { ...FADE_TRANSITION, delay: 0.08 }
      : { duration: 0.34, ease: [0.22, 1, 0.36, 1] };

  return (
    <section
      id="projects"
      className={`projects-streaming-section ${
        isReturningFromProject || isExitingHome ? "projects-transition-transparent" : ""
      }`}
      aria-labelledby="projects-heading"
    >
      <div className="section-container">
        <motion.div
          className="projects-header-row"
          initial={surroundingInitial}
          animate={surroundingAnimate}
          transition={surroundingTransition}
        >
          <div>
            <div className="streaming-badge-red">STREAMING NOW</div>
            <h2 id="projects-heading" className="section-shelf-heading">
              SUCHIT
            </h2>
            <p className="projects-shelf-subtitle">
              FEATURED PRODUCTIONS · DIRECTED BY SUCHIT GOLED
            </p>
          </div>

          {/* Filter Bar */}
          <div className="projects-filter-bar">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`filter-btn-pill ${filter === opt.id ? "active" : ""}`}
                onClick={() => setFilter(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Project Posters Grid */}
        <div className="projects-poster-grid" data-scroll-restore="projects">
          {filtered.map((project) => {
            const isActiveTransitionCard = activeProjectId === project.id;
            const isOtherExitingCard = isExitingHome && !isActiveTransitionCard;
            const isActiveExitingCard = isExitingHome && isActiveTransitionCard;

            const cardInitial =
              isReturningFromProject && !isActiveTransitionCard && !prefersReducedMotion
                ? { opacity: 0 }
                : false;

            const cardTransition = prefersReducedMotion
              ? { duration: 0.01 }
              : {
                  layout: SHARED_LAYOUT_TRANSITION,
                  opacity: isReturningFromProject
                    ? { ...FADE_TRANSITION, delay: 0.08 }
                    : { duration: 0.34, ease: [0.22, 1, 0.36, 1] }
                };

            return (
              <motion.div
                key={project.id}
                layoutId={prefersReducedMotion ? undefined : `project-card-${project.id}`}
                className={`streaming-poster-card ${
                  isActiveTransitionCard && (isExitingHome || isReturningFromProject)
                    ? "poster-card-morphing"
                    : ""
                }`}
                style={{ background: getPosterGradient(project.id) }}
                initial={cardInitial}
                animate={{ opacity: isOtherExitingCard ? 0 : 1 }}
                transition={cardTransition}
                onClick={(e) => handleCardSurfaceClick(project.id, e)}
              >
                {/* Top Banner Bar */}
                <motion.div
                  className="poster-top-bar"
                  animate={{ opacity: isActiveExitingCard ? 0 : 1 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.16 }}
                >
                  <span className="poster-episode-tag">{project.episode}</span>
                  <span className="poster-category-tag">{project.category}</span>
                </motion.div>

                {/* Poster Visual Backdrop (Clickable to open project glimpses) */}
                <Link
                  to={`/project/${project.id}`}
                  className="poster-artwork-area poster-artwork-link"
                  aria-label={`Open ${project.title} glimpses and details`}
                  onClick={(e) => navigateToProject(project.id, e, true)}
                >
                  {project.images && project.images.length > 0 ? (
                    <motion.img
                      layoutId={prefersReducedMotion ? undefined : `project-image-${project.id}`}
                      src={process.env.PUBLIC_URL + project.images[0].src}
                      alt={project.title}
                      className="poster-preview-img"
                      loading="lazy"
                      transition={prefersReducedMotion ? { duration: 0.01 } : SHARED_LAYOUT_TRANSITION}
                    />
                  ) : (
                    <div className="poster-circuit-pattern" aria-hidden="true" />
                  )}
                  {project.isVercelPublished && (
                    <span className="poster-vercel-badge">
                      <FaGlobe className="vercel-badge-icon" />
                      <span>{project.vercelLabel || "Live on Vercel"}</span>
                    </span>
                  )}
                  <div className="poster-gradient-blend" />
                </Link>

                {/* Card Meta Content */}
                <motion.div
                  className="poster-content-box"
                  animate={{ opacity: isActiveExitingCard ? 0 : 1 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.16 }}
                >
                  <h3 className="poster-title">{project.title}</h3>
                  <h4 className="poster-subtitle">{project.subtitle}</h4>

                  <p className="poster-tagline">{project.tagline}</p>

                  {/* Badges */}
                  <div className="poster-badges-row">
                    {project.badges.map((badge, bIdx) => (
                      <span key={bIdx} className="poster-badge-chip">
                        {badge}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="poster-actions-row">
                    <Link
                      to={`/project/${project.id}`}
                      className="netflix-btn-red poster-play-btn"
                      onClick={(e) => navigateToProject(project.id, e, true)}
                    >
                      <FaPlay className="action-icon" />
                      <span>{project.isVercelPublished ? "Glimpses & Case Study" : "Watch Case Study"}</span>
                    </Link>

                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="poster-circle-btn poster-live-btn"
                        title={`Visit Live Website (${project.liveUrl})`}
                        aria-label={`Visit ${project.shortTitle} Live Website`}
                      >
                        <FaExternalLinkAlt />
                      </a>
                    )}

                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="poster-circle-btn"
                        title="View GitHub Repository"
                        aria-label="View GitHub Repository"
                      >
                        <FaGithub />
                      </a>
                    )}

                    <Link
                      to={`/project/${project.id}`}
                      className="poster-circle-btn"
                      title="Detailed Specifications"
                      aria-label="Detailed Specifications"
                      onClick={(e) => navigateToProject(project.id, e, true)}
                    >
                      <FaInfoCircle />
                    </Link>
                  </div>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
