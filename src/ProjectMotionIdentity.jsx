import React, { useEffect, useRef } from "react";
import { animate } from "animejs";

/**
 * Subtle, project-specific motion identity overlays rendered inside both
 * the active 3D cube face and the ProjectDetail hero banner.
 * Zero fabricated data; purely atmospheric visual language tailored per build.
 */
export default function ProjectMotionIdentity({ projectId, active = true, variant = "card", reducedMotion = false }) {
  const svgRef = useRef(null);

  useEffect(() => {
    if (!active || reducedMotion || !svgRef.current) return;

    const anims = [];

    if (projectId === "ai-smart-bandage") {
      const pulsePaths = svgRef.current.querySelectorAll(".pmi-ecg-path");
      if (pulsePaths.length > 0) {
        anims.push(
          animate(pulsePaths, {
            strokeDashoffset: [220, 0],
            opacity: [0.35, 0.92, 0.35],
            duration: 2400,
            ease: "inOutSine",
            loop: true
          })
        );
      }
    }

    if (projectId === "pharma-crm") {
      const flowLines = svgRef.current.querySelectorAll(".pmi-data-flow");
      if (flowLines.length > 0) {
        anims.push(
          animate(flowLines, {
            strokeDashoffset: [80, 0],
            duration: 1800,
            ease: "linear",
            loop: true
          })
        );
      }
      const nodes = svgRef.current.querySelectorAll(".pmi-data-node");
      if (nodes.length > 0) {
        anims.push(
          animate(nodes, {
            scale: [1, 1.38, 1],
            opacity: [0.45, 1, 0.45],
            duration: 1600,
            ease: "inOutQuad",
            loop: true
          })
        );
      }
    }

    return () => {
      anims.forEach((a) => {
        if (a && typeof a.pause === "function") a.pause();
      });
    };
  }, [projectId, active, reducedMotion]);

  if (!active || reducedMotion) return null;

  const isHero = variant === "hero";

  switch (projectId) {
    case "electronova":
      return (
        <div
          className={`pmi-layer pmi-electronova ${isHero ? "pmi-hero" : ""}`}
          aria-hidden="true"
        >
          <span className="pmi-store-sheen" />
          <span className="pmi-store-corner pmi-tl" />
          <span className="pmi-store-corner pmi-tr" />
          <span className="pmi-store-corner pmi-bl" />
          <span className="pmi-store-corner pmi-br" />
        </div>
      );

    case "pharma-crm":
      return (
        <div
          className={`pmi-layer pmi-pharma ${isHero ? "pmi-hero" : ""}`}
          aria-hidden="true"
        >
          <svg
            ref={svgRef}
            className="pmi-svg"
            viewBox="0 0 320 120"
            preserveAspectRatio="none"
          >
            <path
              className="pmi-data-flow"
              d="M 10 88 C 70 88, 90 36, 155 46 C 215 55, 240 26, 310 28"
              fill="none"
              stroke="rgba(192,132,252,0.58)"
              strokeWidth="1.4"
              strokeDasharray="10 10"
            />
            <path
              className="pmi-data-flow"
              d="M 18 104 C 95 104, 130 68, 200 74 C 245 78, 275 50, 312 50"
              fill="none"
              stroke="rgba(168,85,247,0.34)"
              strokeWidth="1"
              strokeDasharray="6 8"
            />
            <circle className="pmi-data-node" cx="155" cy="46" r="3" fill="#c084fc" style={{ transformOrigin: "155px 46px" }} />
            <circle className="pmi-data-node" cx="200" cy="74" r="2.6" fill="#e9d5ff" style={{ transformOrigin: "200px 74px" }} />
            <circle className="pmi-data-node" cx="310" cy="28" r="3" fill="#c084fc" style={{ transformOrigin: "310px 28px" }} />
          </svg>
        </div>
      );

    case "product-catalog":
      return (
        <div
          className={`pmi-layer pmi-catalog ${isHero ? "pmi-hero" : ""}`}
          aria-hidden="true"
        >
          <span className="pmi-scan-line" />
          <span className="pmi-reticle pmi-tl" />
          <span className="pmi-reticle pmi-tr" />
          <span className="pmi-reticle pmi-bl" />
          <span className="pmi-reticle pmi-br" />
        </div>
      );

    case "ai-smart-bandage":
      return (
        <div
          className={`pmi-layer pmi-bandage ${isHero ? "pmi-hero" : ""}`}
          aria-hidden="true"
        >
          <span className="pmi-bio-ring" />
          <svg
            ref={svgRef}
            className="pmi-svg pmi-ecg-svg"
            viewBox="0 0 320 80"
            preserveAspectRatio="none"
          >
            <path
              className="pmi-ecg-path"
              d="M0 44 H76 L88 44 L98 20 L108 66 L118 12 L128 54 L138 44 H206 L216 44 L224 30 L234 52 L242 44 H320"
              fill="none"
              stroke="rgba(229,9,20,0.72)"
              strokeWidth="1.6"
              strokeLinecap="round"
              strokeLinejoin="round"
              strokeDasharray="220"
            />
          </svg>
        </div>
      );

    default:
      return null;
  }
}
