import React, { useEffect, useRef, useState, useCallback } from "react";
import { motion } from "framer-motion";
import "./Skills.css";

const SKILLS = [
  // Programming Languages
  { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
  { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
  { name: "Java", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/java/java-original.svg" },
  { name: "Python", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/python/python-original.svg" },
  { name: "C", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/c/c-original.svg" },

  // Frontend
  { name: "HTML5", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/html5/html5-original.svg" },
  { name: "CSS3", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/css3/css3-original.svg" },
  { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
  { name: "TailwindCSS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/tailwindcss/tailwindcss-original.svg" },

  // Backend
  { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
  { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },

  // Database
  { name: "MongoDB", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mongodb/mongodb-original.svg" },
  { name: "MySQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/mysql/mysql-original.svg" },

  // DevOps & Tools
  { name: "Git", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/git/git-original.svg" },
  { name: "GitHub", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/github/github-original.svg" },
  { name: "Docker (Learning)", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
  { name: "GitHub Actions (CI/CD)", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/githubactions/githubactions-original.svg" },

  // AI / ML
  { name: "Scikit-Learn", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/scikitlearn/scikitlearn-original.svg" },

  // Tools
  { name: "Postman", logo: "https://www.vectorlogo.zone/logos/getpostman/getpostman-icon.svg" },
  { name: "VS Code", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/vscode/vscode-original.svg" },
];

const ROWS = [
  [
    { title: "Programming Languages", items: ["Python", "C", "Java"] },
    { title: "Frontend Technologies", items: ["HTML", "CSS", "JavaScript", "TailwindCSS"] },
    { title: "Backend Technologies", items: ["Node.js", "Express"] },
    { title: "Databases & Tools", items: ["MySQL", "MongoDB", "Git"] },
  ],
  [
    {
      title: "Frameworks & Libraries",
      items: [
        "React",
        "Next.js",
        "GSAP (Animations)",
        "Framer Motion (React animations)",
        "Three.js (3D graphics)",
      ],
    },
    {
      title: "Core Concepts",
      items: [
        "Data Structures & Algorithms",
        "Full Stack Development",
        "RESTful APIs",
        "CI/CD Basics",
        "Containerization with Docker",
      ],
    },
    {
      title: "Soft Skills",
      items: ["Teamwork", "Problem Solving", "Creativity", "Adaptability", "Communication"],
    },
  ],
];

// Deterministic pseudo-random offset in [-1, 1] so bubbles look organic without jumping on resize
function seededOffset(index, seed) {
  const x = Math.sin(index * 12.9898 + seed * 78.233) * 43758.5453;
  return (x - Math.floor(x)) * 2 - 1;
}

function computeBubbleLayout(stageWidth, count) {
  const padX = stageWidth < 480 ? 10 : stageWidth < 880 ? 20 : 28;
  const padY = stageWidth < 480 ? 14 : stageWidth < 880 ? 24 : 32;

  let cols;
  let minGap;
  let maxSize;
  let rowGapExtra;

  if (stageWidth < 400) {
    cols = 3;
    minGap = 10;
    maxSize = 98;
    rowGapExtra = 12;
  } else if (stageWidth < 580) {
    cols = 4;
    minGap = 12;
    maxSize = 96;
    rowGapExtra = 14;
  } else if (stageWidth < 880) {
    cols = 5;
    minGap = 20;
    maxSize = 106;
    rowGapExtra = 22;
  } else if (stageWidth < 1100) {
    cols = 6;
    minGap = 24;
    maxSize = 110;
    rowGapExtra = 28;
  } else {
    cols = 7;
    minGap = 28;
    maxSize = 112;
    rowGapExtra = 38;
  }

  const innerW = Math.max(200, stageWidth - padX * 2);
  const cellW = innerW / cols;
  const size = Math.max(70, Math.min(maxSize, Math.floor(cellW - minGap)));
  const rows = Math.ceil(count / cols);
  const cellH = size + Math.max(minGap, rowGapExtra);

  // Subtle organic vertical wave on tablet/desktop where extra space exists
  const waveAmp = stageWidth >= 580 ? 10 : 0;
  const stageHeight = Math.round(padY * 2 + rows * cellH + waveAmp * 2);

  // Scale icon & label proportionally to bubble diameter
  const iconSize = Math.round(size * 0.34);
  const fontSize = Math.max(9, Math.min(12.5, size * 0.105));

  const slackX = Math.max(0, cellW - size - 6);
  const slackY = Math.max(0, cellH - size - 6);

  // Max organic static jitter and animation drift stay strictly inside cell bounds
  const jitterX = slackX * (stageWidth >= 580 ? 0.24 : 0.08);
  const jitterY = slackY * (stageWidth >= 580 ? 0.24 : 0.1);
  const driftX = Math.min(14, Math.max(3, slackX * 0.26));
  const driftY = Math.min(14, Math.max(3.5, slackY * 0.26));

  const positions = Array.from({ length: count }, (_, i) => {
    const row = Math.floor(i / cols);
    const col = i % cols;
    const itemsInRow = row === rows - 1 ? count - row * cols : cols;
    const rowOffset = ((cols - itemsInRow) * cellW) / 2;

    const baseX = padX + rowOffset + col * cellW + (cellW - size) / 2;
    const baseY = padY + waveAmp + row * cellH + (cellH - size) / 2;

    const waveY = stageWidth >= 580 ? Math.sin(col * 1.4 + row * 0.9) * (waveAmp * 0.6) : 0;
    const rawX = baseX + seededOffset(i, 1) * jitterX;
    const rawY = baseY + waveY + seededOffset(i, 2) * jitterY;

    // Clamp so bubble + drift never exits the stage boundary
    const minX = padX + driftX;
    const maxX = Math.max(minX, stageWidth - padX - size - driftX);
    const minY = padY + driftY;
    const maxY = Math.max(minY, stageHeight - padY - size - driftY);

    return {
      x: Math.min(maxX, Math.max(minX, rawX)),
      y: Math.min(maxY, Math.max(minY, rawY)),
      dx: (seededOffset(i, 3) >= 0 ? 1 : -1) * driftX * (0.65 + 0.35 * Math.abs(seededOffset(i, 4))),
      dy: (seededOffset(i, 5) >= 0 ? 1 : -1) * driftY * (0.65 + 0.35 * Math.abs(seededOffset(i, 6))),
      duration: 4200 + Math.abs(seededOffset(i, 7)) * 2600,
    };
  });

  return { size, iconSize, fontSize, stageHeight, positions };
}

export default function Skills() {
  const stageRef = useRef(null);
  const animationsRef = useRef([]);
  const [layout, setLayout] = useState(() => computeBubbleLayout(960, SKILLS.length));

  const updateLayout = useCallback((width) => {
    if (!width || width <= 0) return;
    setLayout(computeBubbleLayout(width, SKILLS.length));
  }, []);

  // Measure actual stage width and adapt smoothly on resize / orientation change
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    updateLayout(stage.clientWidth);

    const observer = new ResizeObserver((entries) => {
      for (const entry of entries) {
        updateLayout(entry.contentRect.width);
      }
    });
    observer.observe(stage);

    return () => observer.disconnect();
  }, [updateLayout]);

  // Apply gentle bounded floating animation to each bubble wrapper (separate from Framer Motion's transform)
  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    animationsRef.current.forEach((anim) => anim.cancel());
    animationsRef.current = [];

    const wrappers = Array.from(stage.querySelectorAll(".skill-bubble-float"));
    const nextAnimations = wrappers.map((wrapper, i) => {
      const pos = layout.positions[i];
      if (!pos) return null;
      return wrapper.animate(
        [
          { transform: "translate3d(0px, 0px, 0)" },
          { transform: `translate3d(${pos.dx.toFixed(1)}px, ${pos.dy.toFixed(1)}px, 0)` },
        ],
        {
          duration: pos.duration,
          direction: "alternate",
          iterations: Infinity,
          easing: "ease-in-out",
        }
      );
    }).filter(Boolean);

    animationsRef.current = nextAnimations;

    return () => {
      nextAnimations.forEach((anim) => anim.cancel());
    };
  }, [layout]);

  return (
    <section className="skills-container" id="skills">
      {/* Header */}
      <motion.div
        className="skills-header"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <h2 className="skills-title">My Skills</h2>
        <div className="skills-underline" />
        <p className="skills-subtitle">
          ✨ Technical expertise blended with creativity — explore my core competencies below.
        </p>
      </motion.div>

      {/* Responsive Floating Orbs */}
      <motion.div
        className="skills-stage"
        ref={stageRef}
        initial={{ opacity: 0, scale: 0.96 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        style={{ height: `${layout.stageHeight}px` }}
      >
        {SKILLS.map((s, i) => {
          const pos = layout.positions[i] || { x: 0, y: 0 };
          return (
            <div
              key={s.name}
              className="skill-bubble-float"
              style={{
                width: `${layout.size}px`,
                height: `${layout.size}px`,
                left: `${pos.x}px`,
                top: `${pos.y}px`,
              }}
            >
              <motion.div
                className="skill-circle"
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: i * 0.04, duration: 0.5, ease: "easeOut" }}
                whileHover={{
                  scale: 1.18,
                  boxShadow: "0 0 28px 6px rgba(0, 255, 255, 0.5)",
                  background: "rgba(0, 255, 255, 0.14)",
                }}
              >
                <motion.img
                  src={s.logo}
                  alt={s.name}
                  style={{
                    width: `${layout.iconSize}px`,
                    height: `${layout.iconSize}px`,
                  }}
                  whileHover={{
                    filter: "drop-shadow(0 0 12px rgba(0,255,255,0.9)) brightness(1.4)",
                    rotate: [0, 6, -6, 0],
                    transition: { duration: 0.45 },
                  }}
                />
                <span
                  className="skill-circle-label"
                  style={{ fontSize: `${layout.fontSize}px` }}
                >
                  {s.name}
                </span>
              </motion.div>
            </div>
          );
        })}
      </motion.div>

      {/* Skills Table (Text Section) */}
      <div className="skills-table">
        {ROWS.map((row, rowIndex) => (
          <div key={rowIndex} className="skills-row">
            {row.map((col, colIndex) => (
              <motion.div
                key={col.title}
                className="skill-box"
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                whileHover={{ scale: 1.03 }}
                transition={{
                  duration: 0.5,
                  delay: (rowIndex + colIndex) * 0.08,
                }}
              >
                <h3>{col.title}</h3>
                <ul>
                  {col.items.map((item, i) => (
                    <motion.li key={i} whileHover={{ x: 5, color: "#00ffc8" }}>
                      {item}
                    </motion.li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        ))}
      </div>
    </section>
  );
}
