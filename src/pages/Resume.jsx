import React from "react";
import { motion } from "framer-motion";
import "../CSS/Resume.css";

export default function Resume() {
  return (
    <section className="container resume-container">
      <motion.div
        className="card resume-card"
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8 }}
      >
        <motion.h2
          className="resume-title"
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          📄 Resume
        </motion.h2>

        <motion.p
          className="resume-subtitle"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          A quick glance at my journey.
        </motion.p>

        {/* Profile Header */}
        <motion.div
          className="resume-profile"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <div className="profile-info">
            <h3>👨‍💻 Yogesh Prajapati</h3>
            <p>
              3rd Year B.Tech — Computer Science & Engineering | Dr A P J Abdul Kalam
              Technical University, Lucknow
            </p>
            <p>📍 Lucknow Uttar Pradesh</p>
            <p>✉️ yogu4829@gmail.com | 📞 +91 6390702639</p>
          </div>

          <motion.div
            className="profile-summary"
            whileHover={{ scale: 1.02 }}
          >
            <strong>Professional Summary:</strong>
            <p>
              B.Tech pursuing CSE student with a strong foundation in full-stack web
              development and growing expertise in DevOps practices. Skilled in the MERN
              stack, JavaScript, TypeScript, and modern tooling. Actively learning CI/CD,
              Docker, and cloud workflows. Seeking internship opportunities to apply my
              skills and contribute to real-world, production-ready projects.
            </p>
          </motion.div>
        </motion.div>

        {/* Education Section */}
        <motion.div
          className="resume-section"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <h4>🎓 Education</h4>
          <ul>
            <li>
              <strong>B.Tech in Computer Science & Engineering</strong> — Dr A P J Abdul Kalam Technical
              University, 2024–2027 <br />
              <span>GPA: 8.2</span>
            </li>
            <li>
              <strong>Diploma in Computer Science & Engineering</strong> (Lucknow
              UPBTE Board, 2023) <br />
              <span>Percentage: 80%</span>
            </li>
            <li>
              <strong>10th CBSE Board — R B T Vidayalay</strong> (Deoria, 2019)
              <br />
              <span>Percentage: 71%</span>
            </li>
          </ul>
        </motion.div>

        {/* Projects */}
        <motion.div
          className="resume-section-plain"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h4>💼 Projects</h4>
          <ul>
            <li>1️⃣ Wanderlust – MERN Stack Travel Stay Booking Platform (Airbnb Clone)</li>
            <li>2️⃣ Yogesh Studio – Personal Agency Website Inspired by Lazarev.agency</li>
            <li>3️⃣ Uber Clone – Real-Time Ride Booking App (Full Stack Project)</li>
            <li>4️⃣ Enigma Tech Club – Official College Tech Club Webpage</li>
            <li>5️⃣ Intelirise – AI-Powered Business Website</li>
          </ul>
        </motion.div>

        {/* Skills */}
        <motion.div
          className="resume-section-plain"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
        >
          <h4>⚙️ Skills</h4>
          <div className="skills-list">
            {[
              "JavaScript",
              "TypeScript",
              "Java",
              "Python",
              "React.js",
              "Next.js",
              "HTML5",
              "CSS3",
              "Tailwind CSS",
              "Node.js",
              "Express.js",
              "REST APIs",
              "MongoDB",
              "Git",
              "Docker (Learning)",
              "CI/CD (Learning)",
              "Problem Solving",
              "Teamwork",
              "Adaptability",
              "Creativity",
            ].map((skill) => (
              <motion.span
                key={skill}
                whileHover={{ scale: 1.08, backgroundColor: "rgba(0,180,255,0.3)" }}
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

        <motion.div
          className="resume-links"
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
        >
          {[
            { name: "🏆 LeetCode", link: "https://leetcode.com/u/prajapatiyogeshkushinagar82/" },
            { name: "💻 GitHub", link: "https://github.com/YogeshDevX-404" },
            { name: "💼 LinkedIn", link: "https://www.linkedin.com/in/yogesh-prajapati-6384b92ab/" },
          ].map((site) => (
            <motion.a
              key={site.name}
              href={site.link}
              target="_blank"
              rel="noreferrer"
              whileHover={{ scale: 1.1, color: "#00b4ff" }}
            >
              {site.name}
            </motion.a>
          ))}
        </motion.div>

        {/* PDF Viewer */}
        <motion.div
          className="resume-pdf"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.9 }}
        >
          <iframe
            src="/Yogesh.pdf"
            title="Yogesh Prajapati Resume"
          />
        </motion.div>

        {/* Download Button */}
        <motion.a
          className="resume-download"
          href="/Yogesh.pdf"
          download
          whileHover={{ scale: 1.03 }}
          whileTap={{ scale: 0.97 }}
        >
          ⬇️ Download Resume
        </motion.a>
      </motion.div>
    </section>
  );
}
