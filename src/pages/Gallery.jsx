import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight, X, ExternalLink, Award, Calendar, Building2, Users, Trophy, Wrench } from "lucide-react";
import "../CSS/Gallery.css";

const IMAGES = {

  projects: [
  {
  id: 1,
  caption:
    "🚀 AI Career Coach – A smart platform that helps users build resumes, generate AI cover letters, and prepare for interviews with personalized career insights.",
  photos: ["/gallery/inteli.png", "/gallery/inteli1.png", "/gallery/inteli2.png", "/gallery/inteli3.png"],
  },
    
  {
  id: 3,
  caption:
    "💻 Realtime Code Editor – A collaborative coding platform where multiple users can write and edit code simultaneously with real-time synchronization.",
  photos: ["/gallery/code1.png", "/gallery/code2.png"],
},

  ],
  achievements: [
    {
      id: 1,
      caption: "Solved 1000+ LeetCode questions in future🏆!",
      photos: ["/gallery/leetcode.jpg"],
      fullFrame: true,
      note: {
        heading: '"Consistency is the key."',
        quote:
          "The journey doesn't end at 600+ problems. Every day is another opportunity to learn, solve, and become better.",
        motto: "Still Learning • Still Coding • Still Growing",
        author: "— Yogesh Prajapati",
      },
    },
    {
      id: 2,
      caption: "Technical Lead at AIMT Enigma Club 🤖",
      photos: ["/gallery/techlead.png"],
      leadership: {
        title: "Technical Leadership & Community Impact",
        role: "Technical Lead & Co-Founder – Enigma Technical Club",
        institute: "Ambalika Institute of Management & Technology",
        summary:
          "As a Technical Lead and Co-Founder, I actively contributed to building a technical community by organizing hackathons, technical workshops, coding activities, and innovation-driven events.",
        stat: "50+ Students Engaged",
        statSub: "in technical activities and learning sessions.",
        highlights: [
          { icon: "trophy", text: "Organized and coordinated hackathons and technical competitions." },
          { icon: "wrench", text: "Conducted technical workshops and hands-on learning activities." },
        ],
      },
    },
    {
      id: 4,
      caption: "Software Developer at TechWizi 💼",
      photos: ["/gallery/techwizi.png"],
      freelance: {
        title: "Software Developer at TechWizi",
        position: "Software Development | Freelance",
        paragraphs: [
          {
            before: "Currently collaborating with TechWizi as a ",
            highlight: "Freelance Software Developer",
            after:
              ", working on real-world client projects and contributing to the development of modern web applications and custom software solutions.",
          },
          {
            text: "Involved in frontend development, backend functionality, API integration, responsive UI development, debugging, and delivering software solutions based on client requirements.",
          },
        ],
        tech: [
          "React.js",
          "Next.js",
          "Node.js",
          "Express.js",
          "JavaScript",
          "TypeScript",
          "MongoDB",
          "MERN Stack",
        ],
      },
    },
    {
      id: 3,
      type: "internship",
      company: "DVertex Info System Pvt. Ltd.",
      position: "Full Stack Developer Intern",
      duration: "13 June 2026 – 13 December 2026",
      totalDuration: "6 Months",
      heading: "6 Months of Industry Experience",
      summary:
        "Successfully completed a six-month internship at DVertex Info System Pvt. Ltd., contributing to real-world software development and the Safai Mitra SaaS project.",
      experience: [
        "React.js and JavaScript development.",
        "Node.js and Express.js backend development.",
        "Responsive UI, dashboards and form development.",
        "RESTful APIs and database integration.",
        "Application debugging, testing and performance reliability.",
        "Git, GitHub and collaborative team development.",
        "Real-world SaaS application development.",
      ],
      photos: ["/gallery/dvertex-certificate.png"],
      pdfUrl: "/gallery/dvertex-certificate.pdf",
    },
  ],
    personal: [
    {
      id: 1,
      caption: "College by day, developer by passion. 🚀",
      photos: ["/gallery/tl.jpg", "/gallery/yogesh.jpg"],
    },
    {
      id: 2,
      caption:
        "Exploring a new state to refresh my mind 🌄 Inspiration hits differently on the road.",
      photos: ["/gallery/yp.jpg", "/gallery/yogu.jpg"],
    },
  ],
};

// ✨ Animation Variants
const pageVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      when: "beforeChildren",
      staggerChildren: 0.2,
      duration: 0.8,
      ease: "easeOut",
    },
  },
};

const childVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

// ✨ Tab Switching Animations
const tabContentVariants = {
  hidden: { opacity: 0, y: 30, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.5, ease: "easeOut" },
  },
  exit: { opacity: 0, y: -30, scale: 0.98, transition: { duration: 0.4 } },
};

export default function Gallery() {
  const [tab, setTab] = useState("achievements");
  const [zoom, setZoom] = useState({ img: null, post: null, index: 0 });

  const openZoom = (post, index) =>
    setZoom({ img: post.photos[index], post, index });

  const closeZoom = () => setZoom({ img: null, post: null, index: 0 });

  const nextImage = () => {
    if (!zoom.post) return;
    const nextIndex = (zoom.index + 1) % zoom.post.photos.length;
    setZoom({ ...zoom, img: zoom.post.photos[nextIndex], index: nextIndex });
  };

  const prevImage = () => {
    if (!zoom.post) return;
    const prevIndex =
      (zoom.index - 1 + zoom.post.photos.length) % zoom.post.photos.length;
    setZoom({ ...zoom, img: zoom.post.photos[prevIndex], index: prevIndex });
  };

  return (
    <motion.section
      className="gallery-container"
      variants={pageVariants}
      initial="hidden"
      animate="visible"
      exit="hidden"
    >
      {/* 🌟 Title */}
      <motion.h2 className="gallery-title" variants={childVariants}>
        Gallery
      </motion.h2>

      {/* 🧭 Tabs */}
      <motion.div className="tab-buttons" variants={childVariants}>
        {["achievements", "projects", "personal"].map((type) => (
          <motion.button
            key={type}
            className={`tab ${tab === type ? "active" : ""}`}
            onClick={() => setTab(type)}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
          >
            {type.charAt(0).toUpperCase() + type.slice(1)}
          </motion.button>
        ))}
      </motion.div>

      {/* 🖼️ Posts with Animation on Tab Switch */}
      <AnimatePresence mode="wait">
        <motion.div
          key={tab} // Important for AnimatePresence to detect tab change
          className={`post-feed${tab === "achievements" ? " post-feed--achievements" : ""}`}
          variants={tabContentVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
        >
          {IMAGES[tab].map((post) =>
            post.type === "internship" ? (
              <motion.div
                key={post.id}
                className="post-card internship-card"
                variants={childVariants}
                whileHover={{ y: -4 }}
              >
                <div className="internship-cert-col">
                  <motion.div
                    className="internship-cert-frame"
                    whileHover={{ scale: 1.02 }}
                    transition={{ type: "spring", stiffness: 250 }}
                    onClick={() => openZoom(post, 0)}
                    role="button"
                    tabIndex={0}
                    aria-label="Preview DVertex Internship Completion Certificate"
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") openZoom(post, 0);
                    }}
                  >
                    <img
                      src={post.photos[0]}
                      alt="DVertex Info System Pvt. Ltd. Internship Completion Certificate"
                    />
                  </motion.div>
                  <a
                    href={post.pdfUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="internship-cert-link"
                  >
                    <ExternalLink size={14} /> View Full Certificate (PDF)
                  </a>
                </div>

                <div className="internship-details">
                  <div className="internship-badge">
                    <Award size={14} /> {post.totalDuration} Internship Completed
                  </div>
                  <h3 className="internship-heading">{post.heading}</h3>

                  <div className="internship-meta">
                    <span className="internship-meta-item">
                      <Building2 size={14} /> {post.company}
                    </span>
                    <span className="internship-meta-item">
                      <Calendar size={14} /> {post.duration}
                    </span>
                  </div>
                  <p className="internship-role">{post.position}</p>

                  <p className="internship-summary">{post.summary}</p>

                  <h4 className="internship-exp-title">Key Experience</h4>
                  <ul className="internship-exp-list">
                    {post.experience.map((item, idx) => (
                      <li key={idx}>{item}</li>
                    ))}
                  </ul>
                </div>
              </motion.div>
            ) : (
              <motion.div
                key={post.id}
                className="post-card"
                variants={childVariants}
                whileHover={{ y: -4 }}
              >
                <p className="caption">{post.caption}</p>
                <div
                  className={`photo-grid ${
                    post.photos.length > 1 ? "multi" : "single"
                  }`}
                >
                  {post.photos.map((src, i) => (
                    <motion.div
                      key={i}
                      className={`photo-item${post.fullFrame ? " photo-item--full" : ""}`}
                      whileHover={{ scale: 1.05 }}
                      transition={{ type: "spring", stiffness: 250 }}
                      onClick={() => openZoom(post, i)}
                    >
                      <img src={src} alt="gallery" />
                    </motion.div>
                  ))}
                </div>

                {post.note && (
                  <motion.div
                    className="achievement-note"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.25, ease: "easeOut" }}
                  >
                    <div className="achievement-note-divider" aria-hidden="true">
                      <span className="achievement-note-line" />
                      <span className="achievement-note-code">&lt;/&gt;</span>
                      <span className="achievement-note-line" />
                    </div>
                    <h3 className="achievement-note-heading">
                      {post.note.heading}
                    </h3>
                    <p className="achievement-note-quote">{post.note.quote}</p>
                    <p className="achievement-note-motto">{post.note.motto}</p>
                    <span className="achievement-note-author">
                      {post.note.author}
                    </span>
                  </motion.div>
                )}

                {post.leadership && (
                  <motion.div
                    className="leadership-block"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                  >
                    <div className="leadership-header">
                      <h3 className="leadership-title">
                        {post.leadership.title}
                      </h3>
                      <p className="leadership-role">{post.leadership.role}</p>
                      <p className="leadership-institute">
                        {post.leadership.institute}
                      </p>
                    </div>

                    <p className="leadership-summary">
                      {post.leadership.summary}
                    </p>

                    <div className="leadership-stat-pill">
                      <Users size={16} className="leadership-stat-icon" />
                      <span>
                        <strong>{post.leadership.stat}</strong>{" "}
                        {post.leadership.statSub}
                      </span>
                    </div>

                    <h4 className="leadership-highlights-title">
                      Leadership Highlights
                    </h4>
                    <ul className="leadership-list">
                      {post.leadership.highlights.map((item, idx) => (
                        <li key={idx}>
                          <span className="leadership-item-icon" aria-hidden="true">
                            {item.icon === "trophy" && <Trophy size={13} />}
                            {item.icon === "wrench" && <Wrench size={13} />}
                          </span>
                          <span>{item.text}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                )}

                {post.freelance && (
                  <motion.div
                    className="freelance-block"
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, delay: 0.2, ease: "easeOut" }}
                  >
                    <div className="freelance-header">
                      <h3 className="freelance-title">{post.freelance.title}</h3>
                      <p className="freelance-position">
                        {post.freelance.position}
                      </p>
                    </div>

                    {post.freelance.paragraphs.map((p, idx) => (
                      <p key={idx} className="freelance-text">
                        {p.highlight ? (
                          <>
                            {p.before}
                            <span className="freelance-highlight">
                              {p.highlight}
                            </span>
                            {p.after}
                          </>
                        ) : (
                          p.text
                        )}
                      </p>
                    ))}

                    <div className="freelance-tech">
                      {post.freelance.tech.map((t) => (
                        <span key={t} className="freelance-tech-badge">
                          {t}
                        </span>
                      ))}
                    </div>
                  </motion.div>
                )}
              </motion.div>
            )
          )}
        </motion.div>
      </AnimatePresence>

      {/* 🔍 Zoom Overlay */}
      <AnimatePresence>
        {zoom.img && (
          <motion.div
            className="zoom-overlay"
            initial={{ opacity: 0, backdropFilter: "blur(0px)" }}
            animate={{ opacity: 1, backdropFilter: "blur(6px)" }}
            exit={{ opacity: 0, backdropFilter: "blur(0px)" }}
            transition={{ duration: 0.4 }}
          >
            <motion.img
              key={zoom.img}
              src={zoom.img}
              alt="zoom"
              className="zoom-img"
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              transition={{ duration: 0.3 }}
            />

            {zoom.post?.photos.length > 1 && (
              <>
                <button className="nav-btn left" onClick={prevImage}>
                  <ChevronLeft size={32} />
                </button>
                <button className="nav-btn right" onClick={nextImage}>
                  <ChevronRight size={32} />
                </button>
              </>
            )}
            <button className="close-btn" onClick={closeZoom}>
              <X size={28} />
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}
