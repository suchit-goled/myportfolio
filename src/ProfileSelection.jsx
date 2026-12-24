import React, { useRef, useState } from "react";
import { animated, useSpring, config, to } from "@react-spring/web";
import { portfolioData } from "./data/portfolioData";
import { FaUserTie, FaCode, FaFlask, FaUsers, FaCheck } from "react-icons/fa";

const prefersReducedMotionNow = () => {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  try {
    return Boolean(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) {
    return false;
  }
};

function getProfileIcon(icon) {
  switch (icon) {
    case "user":
      return <FaUserTie className="profile-card-icon" />;
    case "code":
      return <FaCode className="profile-card-icon" />;
    case "flask":
      return <FaFlask className="profile-card-icon" />;
    case "users":
    default:
      return <FaUsers className="profile-card-icon" />;
  }
}

function RoleCard({
  profile,
  isSelected,
  isHovered,
  hasAnyHover,
  isDiving,
  index,
  cardRef,
  onHoverStart,
  onHoverEnd,
  onClickCard
}) {
  const reduced = prefersReducedMotionNow();

  // React Spring: 3D tilt, magnetic lift, scale & sibling focus dimming
  const [cardSpring, cardApi] = useSpring(() => ({
    rx: 0,
    ry: 0,
    y: 0,
    scale: isSelected ? 1.02 : 1,
    opacity: 1,
    from: reduced ? undefined : { opacity: 0, y: 26, scale: 0.94 },
    delay: reduced ? 0 : 80 + index * 70,
    config: { mass: 1, tension: 260, friction: 20 }
  }));

  // React Spring: avatar icon bounce & playful tilt on hover
  const [avatarSpring, avatarApi] = useSpring(() => ({
    scale: 1,
    y: 0,
    rotate: 0,
    config: config.wobbly
  }));

  // Keep selected / sibling dimming synced smoothly
  React.useEffect(() => {
    if (isDiving) {
      cardApi.start({
        rx: 0,
        ry: 0,
        y: isSelected ? -6 : 12,
        scale: isSelected ? 1.08 : 0.92,
        opacity: isSelected ? 1 : 0.25,
        config: { mass: 0.9, tension: 320, friction: 26 }
      });
      return;
    }

    if (!isHovered) {
      cardApi.start({
        rx: 0,
        ry: 0,
        y: 0,
        scale: hasAnyHover ? 0.96 : isSelected ? 1.02 : 1,
        opacity: hasAnyHover ? 0.72 : 1,
        config: { mass: 1, tension: 240, friction: 22 }
      });
      avatarApi.start({
        scale: isSelected ? 1.06 : 1,
        y: 0,
        rotate: 0
      });
    }
  }, [isHovered, hasAnyHover, isSelected, isDiving, cardApi, avatarApi]);

  const handleMouseEnter = () => {
    onHoverStart(profile.id);
    if (reduced) return;

    cardApi.start({
      y: -12,
      scale: 1.06,
      opacity: 1,
      config: { mass: 0.85, tension: 320, friction: 19 }
    });
    avatarApi.start({
      scale: 1.18,
      y: -4,
      rotate: -4
    });
  };

  const handleMouseMove = (e) => {
    if (reduced || !cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    if (!rect.width || !rect.height) return;

    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const nx = px - 0.5;
    const ny = py - 0.5;

    cardRef.current.style.setProperty("--mx", `${(px * 100).toFixed(1)}%`);
    cardRef.current.style.setProperty("--my", `${(py * 100).toFixed(1)}%`);

    cardApi.start({
      rx: -ny * 14,
      ry: nx * 16,
      y: -12,
      scale: 1.06,
      config: { mass: 0.6, tension: 380, friction: 26 }
    });
  };

  const handleMouseLeave = () => {
    onHoverEnd();
    if (cardRef.current) {
      cardRef.current.style.setProperty("--mx", "50%");
      cardRef.current.style.setProperty("--my", "50%");
    }
    cardApi.start({
      rx: 0,
      ry: 0,
      y: 0,
      scale: isSelected ? 1.02 : 1,
      opacity: 1,
      config: { mass: 1, tension: 240, friction: 22 }
    });
    avatarApi.start({
      scale: isSelected ? 1.06 : 1,
      y: 0,
      rotate: 0
    });
  };

  const transformStyle = reduced
    ? undefined
    : to([cardSpring.rx, cardSpring.ry, cardSpring.y, cardSpring.scale], (rx, ry, y, s) =>
        `perspective(920px) rotateX(${rx}deg) rotateY(${ry}deg) translateY(${y}px) scale(${s})`
      );

  const avatarTransform = reduced
    ? undefined
    : to([avatarSpring.scale, avatarSpring.y, avatarSpring.rotate], (s, y, r) =>
        `translateY(${y}px) scale(${s}) rotate(${r}deg)`
      );

  return (
    <animated.button
      ref={cardRef}
      type="button"
      className={`profile-card profile-${profile.theme} ${isSelected ? "selected" : ""} ${
        isHovered ? "is-hovered" : ""
      }`}
      style={{
        transform: transformStyle,
        opacity: reduced ? 1 : cardSpring.opacity
      }}
      onMouseEnter={handleMouseEnter}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      onFocus={() => onHoverStart(profile.id)}
      onBlur={onHoverEnd}
      onClick={() => onClickCard(profile, cardRef.current)}
      aria-pressed={isSelected}
    >
      <span className="profile-card-sheen" aria-hidden="true" />
      <span className="profile-card-ring" aria-hidden="true" />

      {isSelected && (
        <div className="profile-checkmark" aria-hidden="true">
          <FaCheck />
        </div>
      )}

      <animated.div
        className={`profile-avatar-box theme-${profile.theme}`}
        style={{ transform: avatarTransform }}
      >
        {getProfileIcon(profile.icon)}
      </animated.div>

      <h3 className="profile-title">{profile.title}</h3>
      <p className="profile-subtitle">{profile.subtitle}</p>
      <span className="profile-pill">{profile.pill}</span>
      <span className="profile-enter-hint" aria-hidden="true">
        Dive in →
      </span>
    </animated.button>
  );
}

export default function ProfileSelection({ onSelectProfile, onClose, initialProfile = "recruiter" }) {
  const [selected, setSelected] = useState(initialProfile);
  const [hoveredId, setHoveredId] = useState(null);
  const [divingId, setDivingId] = useState(null);
  const cardRefs = useRef({});
  const reduced = prefersReducedMotionNow();

  const overlaySpring = useSpring({
    from: reduced ? { opacity: 1 } : { opacity: 0 },
    to: { opacity: 1 },
    config: { duration: 280 }
  });

  const headingSpring = useSpring({
    from: reduced ? { opacity: 1, y: 0 } : { opacity: 0, y: -18 },
    to: { opacity: 1, y: 0 },
    config: config.gentle
  });

  const getRectSnapshot = (el) => {
    if (!el || typeof el.getBoundingClientRect !== "function") return null;
    const r = el.getBoundingClientRect();
    if (!r || (!r.width && !r.height)) return null;
    return {
      left: r.left,
      top: r.top,
      width: r.width,
      height: r.height
    };
  };

  const triggerDive = (profile, el) => {
    setSelected(profile.id);
    setDivingId(profile.id);
    const originRect = getRectSnapshot(el || cardRefs.current[profile.id]);
    if (typeof onSelectProfile === "function") {
      onSelectProfile(profile, originRect);
    }
  };

  const handleContinue = () => {
    const chosen = portfolioData.profiles.find((p) => p.id === selected) || portfolioData.profiles[0];
    triggerDive(chosen, cardRefs.current[chosen.id]);
  };

  const handleSkip = () => {
    const defaultProfile =
      portfolioData.profiles.find((p) => p.id === "everyone") || portfolioData.profiles[3];
    triggerDive(defaultProfile, null);
  };

  return (
    <animated.div
      className="profile-selection-overlay"
      style={overlaySpring}
      role="dialog"
      aria-modal="true"
      aria-labelledby="whos-watching-title"
    >
      <div className="profile-selection-container">
        {/* Brand Header */}
        <animated.div
          className="profile-brand"
          style={
            reduced
              ? undefined
              : {
                  opacity: headingSpring.opacity,
                  transform: headingSpring.y.to((y) => `translateY(${y}px)`)
                }
          }
        >
          <span className="brand-netflix-lead">SUCHIT</span>
        </animated.div>

        {/* Heading */}
        <animated.h1
          id="whos-watching-title"
          className="whos-watching-heading"
          style={
            reduced
              ? undefined
              : {
                  opacity: headingSpring.opacity,
                  transform: headingSpring.y.to((y) => `translateY(${y * 0.7}px)`)
                }
          }
        >
          WHO'S WATCHING?
        </animated.h1>

        {/* Profile Cards Grid — React Spring 3D hover + direct click dive-in */}
        <div className="profile-grid">
          {portfolioData.profiles.map((profile, idx) => (
            <RoleCard
              key={profile.id}
              profile={profile}
              index={idx}
              isSelected={selected === profile.id}
              isHovered={hoveredId === profile.id}
              hasAnyHover={Boolean(hoveredId)}
              isDiving={Boolean(divingId)}
              cardRef={(node) => {
                cardRefs.current[profile.id] = node;
              }}
              onHoverStart={(id) => setHoveredId(id)}
              onHoverEnd={() => setHoveredId(null)}
              onClickCard={(prof, el) => triggerDive(prof, el)}
            />
          ))}
        </div>

        {/* Actions */}
        <div className="profile-actions">
          <button type="button" className="netflix-btn-red profile-continue-btn" onClick={handleContinue}>
            <span>Continue</span>
            <span className="btn-arrow" aria-hidden="true">→</span>
          </button>

          <button type="button" className="profile-skip-link" onClick={handleSkip}>
            Skip and Explore Directly
          </button>
        </div>

        {/* Close button if triggered from navbar switch */}
        {onClose && (
          <button
            type="button"
            className="profile-modal-close"
            onClick={onClose}
            aria-label="Close Profile Switcher"
          >
            ✕
          </button>
        )}
      </div>

      {/* Netflix Cinematic Curved Red Swoop at the bottom */}
      <div className="netflix-cinematic-arc" aria-hidden="true" />
    </animated.div>
  );
}
