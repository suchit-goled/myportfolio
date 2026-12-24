import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { useProjectTransition } from "./ProjectTransitionContext";

function getProjectGlow(id) {
  switch (id) {
    case "ai-smart-bandage":
      return "rgba(229, 9, 20, 0.42)";
    case "pharma-crm":
      return "rgba(168, 85, 247, 0.42)";
    case "product-catalog":
      return "rgba(245, 158, 11, 0.42)";
    case "electronova":
    default:
      return "rgba(16, 185, 129, 0.42)";
  }
}

/**
 * GSAP-owned cinematic portal overlay executing:
 * - Forward: Stage 1 (Focus) -> Stage 2 (Zoom into fullscreen hero) -> crossfade into ProjectDetail
 * - Reverse: Shrink hero banner smoothly back into the originating 3D cube face rect
 */
export default function ProjectWorldPortal() {
  const { portalState, clearPortalState, snapshotRef } = useProjectTransition();
  const rootRef = useRef(null);
  const backdropRef = useRef(null);
  const frameRef = useRef(null);
  const imgRef = useRef(null);

  useEffect(() => {
    if (!portalState) return;
    if (typeof window === "undefined") {
      clearPortalState();
      return;
    }

    const reduced =
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      clearPortalState();
      return;
    }

    const frame = frameRef.current;
    const backdrop = backdropRef.current;
    const img = imgRef.current;
    if (!frame || !backdrop) {
      clearPortalState();
      return;
    }

    const vw = window.innerWidth || 1280;
    const vh = window.innerHeight || 720;
    const fromRect = portalState.originRect || {
      left: vw / 2 - 210,
      top: vh / 2 - 190,
      width: 420,
      height: 380
    };

    const tl = gsap.timeline({
      onComplete: () => {
        clearPortalState();
      }
    });

    if (portalState.direction === "forward") {
      gsap.set(frame, {
        left: fromRect.left,
        top: fromRect.top,
        width: fromRect.width,
        height: fromRect.height,
        borderRadius: 12,
        opacity: 1,
        scale: 1
      });
      gsap.set(backdrop, { opacity: 0 });
      if (img) gsap.set(img, { scale: 1 });

      // Stage 1 — Focus (dim surrounding website & elevate selected face)
      tl.to(
        backdrop,
        {
          opacity: 1,
          duration: 0.24,
          ease: "power2.out"
        },
        0
      )
        .to(
          frame,
          {
            scale: 1.045,
            duration: 0.24,
            ease: "power2.out"
          },
          0
        )
        // Stage 2 — Cinematic zoom into fullscreen project world
        .to(
          frame,
          {
            left: 0,
            top: 0,
            width: vw,
            height: vh,
            scale: 1,
            borderRadius: 0,
            duration: 0.52,
            ease: "power3.inOut"
          },
          0.2
        );

      if (img) {
        tl.to(
          img,
          {
            scale: 1.06,
            duration: 0.52,
            ease: "power3.inOut"
          },
          0.2
        );
      }

      // Seamless crossfade into already-mounted ProjectDetail hero banner
      tl.to(
        frame,
        {
          opacity: 0,
          duration: 0.28,
          ease: "power2.out"
        },
        0.64
      ).to(
        backdrop,
        {
          opacity: 0,
          duration: 0.26,
          ease: "power2.out"
        },
        0.64
      );
    } else {
      // Reverse cinematic exit: shrink hero back into originating cube face
      const targetRect = snapshotRef.current.cubeFaceRect || {
        left: Math.max(20, (vw - 440) / 2),
        top: Math.max(90, (vh - 420) / 2),
        width: Math.min(440, vw - 44),
        height: 420
      };

      const startRect = portalState.originRect || {
        left: 0,
        top: 0,
        width: vw,
        height: vh
      };

      gsap.set(frame, {
        left: startRect.left,
        top: startRect.top,
        width: startRect.width,
        height: startRect.height,
        borderRadius: 16,
        opacity: 1,
        scale: 1
      });
      gsap.set(backdrop, { opacity: 0.92 });
      if (img) gsap.set(img, { scale: 1.04 });

      tl.to(
        frame,
        {
          left: targetRect.left,
          top: targetRect.top,
          width: targetRect.width,
          height: targetRect.height,
          borderRadius: 10,
          duration: 0.62,
          ease: "power3.inOut"
        },
        0.04
      );

      if (img) {
        tl.to(
          img,
          {
            scale: 1,
            duration: 0.62,
            ease: "power3.inOut"
          },
          0.04
        );
      }

      tl.to(
        backdrop,
        {
          opacity: 0,
          duration: 0.36,
          ease: "power2.out"
        },
        0.34
      ).to(
        frame,
        {
          opacity: 0,
          duration: 0.24,
          ease: "power2.out"
        },
        0.54
      );
    }

    return () => {
      tl.kill();
    };
  }, [portalState, clearPortalState, snapshotRef]);

  if (!portalState) return null;

  return (
    <div
      ref={rootRef}
      className="world-portal-root"
      aria-hidden="true"
      style={{ "--portal-glow": getProjectGlow(portalState.projectId) }}
    >
      <div ref={backdropRef} className="world-portal-backdrop" />
      <div ref={frameRef} className="world-portal-frame">
        {portalState.coverSrc && (
          <img
            ref={imgRef}
            src={portalState.coverSrc}
            alt=""
            className="world-portal-img"
          />
        )}
        <div className="world-portal-vignette" />
      </div>
    </div>
  );
}
