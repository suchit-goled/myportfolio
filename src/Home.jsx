import React, { useState, useEffect, useLayoutEffect, useRef } from "react";
import { useLocation } from "react-router-dom";
import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import { FaUserTie, FaCode, FaFlask, FaUsers } from "react-icons/fa";
import Navbar from "./Navbar";
import Hero from "./Hero";
import ContinueExploring from "./ContinueExploring";
import TopMoments from "./TopMoments";
import MyJourney from "./MyJourney";
import Projects from "./Projects";
import TechStack from "./TechStack";
import FullStory from "./FullStory";
import Contact from "./Contact";
import Footer from "./Footer";
import ProfileSelection from "./ProfileSelection";
import { portfolioData } from "./data/portfolioData";
import {
  useProjectTransition,
  setInstantWindowScroll,
  FADE_TRANSITION
} from "./ProjectTransitionContext";

const ROLE_THEME_PALETTE = {
  red: { primary: "#e50914", glow: "rgba(229, 9, 20, 0.52)", surface: "#1c0709" },
  cyan: { primary: "#00d2ff", glow: "rgba(0, 210, 255, 0.48)", surface: "#061922" },
  teal: { primary: "#2dd4bf", glow: "rgba(45, 212, 191, 0.48)", surface: "#061e1b" },
  purple: { primary: "#c084fc", glow: "rgba(192, 132, 252, 0.48)", surface: "#170b26" }
};

function getDiveIcon(icon) {
  switch (icon) {
    case "user":
      return <FaUserTie />;
    case "code":
      return <FaCode />;
    case "flask":
      return <FaFlask />;
    case "users":
    default:
      return <FaUsers />;
  }
}

function RoleDiveOverlay({ transition }) {
  const { profile, rect } = transition;
  const palette = ROLE_THEME_PALETTE[profile.theme] || ROLE_THEME_PALETTE.red;

  const vw = typeof window !== "undefined" ? window.innerWidth || 1280 : 1280;
  const vh = typeof window !== "undefined" ? window.innerHeight || 720 : 720;

  const startWidth = rect?.width || 220;
  const startHeight = rect?.height || 260;
  const startLeft = rect ? rect.left : (vw - startWidth) / 2;
  const startTop = rect ? rect.top : (vh - startHeight) / 2;

  const startCenterX = startLeft + startWidth / 2;
  const startCenterY = startTop + startHeight / 2;
  const deltaX = vw / 2 - startCenterX;
  const deltaY = vh / 2 - startCenterY;

  return (
    <motion.div
      className="role-dive-overlay"
      aria-hidden="true"
      initial={{ opacity: 1 }}
      animate={{ opacity: 0 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.68, delay: 0.16, ease: [0.22, 1, 0.36, 1] }}
      style={{
        "--dive-primary": palette.primary,
        "--dive-glow": palette.glow,
        "--dive-surface": palette.surface
      }}
    >
      {/* Dimmed backdrop that opens like an iris */}
      <motion.div
        className="role-dive-backdrop"
        initial={{ opacity: 0.94 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 0.62, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      />

      {/* Expanding radial energy ring from the clicked card */}
      <motion.div
        className="role-dive-shockwave"
        style={{
          left: startCenterX - 110,
          top: startCenterY - 110
        }}
        initial={{ scale: 0.35, opacity: 0.95 }}
        animate={{ scale: 8.5, opacity: 0 }}
        transition={{ duration: 0.66, ease: [0.16, 1, 0.3, 1] }}
      />

      {/* Portal clone of the clicked role card zooming past the camera */}
      <motion.div
        className="role-dive-portal-card"
        style={{
          left: startLeft,
          top: startTop,
          width: startWidth,
          height: startHeight
        }}
        initial={{ x: 0, y: 0, scale: 1, opacity: 1, rotateX: 0 }}
        animate={{ x: deltaX, y: deltaY, scale: 5.8, opacity: 0, rotateX: 8 }}
        transition={{ duration: 0.64, ease: [0.22, 1, 0.36, 1] }}
      >
        <div className="role-dive-portal-icon">{getDiveIcon(profile.icon)}</div>
        <span className="role-dive-portal-title">{profile.title}</span>
      </motion.div>

      {/* Subtle contextual entry badge */}
      <motion.div
        className="role-dive-caption"
        initial={{ opacity: 0, scale: 0.88, y: 12 }}
        animate={{ opacity: [0, 1, 1, 0], scale: [0.88, 1, 1.04, 1.1], y: [12, 0, -4, -10] }}
        transition={{ duration: 0.66, times: [0, 0.2, 0.65, 1], ease: "easeOut" }}
      >
        <span className="role-dive-caption-dot" />
        <span>Entering {profile.title} View</span>
      </motion.div>
    </motion.div>
  );
}

export default function Home() {
  const location = useLocation();
  const isPresent = useIsPresent();
  const prefersReducedMotion = useReducedMotion();
  const diveTimerRef = useRef(null);
  const {
    selectedProfileId,
    updateSelectedProfileId,
    transitionMode,
    setTransitionMode,
    snapshotRef,
    updateLiveHomeScroll
  } = useProjectTransition();

  const [currentProfile, setCurrentProfile] = useState(() => {
    return selectedProfileId
      ? portfolioData.profiles.find((p) => p.id === selectedProfileId) || null
      : null;
  });
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [hasChosenProfile, setHasChosenProfile] = useState(() => {
    return Boolean(
      selectedProfileId && portfolioData.profiles.some((p) => p.id === selectedProfileId)
    );
  });
  const [diveTransition, setDiveTransition] = useState(null);

  useEffect(() => {
    return () => {
      if (diveTimerRef.current) {
        clearTimeout(diveTimerRef.current);
      }
    };
  }, []);

  useEffect(() => {
    if (selectedProfileId) {
      const found = portfolioData.profiles.find((p) => p.id === selectedProfileId);
      if (found) {
        setCurrentProfile(found);
        setHasChosenProfile(true);
      }
    }
  }, [selectedProfileId]);

  useEffect(() => {
    if (transitionMode === "reverse" && isPresent) {
      const timer = setTimeout(() => {
        setTransitionMode("none");
      }, 480);
      return () => clearTimeout(timer);
    }
  }, [transitionMode, isPresent, setTransitionMode]);

  useLayoutEffect(() => {
    if (!hasChosenProfile || !isPresent) return;

    const snap = snapshotRef.current;

    if (location.hash) {
      const targetId = location.hash.replace("#", "");
      const el = document.getElementById(targetId);
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
      return;
    }

    if (snap.scrollToProjectsOnReturn) {
      snap.scrollToProjectsOnReturn = false;
      const projectsEl = document.getElementById("projects");
      if (projectsEl) {
        projectsEl.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }
      return;
    }

    if (snap.hasSavedHome) {
      const targetY = snap.scrollY || 0;
      const horizontalScrolls = snap.horizontalScrolls || {};

      const applyRestore = () => {
        setInstantWindowScroll(targetY);
        const tracks = document.querySelectorAll("[data-scroll-restore]");
        tracks.forEach((el) => {
          const key = el.getAttribute("data-scroll-restore");
          if (key && typeof horizontalScrolls[key] === "number") {
            el.scrollLeft = horizontalScrolls[key];
          }
        });
      };

      applyRestore();
      if (typeof requestAnimationFrame === "function") {
        requestAnimationFrame(applyRestore);
      }
    }
  }, [hasChosenProfile, isPresent, location.hash, prefersReducedMotion, snapshotRef]);

  useEffect(() => {
    if (!hasChosenProfile || !isPresent || transitionMode !== "none") return;

    const onScroll = () => updateLiveHomeScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [hasChosenProfile, isPresent, transitionMode, updateLiveHomeScroll]);

  const handleSelectProfile = (profile, originRect = null) => {
    setCurrentProfile(profile);
    setHasChosenProfile(true);
    setProfileModalOpen(false);
    updateSelectedProfileId(profile.id);

    if (!prefersReducedMotion) {
      if (diveTimerRef.current) {
        clearTimeout(diveTimerRef.current);
      }
      setDiveTransition({
        profile,
        rect: originRect,
        key: `${profile.id}-${Date.now()}`
      });
      diveTimerRef.current = setTimeout(() => {
        setDiveTransition(null);
      }, 860);
    }

    // Smooth jump to profile's target section after portal dive opens
    if (profile.jumpTo && profile.jumpTo !== "home") {
      setTimeout(() => {
        const el = document.getElementById(profile.jumpTo);
        if (el) el.scrollIntoView({ behavior: prefersReducedMotion ? "auto" : "smooth" });
      }, prefersReducedMotion ? 100 : 480);
    }
  };

  // If user hasn't chosen a profile yet, show Profile Selection Screen (WHO'S WATCHING?)
  if (!hasChosenProfile) {
    return (
      <ProfileSelection
        onSelectProfile={handleSelectProfile}
        initialProfile="recruiter"
      />
    );
  }

  const isReturningFromProject = isPresent && transitionMode === "reverse";
  const isExitingHome = !isPresent;
  const isDivingIntoRole = Boolean(diveTransition) && !prefersReducedMotion;

  const wrapperStyle = isExitingHome
    ? {
        position: "fixed",
        top: `-${snapshotRef.current.scrollY || 0}px`,
        left: 0,
        right: 0,
        width: "100%",
        zIndex: 10,
        pointerEvents: "none"
      }
    : isReturningFromProject
      ? { position: "relative", zIndex: 20 }
      : undefined;

  const surroundingInitial = isDivingIntoRole
    ? { opacity: 0, scale: 0.93, y: 26 }
    : isReturningFromProject && !prefersReducedMotion
      ? { opacity: 0 }
      : false;
  const surroundingAnimate = {
    opacity: isExitingHome ? 0 : 1,
    scale: 1,
    y: 0
  };
  const surroundingTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : isDivingIntoRole
      ? { duration: 0.6, delay: 0.14, ease: [0.16, 1, 0.3, 1] }
      : isReturningFromProject
        ? { ...FADE_TRANSITION, delay: 0.08 }
        : { duration: 0.34, ease: [0.22, 1, 0.36, 1] };

  const navInitial = isDivingIntoRole ? { opacity: 0, y: -20 } : surroundingInitial;
  const navAnimate = { opacity: isExitingHome ? 0 : 1, y: 0 };

  return (
    <div
      className={`netflix-portfolio-wrapper ${
        isReturningFromProject || isExitingHome ? "home-transition-active" : ""
      } ${isDivingIntoRole ? "home-role-diving" : ""}`}
      style={wrapperStyle}
    >
      {/* Framer Motion dive-into role portal overlay */}
      <AnimatePresence>
        {diveTransition && (
          <RoleDiveOverlay key={diveTransition.key} transition={diveTransition} />
        )}
      </AnimatePresence>

      <motion.div
        initial={navInitial}
        animate={navAnimate}
        transition={surroundingTransition}
      >
        <Navbar
          currentProfile={currentProfile}
          onOpenProfileModal={() => setProfileModalOpen(true)}
        />
      </motion.div>

      <main id="main-content">
        <motion.div
          key={`hero-context-${diveTransition ? diveTransition.key : "steady"}`}
          initial={surroundingInitial}
          animate={surroundingAnimate}
          transition={surroundingTransition}
        >
          <Hero currentProfile={currentProfile} />
          <ContinueExploring />
          <TopMoments />
          <MyJourney />
        </motion.div>

        <Projects
          isExitingHome={isExitingHome}
          isReturningFromProject={isReturningFromProject}
        />

        <motion.div
          key={`lower-context-${diveTransition ? diveTransition.key : "steady"}`}
          initial={surroundingInitial}
          animate={surroundingAnimate}
          transition={
            isDivingIntoRole
              ? { duration: 0.62, delay: 0.22, ease: [0.16, 1, 0.3, 1] }
              : surroundingTransition
          }
        >
          <TechStack />
          <FullStory />
          <Contact />
        </motion.div>
      </main>

      <motion.div
        initial={surroundingInitial}
        animate={surroundingAnimate}
        transition={surroundingTransition}
      >
        <Footer />
      </motion.div>

      {/* Switch Profile Modal */}
      {profileModalOpen && (
        <ProfileSelection
          onSelectProfile={handleSelectProfile}
          onClose={() => setProfileModalOpen(false)}
          initialProfile={currentProfile?.id || "recruiter"}
        />
      )}
    </div>
  );
}
