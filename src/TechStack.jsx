import React, { useEffect, useRef, useState } from "react";
import { animate, stagger } from "animejs";
import {
  FaReact,
  FaNodeJs,
  FaPython,
  FaGitAlt,
  FaGithub,
  FaBrain,
  FaLightbulb,
  FaMicrochip,
  FaVial,
  FaSmog
} from "react-icons/fa";
import {
  SiJavascript,
  SiHtml5,
  SiCss,
  SiTailwindcss,
  SiExpress,
  SiMongodb,
  SiMysql,
  SiArduino,
  SiTensorflow,
  SiFlask,
  SiFastapi,
  SiOpencv,
  SiFramer
} from "react-icons/si";
import { VscVscode } from "react-icons/vsc";
import { portfolioData } from "./data/portfolioData";

const prefersReducedMotionNow = () => {
  if (typeof window === "undefined" || !window.matchMedia) return false;
  try {
    return Boolean(window.matchMedia("(prefers-reduced-motion: reduce)").matches);
  } catch (e) {
    return false;
  }
};

export default function TechStack() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [inView, setInView] = useState(false);
  const [filterChanged, setFilterChanged] = useState(false);
  const sectionRef = useRef(null);
  const shelvesRef = useRef(null);

  // Observe when Skills section enters the viewport to trigger Anime.js wave
  useEffect(() => {
    const section = sectionRef.current;
    if (!section || typeof IntersectionObserver === "undefined") {
      setInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setInView(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  // Anime.js: staggered domino-wave entrance on scroll & radial center-out reveal on filter switch
  useEffect(() => {
    if (prefersReducedMotionNow()) return;
    if (!inView && !filterChanged) return;

    const container = shelvesRef.current;
    if (!container) return;

    const shelves = container.querySelectorAll(".skill-category-shelf");
    const cards = container.querySelectorAll(".skill-item-card");
    const lines = container.querySelectorAll(".category-shelf-accent-line");
    const running = [];

    if (shelves.length) {
      running.push(
        animate(shelves, {
          opacity: [0.35, 1],
          translateY: [22, 0],
          duration: 460,
          delay: stagger(70),
          ease: "outCubic"
        })
      );
    }

    if (lines.length) {
      running.push(
        animate(lines, {
          scaleX: [0, 1],
          duration: 620,
          delay: stagger(80),
          ease: "outExpo"
        })
      );
    }

    if (cards.length) {
      running.push(
        animate(cards, {
          opacity: [0, 1],
          translateY: [filterChanged ? 20 : 28, 0],
          scale: [filterChanged ? 0.86 : 0.92, 1],
          delay: stagger(filterChanged ? 34 : 38, {
            from: filterChanged ? "center" : "first"
          }),
          duration: filterChanged ? 500 : 560,
          ease: "outBack(1.35)"
        })
      );
    }

    return () => {
      running.forEach((anim) => {
        if (anim && typeof anim.cancel === "function") {
          anim.cancel();
        }
      });
    };
  }, [activeCategory, inView, filterChanged]);

  // Anime.js: tactile elastic icon pop when hovering an individual skill card
  const handleCardHover = (e) => {
    if (prefersReducedMotionNow()) return;
    const iconBox = e.currentTarget.querySelector(".skill-icon-box");
    if (!iconBox) return;

    animate(iconBox, {
      scale: [1, 1.24, 1.08],
      rotate: [0, -10, 4, 0],
      duration: 520,
      ease: "outElastic(1, 0.55)"
    });
  };

  const handleCategorySelect = (categoryId) => {
    if (categoryId === activeCategory) return;
    setFilterChanged(true);
    setActiveCategory(categoryId);
  };

  const getTechIcon = (iconName) => {
    switch (iconName) {
      case "FaReact":
        return <FaReact className="skill-icon color-react" />;
      case "SiJavascript":
        return <SiJavascript className="skill-icon color-js" />;
      case "SiHtml5":
        return <SiHtml5 className="skill-icon color-html" />;
      case "SiCss":
      case "SiCss3":
        return <SiCss className="skill-icon color-css" />;
      case "SiTailwindcss":
        return <SiTailwindcss className="skill-icon color-tailwind" />;
      case "SiFramer":
        return <SiFramer className="skill-icon color-framer" />;
      case "FaNodeJs":
        return <FaNodeJs className="skill-icon color-node" />;
      case "SiExpress":
        return <SiExpress className="skill-icon color-express" />;
      case "SiFlask":
        return <SiFlask className="skill-icon color-flask" />;
      case "SiFastapi":
        return <SiFastapi className="skill-icon color-fastapi" />;
      case "SiMongodb":
        return <SiMongodb className="skill-icon color-mongo" />;
      case "SiMysql":
      case "FaDatabase":
        return <SiMysql className="skill-icon color-sql" />;
      case "FaPython":
        return <FaPython className="skill-icon color-python" />;
      case "SiTensorflow":
        return <SiTensorflow className="skill-icon color-tf" />;
      case "FaBrain":
        return <FaBrain className="skill-icon color-ai" />;
      case "SiOpencv":
        return <SiOpencv className="skill-icon color-cv" />;
      case "FaLightbulb":
        return <FaLightbulb className="skill-icon color-prompt" />;
      case "FaMicrochip":
        return <FaMicrochip className="skill-icon color-chip" />;
      case "SiArduino":
        return <SiArduino className="skill-icon color-arduino" />;
      case "FaVial":
        return <FaVial className="skill-icon color-sensor" />;
      case "FaSmog":
        return <FaSmog className="skill-icon color-sensor" />;
      case "FaGitAlt":
        return <FaGitAlt className="skill-icon color-git" />;
      case "FaGithub":
        return <FaGithub className="skill-icon color-github" />;
      case "VscVscode":
      case "SiVisualstudiocode":
      default:
        return <VscVscode className="skill-icon color-vscode" />;
    }
  };

  const categories = portfolioData.skills.categories;
  const filteredCategories =
    activeCategory === "all"
      ? categories
      : categories.filter((c) => c.id === activeCategory);

  return (
    <section
      id="skills"
      ref={sectionRef}
      className="tech-stack-netflix-section"
      aria-labelledby="skills-heading"
    >
      <div className="section-container">
        <div className="skills-header-row">
          <div>
            <h2 id="skills-heading" className="section-shelf-heading">
              MY SKILLS
            </h2>
            <p className="skills-shelf-subtitle">
              PRODUCTION STACKS & EMBEDDED SYSTEM DOMAINS
            </p>
          </div>

          {/* Filter Pills */}
          <div className="skills-filter-pills" role="tablist">
            <button
              type="button"
              className={`filter-pill-btn ${activeCategory === "all" ? "active" : ""}`}
              onClick={() => handleCategorySelect("all")}
              role="tab"
              aria-selected={activeCategory === "all"}
            >
              All Domains
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className={`filter-pill-btn ${activeCategory === cat.id ? "active" : ""}`}
                onClick={() => handleCategorySelect(cat.id)}
                role="tab"
                aria-selected={activeCategory === cat.id}
              >
                {cat.title
                  .replace(" Development", "")
                  .replace(" & Storage", "")
                  .replace(" & Machine Learning", "")}
              </button>
            ))}
          </div>
        </div>

        {/* Categories Shelves — Anime.js staggered wave & center-out filter transitions */}
        <div className="skills-shelves-container" ref={shelvesRef}>
          {filteredCategories.map((category) => (
            <div key={category.id} className="skill-category-shelf">
              <div className="category-shelf-header">
                <h3 className="category-shelf-title">{category.title}</h3>
                <span className="category-shelf-count">{category.items.length} Technologies</span>
                <span className="category-shelf-accent-line" aria-hidden="true" />
              </div>

              <div className="skill-cards-grid">
                {category.items.map((skill, sIdx) => (
                  <div
                    key={`${category.id}-${skill.name}-${sIdx}`}
                    className="skill-item-card"
                    onMouseEnter={handleCardHover}
                  >
                    <div className="skill-icon-box">{getTechIcon(skill.icon)}</div>
                    <div className="skill-info-box">
                      <div className="skill-name-row">
                        <span className="skill-name">{skill.name}</span>
                        <span className="skill-level-badge">{skill.level}</span>
                      </div>
                      <p className="skill-desc-text">{skill.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
