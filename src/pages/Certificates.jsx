import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X } from "lucide-react";
import "../CSS/Certificates.css";

// ✅ Certificates data (added URLs for View button)
const CERTS = {
  tech: [
    {
      title: "Flipkart Hackathon",
      org: "Flipkart",
      date: "2022",
      img: "/certs/flip.png",
      link: "/certs/flip.png",
    },
    {
      title: "Guvi HCL Hackathon",
      org: "HCL & Guvi",
      date: "2025",
      img: "/certs/guvi.jpg",
      link: "/certs/guvi.jpg",
    },
    {
      title: "IEEE  Certificate",
      org: "IEEE",
      date: "2025",
      img: "/certs/ieee.png",
      link: "/certs/ieee.png",
    },
    {
      title: "Accenture  Certificate",
      org: "Accenture",
      date: "2025",
      img: "/certs/certi.png",
      link: "/certs/certi.png",
    },
  ],
  other: [
    {
      title: "Cyber Security",
      org: "Deloitte",
      date: "2025",
      img: "/certs/achiv.png",
      link: "/certs/achiv.png",
    },
    {
      title: "Data Analytics",
      org: "Accenture",
      date: "2025",
      img: "/certs/certifict.png",
      link: "/certs/certifict.png",
    },
    {
      title: "Co-Founder",
      org: "Enigma Tech Club",
      date: "2024",
      img: "/certs/enigma.jpg",
      link: "/certs/enigma.jpg",
    },
  ],
};

export default function Certificates() {
  const [tab, setTab] = useState("tech");
  const [selectedCert, setSelectedCert] = useState(null);

  return (
    <section className="container certs-section">
      <div className="card certs-card">
        <h2>Certificates 🏅</h2>
        <p className="lead">
          Explore my certifications — technical & others.
        </p>

        {/* Tabs */}
        <div className="certs-tabs">
          {["tech", "other"].map((t) => (
            <button
              key={t}
              onClick={() => setTab(t)}
              className={tab === t ? "tab active" : "tab"}
            >
              {t === "tech" ? "Tech" : "Others"}
            </button>
          ))}
        </div>

        {/* Certificates Grid */}
        <div className="certs-grid">
          <AnimatePresence mode="wait">
            {CERTS[tab].map((c, idx) => (
              <motion.div
                key={c.title}
                className="cert card"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                whileHover={{
                  scale: 1.03,
                  boxShadow: "0 0 15px rgba(0, 123, 255, 0.4)",
                }}
              >
                <img src={c.img} alt={c.title} />
                <strong>{c.title}</strong>
                <div className="muted">
                  {c.org} • {c.date}
                </div>

                <div className="cert-actions">
                  <button
                    className="btn"
                    onClick={() => setSelectedCert(c)}
                  >
                    View
                  </button>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Modal Preview */}
      <AnimatePresence>
        {selectedCert && (
          <motion.div
            className="cert-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCert(null)}
          >
            <button
              type="button"
              className="cert-modal-close"
              aria-label="Close certificate preview"
              onClick={() => setSelectedCert(null)}
            >
              <X size={22} />
            </button>
            <motion.img
              src={selectedCert.img}
              alt={selectedCert.title}
              initial={{ scale: 0.85 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.85 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
