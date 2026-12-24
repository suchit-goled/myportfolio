import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { useParams } from "react-router-dom";
import { motion, useIsPresent, useReducedMotion } from "framer-motion";
import {
  FaArrowLeft,
  FaPlay,
  FaGithub,
  FaExternalLinkAlt,
  FaMicrochip,
  FaThermometerHalf,
  FaVial,
  FaHeartbeat,
  FaCheckCircle,
  FaTimes,
  FaPython,
  FaReact,
  FaNodeJs,
  FaBrain,
  FaSmog,
  FaMapMarkerAlt,
  FaLightbulb,
  FaGlobe,
  FaLock,
  FaCopy,
  FaCheck,
  FaChevronLeft,
  FaChevronRight,
  FaExpand,
  FaShieldAlt,
  FaServer,
  FaDatabase,
  FaFilePdf,
  FaCreditCard
} from "react-icons/fa";
import {
  SiTensorflow,
  SiArduino,
  SiFastapi,
  SiFlask,
  SiOpencv,
  SiMongodb,
  SiExpress,
  SiCplusplus,
  SiTypescript,
  SiRedux,
  SiGooglegemini,
  SiRazorpay
} from "react-icons/si";
import { portfolioData } from "./data/portfolioData";
import Navbar from "./Navbar";
import Footer from "./Footer";
import {
  useProjectTransition,
  setInstantWindowScroll
} from "./ProjectTransitionContext";
import ProjectMotionIdentity from "./ProjectMotionIdentity";
import "./ProjectCube.css";

export default function ProjectDetail({ explicitId }) {
  const { projectId } = useParams();
  const isPresent = useIsPresent();
  const prefersReducedMotion = useReducedMotion();
  const {
    transitionMode,
    setTransitionMode,
    snapshotRef,
    updateLiveDetailScroll,
    navigateBackToHome
  } = useProjectTransition();

  const activeId = explicitId || projectId || "ai-smart-bandage";
  const [activeTab, setActiveTab] = useState("overview");
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [selectedImage, setSelectedImage] = useState(null);
  const [activePreviewIdx, setActivePreviewIdx] = useState(0);
  const [copiedUrl, setCopiedUrl] = useState(false);
  const heroBannerRef = useRef(null);

  // Instant scroll to top synchronously before paint so layoutId hero rect is accurate
  useLayoutEffect(() => {
    if (!isPresent) return;
    setInstantWindowScroll(0);
  }, [activeId, isPresent]);

  useEffect(() => {
    setActivePreviewIdx(0);
    setCopiedUrl(false);
  }, [activeId]);

  useEffect(() => {
    if (!isPresent) return;
    const onScroll = () => updateLiveDetailScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [isPresent, updateLiveDetailScroll]);

  useEffect(() => {
    if (transitionMode === "forward" && isPresent) {
      const timer = setTimeout(() => {
        setTransitionMode("none");
      }, 950);
      return () => clearTimeout(timer);
    }
  }, [transitionMode, isPresent, setTransitionMode]);

  const project =
    portfolioData.projects.find((p) => p.id === activeId) ||
    portfolioData.projects[0];

  const glimpses = project.images || [];
  const safePreviewIdx = glimpses.length > 0 ? activePreviewIdx % glimpses.length : 0;
  const activeGlimpse = glimpses[safePreviewIdx] || null;

  const handleCopyLiveUrl = () => {
    if (!project.liveUrl || !navigator.clipboard) return;
    navigator.clipboard.writeText(project.liveUrl);
    setCopiedUrl(true);
    setTimeout(() => setCopiedUrl(false), 2500);
  };

  const handlePrevGlimpse = () => {
    if (glimpses.length <= 1) return;
    setActivePreviewIdx((prev) => (prev - 1 + glimpses.length) % glimpses.length);
  };

  const handleNextGlimpse = () => {
    if (glimpses.length <= 1) return;
    setActivePreviewIdx((prev) => (prev + 1) % glimpses.length);
  };

  const getTechIcon = (name) => {
    switch (name) {
      case "Python":
        return <FaPython className="tech-chip-icon text-python" />;
      case "TensorFlow":
        return <SiTensorflow className="tech-chip-icon text-tf" />;
      case "Arduino":
      case "Arduino Uno":
        return <SiArduino className="tech-chip-icon text-arduino" />;
      case "NanoEdge AI":
      case "LangGraph":
        return <FaBrain className="tech-chip-icon text-ai" />;
      case "React.js":
        return <FaReact className="tech-chip-icon text-react" />;
      case "Node.js":
        return <FaNodeJs className="tech-chip-icon text-node" />;
      case "Express.js":
        return <SiExpress className="tech-chip-icon text-express" />;
      case "MongoDB":
        return <SiMongodb className="tech-chip-icon text-mongo" />;
      case "OpenCV":
        return <SiOpencv className="tech-chip-icon text-cv" />;
      case "Flask":
        return <SiFlask className="tech-chip-icon text-flask" />;
      case "FastAPI":
        return <SiFastapi className="tech-chip-icon text-fastapi" />;
      case "MQ135 Gas Sensor":
        return <FaSmog className="tech-chip-icon text-sensor" />;
      case "GPS Module":
        return <FaMapMarkerAlt className="tech-chip-icon text-gps" />;
      case "Embedded C++":
        return <SiCplusplus className="tech-chip-icon text-cpp" />;
      case "Prompt Eng":
        return <FaLightbulb className="tech-chip-icon text-prompt" />;
      case "TypeScript":
        return <SiTypescript className="tech-chip-icon text-react" />;
      case "Redux Toolkit":
        return <SiRedux className="tech-chip-icon text-ai" />;
      case "Google Gemini":
        return <SiGooglegemini className="tech-chip-icon text-react" />;
      case "Pillow":
        return <FaFilePdf className="tech-chip-icon text-prompt" />;
      case "Razorpay":
        return <SiRazorpay className="tech-chip-icon text-node" />;
      default:
        return <FaMicrochip className="tech-chip-icon text-default" />;
    }
  };

  const getHudMetricIcon = (iconType) => {
    switch (iconType) {
      case "temp":
        return <FaThermometerHalf className="hud-inline-icon" />;
      case "ph":
        return <FaVial className="hud-inline-icon" />;
      case "air":
        return <FaSmog className="hud-inline-icon" />;
      case "ai":
        return <FaBrain className="hud-inline-icon" />;
      case "server":
        return <FaServer className="hud-inline-icon" />;
      case "shield":
        return <FaShieldAlt className="hud-inline-icon" />;
      case "payment":
        return <FaCreditCard className="hud-inline-icon" />;
      case "db":
        return <FaDatabase className="hud-inline-icon" />;
      case "export":
        return <FaFilePdf className="hud-inline-icon" />;
      case "status":
      default:
        return <FaHeartbeat className="hud-inline-icon" />;
    }
  };

  const hud = project.hudData || {};
  const hudPercentage = typeof hud.percentage === "number" ? hud.percentage : (hud.healingPercentage ?? 78);
  const hudMetrics = hud.metrics || [
    { key: "Temperature", val: hud.temperature || "36.5 °C", icon: "temp" },
    { key: "pH Level", val: hud.phLevel || "7.1", icon: "ph" },
    { key: "Biomarker Status", val: hud.status || "Stable", icon: "status", ok: true }
  ];

  const tabsList = [
    { id: "overview", label: "Overview" },
    { id: "problem", label: "Problem" },
    { id: "solution", label: "Solution" },
    { id: "architecture", label: "Architecture" },
    { id: "myRole", label: "My Role" },
    { id: "results", label: "Results" }
  ];

  const isExitingDetail = !isPresent;
  const cameFromCard = transitionMode === "forward" && snapshotRef.current.cameFromCard;
  const baseDelay = prefersReducedMotion ? 0 : cameFromCard ? 0.34 : 0.04;
  const stepDelay = prefersReducedMotion ? 0 : 0.075;

  const seqTransition = (stepIndex) =>
    prefersReducedMotion
      ? { duration: 0.01 }
      : isExitingDetail
        ? { duration: 0.2, ease: [0.4, 0, 1, 1] }
        : { duration: 0.36, delay: baseDelay + stepIndex * stepDelay, ease: [0.22, 1, 0.36, 1] };

  const seqInitial = prefersReducedMotion
    ? false
    : { opacity: 0, y: 16 };

  const seqAnimate = (stepIndex) => ({
    opacity: isExitingDetail ? 0 : 1,
    y: isExitingDetail ? 8 : 0,
    transition: seqTransition(stepIndex)
  });

  const detailPageStyle = isExitingDetail
    ? {
        position: "fixed",
        top: `-${snapshotRef.current.detailScrollY || 0}px`,
        left: 0,
        right: 0,
        width: "100%",
        zIndex: 15,
        pointerEvents: "none"
      }
    : { position: "relative", zIndex: 20 };

  const handleBackClick = () => {
    const heroRect = heroBannerRef.current?.getBoundingClientRect();
    const coverSrc =
      project.images && project.images.length > 0
        ? process.env.PUBLIC_URL + project.images[0].src
        : null;
    const originRect = heroRect
      ? {
          left: heroRect.left,
          top: heroRect.top,
          width: heroRect.width,
          height: heroRect.height
        }
      : null;

    navigateBackToHome(
      project.id,
      !prefersReducedMotion && originRect ? { originRect, coverSrc } : null
    );
  };

  return (
    <div
      className={`project-detail-page ${isExitingDetail ? "detail-exiting" : ""}`}
      style={detailPageStyle}
    >
      <motion.div
        className="detail-transition-backdrop"
        aria-hidden="true"
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: isExitingDetail ? 0 : 1 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : isExitingDetail ? 0.26 : 0.38 }}
      />

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: isExitingDetail ? 0 : 1 }}
        transition={{ duration: prefersReducedMotion ? 0.01 : 0.25 }}
      >
        <Navbar />
      </motion.div>

      <main className="detail-main-container">
        {/* Top Breadcrumb */}
        <motion.div
          className="detail-breadcrumb-row"
          initial={seqInitial}
          animate={seqAnimate(0)}
        >
          <button
            type="button"
            className="back-to-projects-btn"
            onClick={handleBackClick}
          >
            <FaArrowLeft className="back-arrow" />
            <span>Back to Projects</span>
          </button>
        </motion.div>

        {/* Hero Showcase Area */}
        <section className="detail-hero-section">
          {/* Left Column: Metadata & Details */}
          <div className="detail-text-column">
            {/* Step 1: Series Tag & Project Title */}
            <motion.div initial={seqInitial} animate={seqAnimate(0)}>
              <div className="detail-series-tag">
                <span className="series-name">{project.series || "SUCHIT"}</span>
                <span className="separator">|</span>
                <span className="episode-code">{project.episode}</span>
              </div>

              <h1 className="detail-project-title">
                <span className="detail-title-mask">
                  <motion.span
                    style={{ display: "inline-block" }}
                    initial={
                      prefersReducedMotion
                        ? false
                        : { clipPath: "inset(0 0 100% 0)", y: 24, opacity: 0 }
                    }
                    animate={{
                      clipPath: isExitingDetail ? "inset(0 0 100% 0)" : "inset(0 0 0% 0)",
                      y: isExitingDetail ? 12 : 0,
                      opacity: isExitingDetail ? 0 : 1
                    }}
                    transition={
                      prefersReducedMotion
                        ? { duration: 0.01 }
                        : isExitingDetail
                          ? { duration: 0.18, ease: [0.4, 0, 1, 1] }
                          : { duration: 0.48, delay: baseDelay, ease: [0.22, 1, 0.36, 1] }
                    }
                  >
                    {project.title}
                  </motion.span>
                </span>
              </h1>

              <h2 className="detail-project-subtitle">{project.subtitle}</h2>
            </motion.div>

            {/* Step 3: Technology stack badges (staggered after description) */}
            <motion.div
              className="detail-badges-row"
              initial={prefersReducedMotion ? false : { opacity: 1 }}
              animate={{ opacity: isExitingDetail ? 0 : 1 }}
              transition={{ duration: prefersReducedMotion ? 0.01 : 0.22 }}
            >
              {project.badges.map((badge, idx) => (
                <motion.span
                  key={idx}
                  className="detail-badge-pill"
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
                  animate={{
                    opacity: isExitingDetail ? 0 : 1,
                    y: isExitingDetail ? 6 : 0
                  }}
                  transition={
                    prefersReducedMotion
                      ? { duration: 0.01 }
                      : isExitingDetail
                        ? { duration: 0.16, ease: [0.4, 0, 1, 1] }
                        : {
                            duration: 0.32,
                            delay: baseDelay + 2 * stepDelay + idx * 0.07,
                            ease: [0.22, 1, 0.36, 1]
                          }
                  }
                >
                  {badge}
                </motion.span>
              ))}
            </motion.div>

            {/* Step 2: Description */}
            <motion.p
              className="detail-description-lead"
              initial={seqInitial}
              animate={seqAnimate(1)}
            >
              {project.tagline}
            </motion.p>

            {/* Step 4: Action Buttons */}
            <motion.div
              className="detail-actions-row"
              initial={seqInitial}
              animate={seqAnimate(3)}
            >
              {project.liveUrl ? (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="netflix-btn-red detail-cta-btn"
                >
                  <FaGlobe className="btn-icon" />
                  <span>Visit Live Website</span>
                  <FaExternalLinkAlt className="btn-icon-sm" />
                </a>
              ) : null}

              <button
                type="button"
                className={`${project.liveUrl ? "netflix-btn-dark" : "netflix-btn-red"} detail-cta-btn`}
                onClick={() => setDemoModalOpen(true)}
              >
                <FaPlay className="btn-icon" />
                <span>Watch Demo</span>
              </button>

              {project.github && (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="netflix-btn-dark detail-cta-btn"
                >
                  <FaGithub className="btn-icon" />
                  <span>View Code</span>
                </a>
              )}
            </motion.div>
          </div>

          {/* Right Column: Project World Hero Banner & Telemetry HUD */}
          <div className="detail-visual-column">
            <motion.div
              ref={heroBannerRef}
              className="detail-hud-wrapper"
              data-project-hero={project.id}
              initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.96 }}
              animate={{ opacity: isExitingDetail ? 0 : 1, scale: isExitingDetail ? 0.95 : 1 }}
              transition={
                prefersReducedMotion
                  ? { duration: 0.01 }
                  : isExitingDetail
                    ? { duration: 0.22, ease: [0.4, 0, 1, 1] }
                    : { duration: 0.48, delay: cameFromCard ? 0.36 : 0.05, ease: [0.22, 1, 0.36, 1] }
              }
            >
              {/* Background Imagery */}
              <div className="hud-backdrop-container">
                {project.images && project.images.length > 0 ? (
                  <img
                    src={process.env.PUBLIC_URL + project.images[0].src}
                    alt={project.title}
                    className="hud-base-image"
                    loading="eager"
                  />
                ) : (
                  <div className="hud-circuit-placeholder" />
                )}
                <ProjectMotionIdentity
                  projectId={project.id}
                  active={!isExitingDetail}
                  variant="hero"
                  reducedMotion={Boolean(prefersReducedMotion)}
                />
                <motion.div
                  className="hud-overlay-tint"
                  initial={prefersReducedMotion ? false : { opacity: 0 }}
                  animate={{ opacity: isExitingDetail ? 0 : 1 }}
                  transition={{ duration: prefersReducedMotion ? 0.01 : 0.35 }}
                />
              </div>

              {/* Holographic HUD Card Overlay */}
              <motion.div
                className="holographic-telemetry-hud"
                initial={seqInitial}
                animate={seqAnimate(4)}
              >
                <div className="hud-header">
                  <span className="hud-label">{hud.label || "Telemetry Status"}</span>
                  <span className="hud-live-tag">{hud.tag || "LIVE FEED"}</span>
                </div>

                <div className="hud-status-row">
                  <div className="hud-circular-metric">
                    <svg viewBox="0 0 36 36" className="circular-chart-svg">
                      <path
                        className="circle-bg"
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                      <path
                        className="circle-fill"
                        strokeDasharray={`${hudPercentage}, 100`}
                        d="M18 2.0845 a 15.9155 15.9155 0 0 1 0 31.831 a 15.9155 15.9155 0 0 1 0 -31.831"
                      />
                    </svg>
                    <div className="circle-percentage">
                      {hudPercentage}%
                    </div>
                  </div>
                  <div className="hud-status-meta">
                    <span className="hud-status-title">
                      {hud.title || hud.woundStatus || "Healing (78%)"}
                    </span>
                    <span className="hud-trend-pill">
                      {hud.trend || "Stable Recovery"}
                    </span>
                  </div>
                </div>

                {/* Telemetry / Architecture metrics rows */}
                <div className="hud-data-grid">
                  {hudMetrics.map((m, idx) => (
                    <div key={idx} className="hud-metric-row">
                      <span className="hud-metric-key">
                        {getHudMetricIcon(m.icon)} {m.key}
                      </span>
                      <span className={`hud-metric-val ${m.ok ? "status-ok" : ""}`}>
                        {m.ok && <FaCheckCircle className="status-icon" />}
                        {m.val}
                      </span>
                    </div>
                  ))}
                </div>
              </motion.div>
            </motion.div>
          </div>
        </section>

        {/* Step 5: Remaining Project Content */}
        <motion.div
          initial={seqInitial}
          animate={seqAnimate(4)}
        >

        {/* Live Vercel Website Glimpse & Link Showcase */}
        {project.liveUrl && (
          <section className="detail-vercel-glimpse-section" aria-labelledby="vercel-glimpse-heading">
            <div className="vercel-glimpse-header">
              <div>
                <div className="vercel-live-pill">
                  <span className="vercel-dot-pulse" aria-hidden="true" />
                  <span>{project.vercelLabel || "Published on Vercel"}</span>
                </div>
                <h2 id="vercel-glimpse-heading" className="vercel-glimpse-title">
                  WEBSITE GLIMPSE &amp; LIVE DEPLOYMENT
                </h2>
              </div>

              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="netflix-btn-red vercel-open-site-btn"
              >
                <FaExternalLinkAlt />
                <span>Open Website</span>
              </a>
            </div>

            {project.vercelHighlights && project.vercelHighlights.length > 0 && (
              <div className="vercel-highlights-row">
                {project.vercelHighlights.map((item, idx) => (
                  <span key={idx} className="vercel-highlight-chip">
                    <FaCheckCircle className="highlight-check-icon" />
                    <span>{item}</span>
                  </span>
                ))}
              </div>
            )}

            <div className="vercel-browser-frame">
              {/* Browser Window Top Bar */}
              <div className="browser-topbar">
                <div className="browser-traffic-lights" aria-hidden="true">
                  <span className="traffic-dot red" />
                  <span className="traffic-dot yellow" />
                  <span className="traffic-dot green" />
                </div>

                <div className="browser-url-bar">
                  <FaLock className="browser-padlock-icon" aria-hidden="true" />
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="browser-url-link"
                    title={project.liveUrl}
                  >
                    {project.liveUrl}
                  </a>
                </div>

                <div className="browser-bar-actions">
                  <button
                    type="button"
                    className="browser-action-btn"
                    onClick={handleCopyLiveUrl}
                    aria-label="Copy live website URL"
                    title="Copy website URL"
                  >
                    {copiedUrl ? <FaCheck className="text-green" /> : <FaCopy />}
                    <span>{copiedUrl ? "Copied" : "Copy"}</span>
                  </button>
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="browser-action-btn browser-action-visit"
                    aria-label={`Open ${project.shortTitle} website in new tab`}
                  >
                    <FaExternalLinkAlt />
                    <span>Visit</span>
                  </a>
                </div>
              </div>

              {/* Interactive Screenshot Glimpse Viewport */}
              {activeGlimpse && (
                <div className="browser-viewport">
                  <img
                    src={process.env.PUBLIC_URL + activeGlimpse.src}
                    alt={activeGlimpse.title}
                    className="browser-glimpse-img"
                    onClick={() => setSelectedImage(activeGlimpse)}
                  />

                  <button
                    type="button"
                    className="browser-expand-btn"
                    onClick={() => setSelectedImage(activeGlimpse)}
                    aria-label="Expand website screenshot"
                    title="View fullscreen"
                  >
                    <FaExpand />
                    <span>Expand</span>
                  </button>

                  {glimpses.length > 1 && (
                    <>
                      <button
                        type="button"
                        className="browser-nav-arrow prev"
                        onClick={handlePrevGlimpse}
                        aria-label="Previous website glimpse"
                      >
                        <FaChevronLeft />
                      </button>
                      <button
                        type="button"
                        className="browser-nav-arrow next"
                        onClick={handleNextGlimpse}
                        aria-label="Next website glimpse"
                      >
                        <FaChevronRight />
                      </button>
                    </>
                  )}
                </div>
              )}

              {/* Caption & Page Counter */}
              {activeGlimpse && (
                <div className="browser-caption-bar">
                  <div>
                    <strong className="browser-caption-title">{activeGlimpse.title}</strong>
                    {activeGlimpse.caption && (
                      <p className="browser-caption-sub">{activeGlimpse.caption}</p>
                    )}
                  </div>
                  {glimpses.length > 1 && (
                    <span className="browser-slide-counter">
                      {safePreviewIdx + 1} / {glimpses.length}
                    </span>
                  )}
                </div>
              )}
            </div>

            {/* Thumbnail Strip */}
            {glimpses.length > 1 && (
              <div className="browser-thumbs-strip" role="list" aria-label="Website glimpses">
                {glimpses.map((img, idx) => (
                  <button
                    key={idx}
                    type="button"
                    className={`browser-thumb-btn ${idx === safePreviewIdx ? "active" : ""}`}
                    onClick={() => setActivePreviewIdx(idx)}
                  >
                    <img
                      src={process.env.PUBLIC_URL + img.src}
                      alt={img.title}
                      className="browser-thumb-img"
                      loading="lazy"
                    />
                    <span className="browser-thumb-label">{img.title}</span>
                  </button>
                ))}
              </div>
            )}
          </section>
        )}

        {/* Tab Navigation (Overview, Problem, Solution, Architecture, My Role, Results) */}
        <section className="detail-tabs-section">
          <div className="detail-tabs-bar" role="tablist">
            {tabsList.map((t) => (
              <button
                key={t.id}
                type="button"
                className={`detail-tab-btn ${activeTab === t.id ? "active" : ""}`}
                onClick={() => setActiveTab(t.id)}
                role="tab"
                aria-selected={activeTab === t.id}
              >
                {t.label}
              </button>
            ))}
          </div>

          {/* Active Tab Content Grid */}
          <div className="detail-tab-content-grid">
            {/* Left: Tab Text Narrative */}
            <div className="tab-narrative-box">
              <h3 className="tab-section-heading">
                {activeTab === "overview" && "Project Overview"}
                {activeTab === "problem" && "The Problem Statement"}
                {activeTab === "solution" && "Engineered Solution"}
                {activeTab === "architecture" && "System Architecture"}
                {activeTab === "myRole" && "My Engineering Contribution"}
                {activeTab === "results" && "Demonstrated Results & Verification"}
              </h3>

              <p className="tab-narrative-text">
                {project.tabs?.[activeTab] || project.description}
              </p>

              {/* Hardware specifications if available */}
              {project.hardware && project.hardware.length > 0 && (
                <div className="hardware-specs-block">
                  <h4 className="hardware-specs-title">Hardware Components</h4>
                  <div className="hardware-chips-list">
                    {project.hardware.map((hw, hIdx) => (
                      <span key={hIdx} className="hardware-chip">
                        {hw}
                      </span>
                    ))}
                  </div>
                </div>
              )}
            </div>

            {/* Right: Tech Stack Category Chips */}
            <div className="tab-tech-stack-box">
              <h3 className="tab-section-heading">Tech Stack</h3>
              <div className="tech-stack-chips-grid">
                {project.techStackChips?.map((tech, tIdx) => (
                  <div key={tIdx} className="detail-tech-chip">
                    <div className="tech-chip-icon-box">{getTechIcon(tech.name)}</div>
                    <div className="tech-chip-details">
                      <span className="tech-chip-title">{tech.name}</span>
                      <span className="tech-chip-role">{tech.role}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Gallery / Schematics Showcase */}
        {project.images && project.images.length > 0 && (
          <section className="detail-gallery-section">
            <h3 className="gallery-section-heading">
              {project.liveUrl ? "Project Glimpses & Credentials" : "Technical Schematics & Artifacts"}
            </h3>
            <div className="gallery-grid">
              {project.images.map((img, iIdx) => (
                <button
                  key={iIdx}
                  type="button"
                  className="gallery-image-card"
                  onClick={() => setSelectedImage(img)}
                >
                  <img
                    src={process.env.PUBLIC_URL + img.src}
                    alt={img.title}
                    className="gallery-thumbnail-img"
                    loading="lazy"
                  />
                  <span className="gallery-img-caption">{img.title}</span>
                </button>
              ))}
            </div>
          </section>
        )}
        </motion.div>
      </main>

      {/* Interactive Watch Demo / Website Glimpse Modal */}
      {demoModalOpen && (
        <div
          className="demo-modal-backdrop"
          onClick={() => setDemoModalOpen(false)}
          role="dialog"
          aria-modal="true"
        >
          <div className="demo-modal-container" onClick={(e) => e.stopPropagation()}>
            <div className="demo-modal-header">
              <div className="demo-modal-title">
                <span className="modal-badge-red">
                  {project.isVercelPublished ? "VERCEL DEPLOYMENT" : "LIVE SIMULATOR"}
                </span>
                <h3>{project.title} — {project.isVercelPublished ? "Website Glimpse" : "Interactive Demo"}</h3>
              </div>
              <button
                type="button"
                className="demo-close-btn"
                onClick={() => setDemoModalOpen(false)}
                aria-label="Close demo modal"
              >
                <FaTimes />
              </button>
            </div>

            <div className="demo-modal-body">
              {project.isVercelPublished ? (
                <div className="simulator-feed-card vercel-modal-preview">
                  {activeGlimpse && (
                    <div className="vercel-modal-img-wrap">
                      <img
                        src={process.env.PUBLIC_URL + activeGlimpse.src}
                        alt={activeGlimpse.title}
                        className="vercel-modal-img"
                      />
                    </div>
                  )}

                  <div className="vercel-modal-url-box">
                    <FaLock className="browser-padlock-icon" />
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="browser-url-link"
                    >
                      {project.liveUrl}
                    </a>
                  </div>

                  <p className="sim-explanation">{project.tagline}</p>

                  <div className="vercel-modal-cta-row">
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="netflix-btn-red"
                    >
                      <FaExternalLinkAlt />
                      <span>Open Website on Vercel</span>
                    </a>
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="netflix-btn-dark"
                      >
                        <FaGithub />
                        <span>View Source Code</span>
                      </a>
                    )}
                  </div>
                </div>
              ) : (
                <div className="simulator-feed-card">
                  <div className="simulator-hud-metrics">
                    <div className="sim-metric">
                      <span className="sim-label">Sensor Telemetry</span>
                      <span className="sim-val status-active">● Active (200Hz)</span>
                    </div>
                    <div className="sim-metric">
                      <span className="sim-label">Primary Reading</span>
                      <span className="sim-val">{project.hudData?.temperature || "36.5 °C"}</span>
                    </div>
                    <div className="sim-metric">
                      <span className="sim-label">System Status</span>
                      <span className="sim-val text-safe">{project.hudData?.status || "Stable"}</span>
                    </div>
                  </div>

                  <div className="simulator-chart-graphic">
                    <svg viewBox="0 0 500 120" className="telemetry-chart-svg">
                      <path
                        d="M0,60 Q50,30 100,60 T200,60 T300,40 T400,70 T500,50"
                        fill="none"
                        stroke="#00d2ff"
                        strokeWidth="3"
                      />
                      <path
                        d="M0,60 Q50,80 100,50 T200,65 T300,75 T400,55 T500,65"
                        fill="none"
                        stroke="#E50914"
                        strokeWidth="2"
                        strokeDasharray="4 2"
                      />
                    </svg>
                    <div className="chart-legend">
                      <span className="legend-item blue">● Primary Sensor Waveform</span>
                      <span className="legend-item red">-- Reference Threshold</span>
                    </div>
                  </div>

                  <p className="sim-explanation">
                    {project.tabs?.solution || project.description}
                  </p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Lightbox Modal for Gallery Images */}
      {selectedImage && (
        <div
          className="lightbox-backdrop"
          onClick={() => setSelectedImage(null)}
          role="dialog"
          aria-modal="true"
        >
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="lightbox-close"
              onClick={() => setSelectedImage(null)}
              aria-label="Close image"
            >
              <FaTimes />
            </button>
            <img
              src={process.env.PUBLIC_URL + selectedImage.src}
              alt={selectedImage.title}
              className="lightbox-img"
            />
            <p className="lightbox-caption">{selectedImage.title}</p>
          </div>
        </div>
      )}

      <motion.div
        initial={prefersReducedMotion ? false : { opacity: 0 }}
        animate={{ opacity: isExitingDetail ? 0 : 1 }}
        transition={seqTransition(4)}
      >
        <Footer />
      </motion.div>
    </div>
  );
}
