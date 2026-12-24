import React, { useEffect, useRef, useState, useCallback, useMemo } from "react";
import { Link } from "react-router-dom";
import { motion, useReducedMotion } from "framer-motion";
import gsap from "gsap";
import {
  FaPlay,
  FaGithub,
  FaInfoCircle,
  FaExternalLinkAlt,
  FaGlobe,
  FaChevronLeft,
  FaChevronRight
} from "react-icons/fa";
import { portfolioData } from "./data/portfolioData";
import {
  useProjectTransition,
  FADE_TRANSITION
} from "./ProjectTransitionContext";
import ProjectMotionIdentity from "./ProjectMotionIdentity";
import "./ProjectCube.css";

// Exact vertical face order requested for the 3D Project Cube
const CUBE_FACES = [
  { id: "electronova", faceClass: "cube-face-front", label: "ElectroNova" },
  { id: "pharma-crm", faceClass: "cube-face-right", label: "Pharma CRM" },
  { id: "product-catalog", faceClass: "cube-face-back", label: "Catalog Gen" },
  { id: "ai-smart-bandage", faceClass: "cube-face-left", label: "Smart Bandage" }
];

function getFaceIndexFromRotation(rotY) {
  return ((-Math.round(rotY / 90)) % 4 + 4) % 4;
}

function getPosterGradient(id) {
  switch (id) {
    case "ai-smart-bandage":
      return "radial-gradient(circle at top right, rgba(229, 9, 20, 0.38), #0d1527 80%)";
    case "smart-inhaler":
      return "radial-gradient(circle at top right, rgba(0, 112, 243, 0.35), #0a1120 80%)";
    case "pharma-crm":
      return "radial-gradient(circle at top right, rgba(168, 85, 247, 0.38), #120d20 80%)";
    case "product-catalog":
      return "radial-gradient(circle at top right, rgba(245, 158, 11, 0.38), #1a1209 80%)";
    case "electronova":
    default:
      return "radial-gradient(circle at top right, rgba(16, 185, 129, 0.38), #091a14 80%)";
  }
}

function getFaceGlow(id) {
  switch (id) {
    case "ai-smart-bandage":
      return "rgba(229, 9, 20, 0.32)";
    case "pharma-crm":
      return "rgba(168, 85, 247, 0.32)";
    case "product-catalog":
      return "rgba(245, 158, 11, 0.32)";
    case "electronova":
    default:
      return "rgba(16, 185, 129, 0.32)";
  }
}

function matchesFilter(project, filter) {
  if (!project || filter === "all") return true;
  const cat = (project.category || "").toLowerCase();
  const badges = (project.badges || []).map((b) => b.toLowerCase());
  if (filter === "iot") {
    return cat.includes("iot") || badges.some((b) => b.includes("iot") || b.includes("hardware"));
  }
  if (filter === "ai") {
    return cat.includes("ai") || badges.some((b) => b.includes("ai"));
  }
  if (filter === "fullstack") {
    return (
      cat.includes("full stack") ||
      cat.includes("mern") ||
      badges.some((b) => b.includes("mern") || b.includes("full stack"))
    );
  }
  return true;
}

export default function Projects({ isExitingHome = false, isReturningFromProject = false }) {
  const prefersReducedMotion = useReducedMotion();
  const {
    projectFilter: filter,
    updateProjectFilter: setFilter,
    activeProjectId,
    snapshotRef,
    updateCubeState,
    navigateToProject
  } = useProjectTransition();

  const cubeProjects = useMemo(() => {
    return CUBE_FACES.map((face) => {
      const data = portfolioData.projects.find((p) => p.id === face.id);
      return data ? { ...face, project: data } : null;
    }).filter(Boolean);
  }, []);

  const archiveProjects = useMemo(() => {
    const cubeIds = new Set(CUBE_FACES.map((f) => f.id));
    return portfolioData.projects.filter((p) => !cubeIds.has(p.id));
  }, []);

  // Restore exact cube face & rotation when returning from ProjectDetail
  const initialRot = typeof snapshotRef.current.cubeRotationY === "number"
    ? snapshotRef.current.cubeRotationY
    : 0;
  const initialIdx = typeof snapshotRef.current.cubeFaceIndex === "number"
    ? snapshotRef.current.cubeFaceIndex
    : getFaceIndexFromRotation(initialRot);

  const [activeFaceIndex, setActiveFaceIndex] = useState(initialIdx);
  const [isDraggingUI, setIsDraggingUI] = useState(false);

  // Refs for GSAP single-controller ownership (zero React re-renders during drag/tilt)
  const stageRowRef = useRef(null);
  const viewportRef = useRef(null);
  const tiltRigRef = useRef(null);
  const cubeVolumeRef = useRef(null);
  const rotationRef = useRef(initialRot);
  const depthRef = useRef(230);
  const rotTweenRef = useRef(null);
  const tiltXToRef = useRef(null);
  const tiltYToRef = useRef(null);
  const dragStateRef = useRef({
    active: false,
    pointerId: null,
    startX: 0,
    startY: 0,
    startRot: 0,
    lockedAxis: null, // null | "x" | "y"
    moved: false,
    lastX: 0,
    lastTime: 0,
    velocityX: 0
  });

  const filterOptions = [
    { id: "all", label: "All Projects" },
    { id: "iot", label: "IoT & Bio-Sensors" },
    { id: "ai", label: "AI & Agents" },
    { id: "fullstack", label: "Full Stack & MERN" }
  ];

  // Sync depth with responsive CSS width so 3D prism seams stay watertight
  const syncCubeDepth = useCallback(() => {
    const vp = viewportRef.current;
    const vol = cubeVolumeRef.current;
    if (!vp || !vol) return;
    const width = vp.offsetWidth || 460;
    const depth = width / 2;
    depthRef.current = depth;
    gsap.set(vol, { z: -depth, rotateY: rotationRef.current });
  }, []);

  useEffect(() => {
    syncCubeDepth();
    const handleResize = () => syncCubeDepth();
    window.addEventListener("resize", handleResize, { passive: true });
    return () => window.removeEventListener("resize", handleResize);
  }, [syncCubeDepth]);

  // Preload cover images for all 4 cube faces so project world zoom never flickers
  useEffect(() => {
    if (typeof Image === "undefined") return;
    cubeProjects.forEach(({ project }) => {
      if (project.images && project.images[0]) {
        const img = new Image();
        img.src = process.env.PUBLIC_URL + project.images[0].src;
      }
    });
  }, [cubeProjects]);

  // Setup GSAP quickTo for subtle cursor perspective tilt on desktop fine pointers
  useEffect(() => {
    if (prefersReducedMotion || !tiltRigRef.current || !stageRowRef.current) return;
    const hasFinePointer =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(pointer: fine)").matches;
    if (!hasFinePointer) return;

    const rig = tiltRigRef.current;
    tiltXToRef.current = gsap.quickTo(rig, "rotateX", { duration: 0.45, ease: "power3.out" });
    tiltYToRef.current = gsap.quickTo(rig, "rotateY", { duration: 0.45, ease: "power3.out" });

    const stage = stageRowRef.current;
    const handleMouseMove = (e) => {
      if (dragStateRef.current.active) return;
      const rect = stage.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const nx = (e.clientX - rect.left) / rect.width - 0.5;
      const ny = (e.clientY - rect.top) / rect.height - 0.5;
      tiltYToRef.current(nx * 7);
      tiltXToRef.current(-ny * 5);
    };

    const handleMouseLeave = () => {
      tiltXToRef.current(0);
      tiltYToRef.current(0);
    };

    stage.addEventListener("mousemove", handleMouseMove, { passive: true });
    stage.addEventListener("mouseleave", handleMouseLeave, { passive: true });

    return () => {
      stage.removeEventListener("mousemove", handleMouseMove);
      stage.removeEventListener("mouseleave", handleMouseLeave);
      gsap.killTweensOf(rig);
    };
  }, [prefersReducedMotion]);

  // Cleanup active rotation tween on unmount
  useEffect(() => {
    return () => {
      if (rotTweenRef.current) {
        rotTweenRef.current.kill();
      }
    };
  }, []);

  const animateToRotation = useCallback(
    (targetRot, durationOverride = null) => {
      const vol = cubeVolumeRef.current;
      const nextIdx = getFaceIndexFromRotation(targetRot);
      rotationRef.current = targetRot;
      setActiveFaceIndex(nextIdx);
      updateCubeState(targetRot, nextIdx);

      if (!vol) return;
      if (rotTweenRef.current) {
        rotTweenRef.current.kill();
      }

      if (prefersReducedMotion) {
        gsap.set(vol, { z: -depthRef.current, rotateY: targetRot });
        return;
      }

      rotTweenRef.current = gsap.to(vol, {
        z: -depthRef.current,
        rotateY: targetRot,
        duration: durationOverride ?? 0.8,
        ease: "power3.out",
        overwrite: "auto"
      });
    },
    [prefersReducedMotion, updateCubeState]
  );

  // Rotate +1 step (right arrow -> brings next project from the right) or -1 step (left arrow)
  const rotateStep = useCallback(
    (dir) => {
      const currentSnapped = Math.round(rotationRef.current / 90) * 90;
      const targetRot = currentSnapped - dir * 90;
      animateToRotation(targetRot, 0.8);
    },
    [animateToRotation]
  );

  // Rotate smoothly via shortest angular path to a specific face index (0..3)
  const rotateToFace = useCallback(
    (targetIndex) => {
      const currentRot = rotationRef.current;
      const desiredMod = (-targetIndex * 90) % 360;
      const currentMod = currentRot % 360;
      let delta = desiredMod - currentMod;
      while (delta > 180) delta -= 360;
      while (delta <= -180) delta += 360;
      animateToRotation(currentRot + delta, 0.82);
    },
    [animateToRotation]
  );

  // Filter click: keep cube intact and smoothly rotate to the first matching face
  const handleFilterClick = useCallback(
    (nextFilter) => {
      setFilter(nextFilter);
      if (nextFilter === "all") return;
      const matchIdx = cubeProjects.findIndex(({ project }) => matchesFilter(project, nextFilter));
      if (matchIdx >= 0 && matchIdx !== activeFaceIndex) {
        rotateToFace(matchIdx);
      }
    },
    [activeFaceIndex, cubeProjects, rotateToFace, setFilter]
  );

  // Pointer drag / mobile swipe handlers (horizontal intent lock preserves vertical scrolling)
  const handlePointerDown = (e) => {
    if (e.pointerType === "mouse" && e.button !== 0) return;
    if (e.target.closest("a, button")) return;

    if (rotTweenRef.current) {
      rotTweenRef.current.kill();
    }
    if (tiltXToRef.current && tiltYToRef.current) {
      tiltXToRef.current(0);
      tiltYToRef.current(0);
    }

    dragStateRef.current = {
      active: true,
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      startRot: rotationRef.current,
      lockedAxis: null,
      moved: false,
      lastX: e.clientX,
      lastTime: performance.now(),
      velocityX: 0
    };
  };

  const handlePointerMove = (e) => {
    const st = dragStateRef.current;
    if (!st.active || e.pointerId !== st.pointerId) return;

    const dx = e.clientX - st.startX;
    const dy = e.clientY - st.startY;

    if (!st.lockedAxis) {
      if (Math.abs(dx) < 8 && Math.abs(dy) < 8) return;
      st.lockedAxis = Math.abs(dx) >= Math.abs(dy) ? "x" : "y";
      if (st.lockedAxis === "y") {
        // Yield cleanly to vertical page scrolling
        st.active = false;
        return;
      }
      st.moved = true;
      setIsDraggingUI(true);
      try {
        viewportRef.current?.setPointerCapture(e.pointerId);
      } catch (err) {
        // Ignore capture errors in synthetic test events
      }
    }

    const now = performance.now();
    const dt = Math.max(8, now - st.lastTime);
    st.velocityX = (e.clientX - st.lastX) / dt;
    st.lastX = e.clientX;
    st.lastTime = now;

    const width = viewportRef.current?.offsetWidth || 460;
    const degPerPx = 90 / Math.max(200, width * 0.72);
    const liveRot = st.startRot + dx * degPerPx;
    rotationRef.current = liveRot;

    if (cubeVolumeRef.current) {
      gsap.set(cubeVolumeRef.current, { z: -depthRef.current, rotateY: liveRot });
    }
  };

  const finishDrag = (e) => {
    const st = dragStateRef.current;
    if (!st.active) return;

    const wasMoved = st.moved;
    st.active = false;
    setIsDraggingUI(false);

    try {
      if (e?.pointerId != null) {
        viewportRef.current?.releasePointerCapture(e.pointerId);
      }
    } catch (err) {
      // Ignore release errors
    }

    if (wasMoved) {
      // Velocity-aware snap to nearest 90° project face
      const projected = rotationRef.current + st.velocityX * 140;
      const snapped = Math.round(projected / 90) * 90;
      animateToRotation(snapped, 0.74);
      // Clear moved flag on next tick so accidental trailing click is suppressed
      setTimeout(() => {
        dragStateRef.current.moved = false;
      }, 60);
    }
  };

  // Capture face bounding rect and launch cinematic project world entry
  const launchProjectWorld = useCallback(
    (project, faceIndex, event) => {
      if (dragStateRef.current.moved) {
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        return;
      }

      if (event && event.target.closest('a[target="_blank"]')) {
        return;
      }

      // If visitor clicked a non-front face, rotate it straight toward viewer first
      if (faceIndex !== null && faceIndex !== activeFaceIndex) {
        if (event) {
          event.preventDefault();
          event.stopPropagation();
        }
        rotateToFace(faceIndex);
        return;
      }

      const vpRect = viewportRef.current?.getBoundingClientRect();
      const coverSrc =
        project.images && project.images.length > 0
          ? process.env.PUBLIC_URL + project.images[0].src
          : null;

      // Align tilt flat instantaneously when entering project world
      if (tiltRigRef.current && !prefersReducedMotion) {
        gsap.set(tiltRigRef.current, { rotateX: 0, rotateY: 0 });
      }

      const originRect = vpRect
        ? {
            left: vpRect.left,
            top: vpRect.top,
            width: vpRect.width,
            height: vpRect.height
          }
        : null;

      const usePortal = Boolean(originRect) && !prefersReducedMotion;
      navigateToProject(
        project.id,
        event,
        true,
        usePortal ? { originRect, coverSrc } : null
      );
    },
    [activeFaceIndex, navigateToProject, prefersReducedMotion, rotateToFace]
  );

  // Keyboard navigation for the cube viewport
  const handleCubeKeyDown = (e) => {
    if (e.key === "ArrowRight") {
      e.preventDefault();
      rotateStep(1);
    } else if (e.key === "ArrowLeft") {
      e.preventDefault();
      rotateStep(-1);
    } else if (e.key === "Home") {
      e.preventDefault();
      rotateToFace(0);
    } else if (e.key === "End") {
      e.preventDefault();
      rotateToFace(cubeProjects.length - 1);
    } else if (e.key === "Enter" && e.target === viewportRef.current) {
      e.preventDefault();
      const active = cubeProjects[activeFaceIndex];
      if (active) launchProjectWorld(active.project, activeFaceIndex, null);
    }
  };

  const surroundingInitial =
    isReturningFromProject && !prefersReducedMotion ? { opacity: 0 } : false;
  const surroundingAnimate = { opacity: isExitingHome ? 0 : 1 };
  const surroundingTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : isReturningFromProject
      ? { ...FADE_TRANSITION, delay: 0.14 }
      : { duration: 0.34, ease: [0.22, 1, 0.36, 1] };

  const activeFaceData = cubeProjects[activeFaceIndex] || cubeProjects[0];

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
          <div className="projects-filter-bar" role="group" aria-label="Filter projects">
            {filterOptions.map((opt) => (
              <button
                key={opt.id}
                type="button"
                className={`filter-btn-pill ${filter === opt.id ? "active" : ""}`}
                onClick={() => handleFilterClick(opt.id)}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </motion.div>

        {/* Interactive 3D Project Cube */}
        <motion.div
          className="cube-showcase-root"
          initial={surroundingInitial}
          animate={surroundingAnimate}
          transition={surroundingTransition}
          data-scroll-restore="projects"
        >
          <div ref={stageRowRef} className="cube-stage-row">
            <button
              type="button"
              className={`cube-nav-arrow cube-nav-prev ${isExitingHome ? "is-hidden" : ""}`}
              onClick={() => rotateStep(-1)}
              aria-label="Rotate cube to previous project"
            >
              <FaChevronLeft />
            </button>

            <div
              ref={viewportRef}
              className={`cube-viewport ${isDraggingUI ? "is-dragging" : ""}`}
              tabIndex={0}
              role="region"
              aria-roledescription="3D project cube"
              aria-label={`Interactive 3D project showcase. Active project: ${activeFaceData?.project?.title || ""}`}
              onPointerDown={handlePointerDown}
              onPointerMove={handlePointerMove}
              onPointerUp={finishDrag}
              onPointerCancel={finishDrag}
              onKeyDown={handleCubeKeyDown}
            >
              <div ref={tiltRigRef} className="cube-tilt-rig">
                <div ref={cubeVolumeRef} className="cube-volume">
                  {cubeProjects.map(({ id, faceClass, project }, idx) => {
                    const isActiveFace = idx === activeFaceIndex;
                    const isFilteredOut = !matchesFilter(project, filter);
                    const coverSrc =
                      project.images && project.images.length > 0
                        ? process.env.PUBLIC_URL + project.images[0].src
                        : null;

                    return (
                      <div
                        key={id}
                        className={`cube-face ${faceClass} ${
                          isActiveFace ? "is-active" : "is-inactive"
                        }`}
                        style={{
                          background: getPosterGradient(project.id),
                          "--face-glow": getFaceGlow(project.id),
                          opacity:
                            isExitingHome && activeProjectId !== project.id
                              ? 0
                              : isFilteredOut && !isActiveFace
                                ? 0.35
                                : undefined
                        }}
                        aria-hidden={!isActiveFace}
                      >
                        <div
                          className="streaming-poster-card cube-face-card"
                          onClick={(e) => launchProjectWorld(project, idx, e)}
                        >
                          <div className="poster-top-bar">
                            <span className="poster-episode-tag">{project.episode}</span>
                            <span className="poster-category-tag">{project.category}</span>
                          </div>

                          <div className="cube-face-artwork">
                            {coverSrc ? (
                              <img
                                src={coverSrc}
                                alt={project.title}
                                className="cube-face-img"
                                loading="eager"
                                draggable={false}
                              />
                            ) : (
                              <div className="poster-circuit-pattern" aria-hidden="true" />
                            )}

                            <ProjectMotionIdentity
                              projectId={project.id}
                              active={isActiveFace && !isExitingHome}
                              variant="card"
                              reducedMotion={Boolean(prefersReducedMotion)}
                            />

                            {project.isVercelPublished && (
                              <span className="poster-vercel-badge">
                                <FaGlobe className="vercel-badge-icon" />
                                <span>{project.vercelLabel || "Live on Vercel"}</span>
                              </span>
                            )}
                            <div className="poster-gradient-blend" />
                          </div>

                          <div className="cube-face-content">
                            <h3 className="cube-face-title">{project.title}</h3>
                            <p className="cube-face-desc">{project.tagline}</p>

                            <div className="cube-face-badges">
                              {project.badges.map((badge, bIdx) => (
                                <span key={bIdx} className="poster-badge-chip">
                                  {badge}
                                </span>
                              ))}
                            </div>

                            <div className="cube-face-actions">
                              <Link
                                to={`/project/${project.id}`}
                                className="netflix-btn-red cube-explore-btn"
                                tabIndex={isActiveFace ? 0 : -1}
                                onClick={(e) => launchProjectWorld(project, idx, e)}
                              >
                                <FaPlay className="action-icon" />
                                <span>Explore Project</span>
                              </Link>

                              {project.liveUrl && (
                                <a
                                  href={project.liveUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  className="poster-circle-btn poster-live-btn"
                                  title={`Visit Live Website (${project.liveUrl})`}
                                  aria-label={`Visit ${project.shortTitle} Live Website`}
                                  tabIndex={isActiveFace ? 0 : -1}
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
                                  aria-label={`View ${project.shortTitle} GitHub Repository`}
                                  tabIndex={isActiveFace ? 0 : -1}
                                >
                                  <FaGithub />
                                </a>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    );
                  })}

                  {/* Top Face — Minimal SUCHIT branding */}
                  <div className="cube-face-top" aria-hidden="true">
                    <span className="cube-top-brand">SUCHIT</span>
                  </div>

                  {/* Bottom Face — Dark matte theme surface */}
                  <div className="cube-face-bottom" aria-hidden="true" />
                </div>
              </div>

              <div className="cube-floor-shadow" aria-hidden="true" />
            </div>

            <button
              type="button"
              className={`cube-nav-arrow cube-nav-next ${isExitingHome ? "is-hidden" : ""}`}
              onClick={() => rotateStep(1)}
              aria-label="Rotate cube to next project"
            >
              <FaChevronRight />
            </button>
          </div>

          {/* Animated Position Indicator & Controls */}
          <div className={`cube-controls-footer ${isExitingHome ? "is-hidden" : ""}`}>
            <div className="cube-indicator-track" role="tablist" aria-label="Select project cube face">
              {cubeProjects.map(({ id, label }, idx) => {
                const isActive = idx === activeFaceIndex;
                return (
                  <button
                    key={id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    className={`cube-indicator-btn ${isActive ? "is-active" : ""}`}
                    onClick={() => rotateToFace(idx)}
                  >
                    <span className="cube-indicator-index">0{idx + 1}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </div>

            <div className="cube-indicator-bar" aria-hidden="true">
              <div
                className="cube-indicator-thumb"
                style={{ transform: `translateX(${activeFaceIndex * 100}%)` }}
              />
            </div>

            <p className="cube-drag-hint" aria-hidden="true">
              Drag, swipe or use arrow keys to rotate · 0{activeFaceIndex + 1} / 0{cubeProjects.length}
            </p>
          </div>
        </motion.div>

        {/* Preserves remaining portfolio production(s) outside the 4-face cube */}
        {archiveProjects.length > 0 && (
          <motion.div
            className="cube-archive-strip"
            initial={surroundingInitial}
            animate={surroundingAnimate}
            transition={surroundingTransition}
          >
            <p className="cube-archive-heading">Additional Production</p>
            <div className="cube-archive-grid">
              {archiveProjects.map((project) => (
                <div
                  key={project.id}
                  className="streaming-poster-card cube-archive-card"
                  style={{ background: getPosterGradient(project.id) }}
                  onClick={(e) => navigateToProject(project.id, e, true)}
                >
                  <Link
                    to={`/project/${project.id}`}
                    className="poster-artwork-area poster-artwork-link"
                    aria-label={`Open ${project.title} details`}
                    onClick={(e) => navigateToProject(project.id, e, true)}
                  >
                    {project.images && project.images[0] ? (
                      <img
                        src={process.env.PUBLIC_URL + project.images[0].src}
                        alt={project.title}
                        className="poster-preview-img"
                        loading="lazy"
                      />
                    ) : (
                      <div className="poster-circuit-pattern" aria-hidden="true" />
                    )}
                    <div className="poster-gradient-blend" />
                  </Link>

                  <div className="poster-content-box">
                    <span className="poster-episode-tag">
                      {project.episode} · {project.category}
                    </span>
                    <h3 className="poster-title">{project.title}</h3>
                    <p className="poster-tagline">{project.tagline}</p>
                    <div className="poster-actions-row">
                      <Link
                        to={`/project/${project.id}`}
                        className="netflix-btn-red poster-play-btn"
                        onClick={(e) => navigateToProject(project.id, e, true)}
                      >
                        <FaPlay className="action-icon" />
                        <span>Explore Project</span>
                      </Link>
                      {project.github && (
                        <a
                          href={project.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="poster-circle-btn"
                          aria-label={`View ${project.shortTitle} GitHub Repository`}
                        >
                          <FaGithub />
                        </a>
                      )}
                      <Link
                        to={`/project/${project.id}`}
                        className="poster-circle-btn"
                        aria-label="Detailed Specifications"
                        onClick={(e) => navigateToProject(project.id, e, true)}
                      >
                        <FaInfoCircle />
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </section>
  );
}
