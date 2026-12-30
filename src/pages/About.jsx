import React from "react";
import { motion } from "framer-motion";
import { FaUniversity, FaSchool, FaGraduationCap } from "react-icons/fa";
import "../CSS/About.css";

const AboutMe = () => {
  return (
    <div className="about-container">
      {/* --- About Me + Education Section --- */}
      <motion.div
        className="about-card"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.25, duration: 0.7 }}
      >
        {/* --- Header --- */}
        <h2 className="about-header">About Me</h2>

        {/* --- Description --- */}
        <p className="about-text">
          Hi, I’m <strong>Yogesh Prajapati</strong> — an aspiring{" "}
          <strong>a passionate Full Stack Web Developer</strong> and{" "}
          <strong>DevOps Learner</strong> who loves building fast, modern, and scalable applications.
          I enjoy turning ideas into real-world web solutions and exploring how automation,
          cloud technologies, and clean development practices can make software
          more reliable and efficient.
        </p>

        <p className="about-text" style={{ color: "rgba(255,255,255,0.8)" }}>
          Beyond development, I love exploring clean UI design, experimenting with
          smooth interactions, and blending <strong>creative thinking</strong> with
          <strong> technical problem-solving</strong>. My goal is to build web solutions
          that are not only efficient and scalable — but also enjoyable to experience.
        </p>

        <p className="about-text" style={{ marginBottom: 0 }}>
          4th-year B.Tech CSE student with a strong foundation in full-stack web
          development and growing expertise in DevOps practices. Skilled in the MERN
          stack, JavaScript, TypeScript, and modern tooling. Actively learning CI/CD,
          Docker, and cloud workflows. Seeking internship opportunities to apply my
          skills and contribute to real-world, production-ready projects.
        </p>

        {/* --- Education Section --- */}
        <motion.div
          className="education-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5, duration: 0.7 }}
        >
          <h3 className="education-header">Education</h3>

          <div className="education-cards">
            {/* --- Education Card 1 --- */}
            <motion.div
              className="edu-card"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
            >
              <FaUniversity size={38} className="edu-icon" />
              <div>
                <h4 className="edu-title">
                  B.Tech in Computer Science Engineering
                </h4>
                <p className="edu-institute">
                  <strong>Dr. A. P. J. (Abdul Kalam Technical University)</strong> —
                  Lucknow
                </p>
                <p className="edu-details">3th Year (Pursuing) | CGPA: 8.22</p>
                <p className="edu-details">2024 – 2027</p>
              </div>
            </motion.div>

            {/* --- Education Card 2 --- */}
            <motion.div
              className="edu-card"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
            >
              <FaGraduationCap size={36} className="edu-icon" />
              <div>
                <h4 className="edu-title">
                  Diploma in Computer Science Engineering
                </h4>
                <p className="edu-institute">
                  <strong>Board of Technical Education </strong> — Uttar
                  Pradesh Lucknow
                </p>
                <p className="edu-details">UPBTE Board | Percentage: 80%</p>
                <p className="edu-details">Completed in 2023</p>
              </div>
            </motion.div>

            {/* --- Education Card 3 --- */}
            <motion.div
              className="edu-card"
              whileHover={{
                scale: 1.02,
                boxShadow: "0 0 25px rgba(0,255,200,0.15)",
              }}
              transition={{ duration: 0.3 }}
            >
              <FaSchool size={34} className="edu-icon" />
              <div>
                <h4 className="edu-title">
                  Matric Education (10th Grade)
                </h4>
                <p className="edu-institute">
                  <strong>R.B.T. Vidayalay </strong> — Purwa chorha,
                  Deoria
                </p>
                <p className="edu-details">CBSE Board | Percentage: 71%</p>
                <p className="edu-details">Completed in 2019</p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  );
};

export default AboutMe;
