import React, { useState, useEffect, useLayoutEffect } from "react";
import { useLocation } from "react-router-dom";
import { motion, useIsPresent, useReducedMotion } from "framer-motion";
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

export default function Home() {
  const location = useLocation();
  const isPresent = useIsPresent();
  const prefersReducedMotion = useReducedMotion();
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

  const handleSelectProfile = (profile) => {
    setCurrentProfile(profile);
    setHasChosenProfile(true);
    setProfileModalOpen(false);
    updateSelectedProfileId(profile.id);

    // Smooth jump to profile's target section if specified and not 'everyone'
    if (profile.jumpTo && profile.jumpTo !== "home") {
      setTimeout(() => {
        const el = document.getElementById(profile.jumpTo);
        if (el) el.scrollIntoView({ behavior: "smooth" });
      }, 300);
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

  const surroundingInitial =
    isReturningFromProject && !prefersReducedMotion ? { opacity: 0 } : false;
  const surroundingAnimate = { opacity: isExitingHome ? 0 : 1 };
  const surroundingTransition = prefersReducedMotion
    ? { duration: 0.01 }
    : isReturningFromProject
      ? { ...FADE_TRANSITION, delay: 0.08 }
      : { duration: 0.34, ease: [0.22, 1, 0.36, 1] };

  return (
    <div
      className={`netflix-portfolio-wrapper ${
        isReturningFromProject || isExitingHome ? "home-transition-active" : ""
      }`}
      style={wrapperStyle}
    >
      <motion.div
        initial={surroundingInitial}
        animate={surroundingAnimate}
        transition={surroundingTransition}
      >
        <Navbar
          currentProfile={currentProfile}
          onOpenProfileModal={() => setProfileModalOpen(true)}
        />
      </motion.div>

      <main id="main-content">
        <motion.div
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
          initial={surroundingInitial}
          animate={surroundingAnimate}
          transition={surroundingTransition}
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
