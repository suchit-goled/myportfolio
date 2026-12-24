import React, { createContext, useContext, useRef, useState, useCallback, useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";

const STORAGE_KEY = "suchit_portfolio_nav_state";
const PROFILE_STORAGE_KEY = "suchit_netflix_profile";

export const SHARED_LAYOUT_TRANSITION = {
  type: "spring",
  stiffness: 275,
  damping: 30,
  mass: 0.85
};

export const FADE_TRANSITION = {
  duration: 0.38,
  ease: [0.22, 1, 0.36, 1]
};

export function setInstantWindowScroll(y) {
  if (typeof window === "undefined" || typeof document === "undefined") return;
  try {
    const html = document.documentElement;
    const prevBehavior = html.style.scrollBehavior;
    html.style.scrollBehavior = "auto";
    window.scrollTo(0, y);
    html.style.scrollBehavior = prevBehavior;
  } catch (e) {
    // Fallback for test environments
  }
}

function readPersistedNavState() {
  try {
    if (typeof sessionStorage === "undefined") return null;
    const raw = sessionStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (e) {
    return null;
  }
}

function writePersistedNavState(state) {
  try {
    if (typeof sessionStorage === "undefined") return;
    sessionStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch (e) {
    // Ignore storage errors in private browsing
  }
}

function readInitialProfileId() {
  try {
    if (typeof localStorage === "undefined") return null;
    return localStorage.getItem(PROFILE_STORAGE_KEY);
  } catch (e) {
    return null;
  }
}

const ProjectTransitionContext = createContext(null);

export function ProjectTransitionProvider({ children }) {
  const navigate = useNavigate();
  const location = useLocation();

  const persisted = readPersistedNavState();

  const [selectedProfileId, setSelectedProfileId] = useState(() => readInitialProfileId());
  const [projectFilter, setProjectFilter] = useState(() => persisted?.projectFilter || "all");
  const [activeProjectId, setActiveProjectId] = useState(() => persisted?.activeProjectId || null);
  const [transitionMode, setTransitionModeState] = useState("none"); // "none" | "forward" | "reverse"
  const [portalState, setPortalStateRaw] = useState(null);
  const portalActiveRef = useRef(false);

  const setPortalState = useCallback((next) => {
    portalActiveRef.current = Boolean(next);
    setPortalStateRaw(next);
  }, []);

  const pathnameRef = useRef(location.pathname);
  pathnameRef.current = location.pathname;
  const transitionModeRef = useRef("none");

  const setTransitionMode = useCallback((mode) => {
    transitionModeRef.current = mode;
    setTransitionModeState(mode);
  }, []);

  const clearPortalState = useCallback(() => {
    setPortalState(null);
  }, [setPortalState]);

  const snapshotRef = useRef({
    scrollY: typeof persisted?.scrollY === "number" ? persisted.scrollY : 0,
    horizontalScrolls: persisted?.horizontalScrolls || {},
    detailScrollY: 0,
    hasSavedHome: Boolean(persisted?.hasSavedHome),
    cameFromCard: false,
    scrollToProjectsOnReturn: false,
    projectFilter: persisted?.projectFilter || "all",
    activeProjectId: persisted?.activeProjectId || null,
    cubeRotationY: typeof persisted?.cubeRotationY === "number" ? persisted.cubeRotationY : 0,
    cubeFaceIndex: typeof persisted?.cubeFaceIndex === "number" ? persisted.cubeFaceIndex : 0,
    cubeFaceRect: null,
    lastCoverSrc: null
  });

  const persistSnapshot = useCallback(() => {
    writePersistedNavState({
      scrollY: snapshotRef.current.scrollY,
      horizontalScrolls: snapshotRef.current.horizontalScrolls,
      hasSavedHome: snapshotRef.current.hasSavedHome,
      projectFilter: snapshotRef.current.projectFilter,
      activeProjectId: snapshotRef.current.activeProjectId,
      cubeRotationY: snapshotRef.current.cubeRotationY,
      cubeFaceIndex: snapshotRef.current.cubeFaceIndex
    });
  }, []);

  const updateCubeState = useCallback(
    (rotationY, faceIndex) => {
      snapshotRef.current.cubeRotationY = rotationY;
      snapshotRef.current.cubeFaceIndex = faceIndex;
      persistSnapshot();
    },
    [persistSnapshot]
  );

  const lastNavigationRef = useRef({ path: "", time: 0 });

  const isDuplicateNavigation = useCallback((targetPath) => {
    const now = Date.now();
    if (
      lastNavigationRef.current.path === targetPath &&
      now - lastNavigationRef.current.time < 600
    ) {
      return true;
    }
    lastNavigationRef.current = { path: targetPath, time: now };
    return false;
  }, []);

  // Keep projectFilter synced in snapshot + sessionStorage
  const updateProjectFilter = useCallback((nextFilter) => {
    setProjectFilter(nextFilter);
    snapshotRef.current.projectFilter = nextFilter;
    writePersistedNavState({
      scrollY: snapshotRef.current.scrollY,
      horizontalScrolls: snapshotRef.current.horizontalScrolls,
      hasSavedHome: snapshotRef.current.hasSavedHome,
      projectFilter: nextFilter,
      activeProjectId: snapshotRef.current.activeProjectId
    });
  }, []);

  const updateSelectedProfileId = useCallback((profileId) => {
    setSelectedProfileId(profileId);
    try {
      if (typeof localStorage !== "undefined") {
        localStorage.setItem(PROFILE_STORAGE_KEY, profileId);
      }
    } catch (e) {
      // Fallback for private browsing
    }
  }, []);

  const captureHorizontalScrolls = useCallback(() => {
    if (typeof document === "undefined") return {};
    const map = {};
    const tracks = document.querySelectorAll("[data-scroll-restore]");
    tracks.forEach((el) => {
      const key = el.getAttribute("data-scroll-restore");
      if (key) {
        map[key] = el.scrollLeft || 0;
      }
    });
    return map;
  }, []);

  const captureHomeSnapshot = useCallback(
    (projectId, fromCard = true) => {
      const currentY =
        typeof window !== "undefined" ? window.scrollY || window.pageYOffset || 0 : 0;
      const horizontalScrolls = captureHorizontalScrolls();

      snapshotRef.current.scrollY = currentY;
      snapshotRef.current.horizontalScrolls = horizontalScrolls;
      snapshotRef.current.hasSavedHome = true;
      snapshotRef.current.cameFromCard = fromCard;
      snapshotRef.current.scrollToProjectsOnReturn = false;
      snapshotRef.current.activeProjectId = projectId || snapshotRef.current.activeProjectId;

      if (projectId) {
        setActiveProjectId(projectId);
      }

      writePersistedNavState({
        scrollY: currentY,
        horizontalScrolls,
        hasSavedHome: true,
        projectFilter: snapshotRef.current.projectFilter,
        activeProjectId: snapshotRef.current.activeProjectId,
        cubeRotationY: snapshotRef.current.cubeRotationY,
        cubeFaceIndex: snapshotRef.current.cubeFaceIndex
      });
    },
    [captureHorizontalScrolls]
  );

  const updateLiveHomeScroll = useCallback(() => {
    if (typeof window === "undefined") return;
    if (pathnameRef.current !== "/" || transitionModeRef.current !== "none") {
      return;
    }
    const currentY = window.scrollY || window.pageYOffset || 0;
    const horizontalScrolls = captureHorizontalScrolls();
    snapshotRef.current.scrollY = currentY;
    snapshotRef.current.horizontalScrolls = horizontalScrolls;
    snapshotRef.current.hasSavedHome = true;
  }, [captureHorizontalScrolls]);

  const updateLiveDetailScroll = useCallback(() => {
    if (typeof window === "undefined") return;
    snapshotRef.current.detailScrollY = window.scrollY || window.pageYOffset || 0;
  }, []);

  const navigateToProject = useCallback(
    (projectId, event, fromCard = true, portalOptions = null) => {
      if (event) {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          return;
        }
        event.preventDefault();
        event.stopPropagation();
      }

      const targetPath = `/project/${projectId}`;
      if (location.pathname === targetPath || isDuplicateNavigation(targetPath)) {
        return;
      }

      captureHomeSnapshot(projectId, fromCard);

      if (portalOptions?.originRect) {
        snapshotRef.current.cubeFaceRect = portalOptions.originRect;
        snapshotRef.current.lastCoverSrc = portalOptions.coverSrc || null;
        setPortalState({
          direction: "forward",
          projectId,
          originRect: portalOptions.originRect,
          coverSrc: portalOptions.coverSrc || null,
          key: `fwd-${projectId}-${Date.now()}`
        });
      }

      setTransitionMode("forward");
      navigate(targetPath);
    },
    [captureHomeSnapshot, isDuplicateNavigation, location.pathname, navigate, setTransitionMode, setPortalState]
  );

  const navigateBackToHome = useCallback(
    (projectId, portalOptions = null) => {
      if (location.pathname === "/" || isDuplicateNavigation("/")) {
        return;
      }

      snapshotRef.current.detailScrollY =
        typeof window !== "undefined" ? window.scrollY || window.pageYOffset || 0 : 0;

      if (projectId) {
        snapshotRef.current.activeProjectId = projectId;
        setActiveProjectId(projectId);
      }

      if (snapshotRef.current.hasSavedHome) {
        snapshotRef.current.scrollToProjectsOnReturn = false;
      } else {
        snapshotRef.current.scrollToProjectsOnReturn = true;
      }

      if (portalOptions?.originRect || snapshotRef.current.cubeFaceRect) {
        setPortalState({
          direction: "reverse",
          projectId: projectId || snapshotRef.current.activeProjectId,
          originRect: portalOptions?.originRect || null,
          coverSrc: portalOptions?.coverSrc || snapshotRef.current.lastCoverSrc || null,
          key: `rev-${projectId || "home"}-${Date.now()}`
        });
      }

      setTransitionMode("reverse");
      navigate("/");
    },
    [isDuplicateNavigation, location.pathname, navigate, setTransitionMode, setPortalState]
  );

  // Prevent browser native POP scroll restoration from fighting custom restore
  useEffect(() => {
    if (typeof window === "undefined" || !window.history || !("scrollRestoration" in window.history)) {
      return;
    }
    const prev = window.history.scrollRestoration;
    window.history.scrollRestoration = "manual";
    return () => {
      window.history.scrollRestoration = prev;
    };
  }, []);

  // Detect browser POP navigation between / and /project/:id
  const prevPathRef = useRef(location.pathname);
  if (prevPathRef.current !== location.pathname) {
    if (prevPathRef.current.startsWith("/project/") && location.pathname === "/") {
      transitionModeRef.current = "reverse";
    } else if (prevPathRef.current === "/" && location.pathname.startsWith("/project/")) {
      transitionModeRef.current = "forward";
    }
  }
  useEffect(() => {
    const prev = prevPathRef.current;
    const curr = location.pathname;
    if (prev !== curr) {
      if (prev.startsWith("/project/") && curr === "/") {
        if (!portalActiveRef.current) {
          const reduced =
            typeof window !== "undefined" &&
            window.matchMedia &&
            window.matchMedia("(prefers-reduced-motion: reduce)").matches;
          if (!reduced && snapshotRef.current.cubeFaceRect) {
            const idFromPrev = prev.replace("/project/", "");
            const heroEl =
              typeof document !== "undefined"
                ? document.querySelector(`[data-project-hero="${idFromPrev}"]`)
                : null;
            const hr = heroEl?.getBoundingClientRect();
            const originRect = hr
              ? { left: hr.left, top: hr.top, width: hr.width, height: hr.height }
              : null;
            setPortalState({
              direction: "reverse",
              projectId: idFromPrev || snapshotRef.current.activeProjectId,
              originRect,
              coverSrc: snapshotRef.current.lastCoverSrc || null,
              key: `pop-rev-${idFromPrev}-${Date.now()}`
            });
          }
        }
        setTransitionMode("reverse");
      } else if (prev === "/" && curr.startsWith("/project/")) {
        const idFromPath = curr.replace("/project/", "");
        if (idFromPath) {
          snapshotRef.current.activeProjectId = idFromPath;
          setActiveProjectId(idFromPath);
        }
        setTransitionMode("forward");
      } else {
        setTransitionMode("none");
      }
      prevPathRef.current = curr;
    }
  }, [location.pathname, setTransitionMode, setPortalState]);

  const value = {
    selectedProfileId,
    updateSelectedProfileId,
    projectFilter,
    updateProjectFilter,
    activeProjectId,
    transitionMode,
    setTransitionMode,
    portalState,
    clearPortalState,
    updateCubeState,
    snapshotRef,
    captureHomeSnapshot,
    updateLiveHomeScroll,
    updateLiveDetailScroll,
    navigateToProject,
    navigateBackToHome
  };

  return (
    <ProjectTransitionContext.Provider value={value}>
      {children}
    </ProjectTransitionContext.Provider>
  );
}

export function useProjectTransition() {
  const ctx = useContext(ProjectTransitionContext);
  const navigate = useNavigate();

  if (ctx) return ctx;

  // Safe fallback for isolated component tests rendered outside App
  return {
    selectedProfileId: readInitialProfileId(),
    updateSelectedProfileId: () => {},
    projectFilter: "all",
    updateProjectFilter: () => {},
    activeProjectId: null,
    transitionMode: "none",
    setTransitionMode: () => {},
    portalState: null,
    clearPortalState: () => {},
    updateCubeState: () => {},
    snapshotRef: {
      current: {
        scrollY: 0,
        horizontalScrolls: {},
        detailScrollY: 0,
        hasSavedHome: false,
        cameFromCard: false,
        scrollToProjectsOnReturn: false,
        cubeRotationY: 0,
        cubeFaceIndex: 0,
        cubeFaceRect: null,
        lastCoverSrc: null
      }
    },
    captureHomeSnapshot: () => {},
    updateLiveHomeScroll: () => {},
    updateLiveDetailScroll: () => {},
    navigateToProject: (projectId) => navigate(`/project/${projectId}`),
    navigateBackToHome: () => navigate("/#projects")
  };
}
