import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import { Analytics } from "@vercel/analytics/react";
import { AnimatePresence, LayoutGroup, MotionConfig } from "framer-motion";
import Home from "./Home";
import Certificates from "./Certificates";
import GitHubStats from "./GitHubStats";
import ProjectDetail from "./ProjectDetail";
import NotFound from "./NotFound";
import { ProjectTransitionProvider } from "./ProjectTransitionContext";
import ProjectWorldPortal from "./ProjectWorldPortal";
import "./App.css";

function AnimatedRoutes() {
  const location = useLocation();

  return (
    <LayoutGroup>
      <AnimatePresence initial={false}>
        <Routes location={location} key={location.pathname}>
          <Route path="/" element={<Home />} />
          <Route path="/certificates" element={<Certificates />} />
          <Route path="/github" element={<GitHubStats />} />
          <Route path="/project/:projectId" element={<ProjectDetail />} />
          <Route path="/project/ai-smart-bandage" element={<ProjectDetail explicitId="ai-smart-bandage" />} />
          <Route path="/project/electronova" element={<ProjectDetail explicitId="electronova" />} />
          <Route path="/project/product-catalog" element={<ProjectDetail explicitId="product-catalog" />} />
          <Route path="/project/smart-inhaler" element={<ProjectDetail explicitId="smart-inhaler" />} />
          <Route path="/project/pharma-crm" element={<ProjectDetail explicitId="pharma-crm" />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </AnimatePresence>
    </LayoutGroup>
  );
}

function App() {
  const [hasPointer, setHasPointer] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;

    try {
      const mediaQuery = window.matchMedia("(pointer: fine)");
      if (!mediaQuery) return;

      setHasPointer(Boolean(mediaQuery.matches));

      const handlePointerChange = (e) => setHasPointer(Boolean(e?.matches));

      if (typeof mediaQuery.addEventListener === "function") {
        mediaQuery.addEventListener("change", handlePointerChange);
      } else if (typeof mediaQuery.addListener === "function") {
        mediaQuery.addListener(handlePointerChange);
      }

      const cursor = document.getElementById("cursor-dot");
      if (!cursor) {
        return () => {
          if (typeof mediaQuery.removeEventListener === "function") {
            mediaQuery.removeEventListener("change", handlePointerChange);
          } else if (typeof mediaQuery.removeListener === "function") {
            mediaQuery.removeListener(handlePointerChange);
          }
        };
      }

      const moveCursor = (e) => {
        cursor.style.transform = `translate(${e.clientX}px, ${e.clientY}px)`;
      };

      window.addEventListener("mousemove", moveCursor, { passive: true });

      return () => {
        window.removeEventListener("mousemove", moveCursor);
        if (typeof mediaQuery.removeEventListener === "function") {
          mediaQuery.removeEventListener("change", handlePointerChange);
        } else if (typeof mediaQuery.removeListener === "function") {
          mediaQuery.removeListener(handlePointerChange);
        }
      };
    } catch (err) {
      // Graceful fallback for non-browser or test environments
    }
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      {hasPointer && <div id="cursor-dot" aria-hidden="true"></div>}
      <BrowserRouter>
        <ProjectTransitionProvider>
          <ProjectWorldPortal />
          <AnimatedRoutes />
        </ProjectTransitionProvider>
      </BrowserRouter>
      <Analytics />
    </MotionConfig>
  );
}

export default App;
