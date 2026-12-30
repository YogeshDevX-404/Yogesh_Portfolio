import React, { useState, useRef } from "react";
import { motion } from "framer-motion";
import emailjs from "emailjs-com";

import githubLogo from "../../public/github.png";
import linkedinLogo from "../../public/linkedin.png";
import gmailLogo from "../../public/gmail.png";
import whatsappLogo from "../../public/whatsapp.png";
import instagramLogo from "../../public/insta.png";
import facebookLogo from "../../public/facebook.png";

import "../CSS/Contact.css";
import "../index.css";

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PLACEHOLDER_VALUES = new Set(["", "your_key", "your_service_id", "your_template_id", "your_public_key"]);

function isConfiguredEnv(value) {
  if (!value) return false;
  return !PLACEHOLDER_VALUES.has(value.trim().toLowerCase());
}

export default function Contact() {
  const [form, setForm] = useState({
    name: "",
    contact: "",
    subject: "",
    message: "",
  });
  const [status, setStatus] = useState({ type: "", text: "" });
  const [isSending, setIsSending] = useState(false);
  const submitLockRef = useRef(false);

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
    if (status.text) setStatus({ type: "", text: "" });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Prevent accidental duplicate submissions
    if (submitLockRef.current || isSending) return;

    const name = form.name.trim();
    const email = form.contact.trim();
    const visitorSubject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !visitorSubject || !message) {
      setStatus({ type: "error", text: "⚠️ Please fill in all required fields." });
      return;
    }

    if (!EMAIL_PATTERN.test(email)) {
      setStatus({ type: "error", text: "⚠️ Please enter a valid email address." });
      return;
    }

    const serviceId = import.meta.env.VITE_EMAILJS_SERVICE_ID;
    const templateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID;
    const publicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY;

    if (!isConfiguredEnv(serviceId) || !isConfiguredEnv(templateId) || !isConfiguredEnv(publicKey)) {
      setStatus({
        type: "error",
        text: "⚠️ Email service is not configured yet. Please reach out directly via the email icon above.",
      });
      return;
    }

    const submittedAt = new Date().toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "medium",
      timeZone: "Asia/Kolkata",
    });

    submitLockRef.current = true;
    setIsSending(true);
    setStatus({ type: "info", text: "Sending your message..." });

    try {
      await emailjs.send(
        serviceId.trim(),
        templateId.trim(),
        {
          from_name: name,
          from_email: email,
          reply_to: email,
          contact_info: email,
          subject: `New Portfolio Contact Message – Yogesh Prajapati (${visitorSubject})`,
          visitor_subject: visitorSubject,
          message,
          submitted_at: `${submittedAt} IST`,
        },
        publicKey.trim()
      );

      setStatus({
        type: "success",
        text: "✅ Message sent successfully! Thank you for reaching out.",
      });
      setForm({ name: "", contact: "", subject: "", message: "" });
    } catch (error) {
      console.error("Email delivery failed:", error);
      const detail = error?.text || error?.message;
      setStatus({
        type: "error",
        text: detail
          ? `❌ Failed to send message (${detail}). Please try again later.`
          : "❌ Failed to send message. Please check your connection and try again.",
      });
    } finally {
      submitLockRef.current = false;
      setIsSending(false);
    }
  };

  const quickLinks = [
    { img: githubLogo, title: "GitHub", link: "https://github.com/YogeshDevX-404" },
    { img: linkedinLogo, title: "LinkedIn", link: "https://www.linkedin.com/in/yogesh-prajapati-6384b92ab/" },
    { img: gmailLogo, title: "Email", link: "mailto:yogu4829@gmail.com" },
    { img: whatsappLogo, title: "WhatsApp", link: "https://wa.me/+916390702639" },
    { img: instagramLogo, title: "Instagram", link: "https://www.instagram.com" },
    { img: facebookLogo, title: "Facebook", link: "https://www.facebook.com" },
  ];

  return (
    <section className="contact-section">
      <motion.h1
        initial={{ opacity: 0, y: -15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
        className="contact-title"
      >
        Let’s Connect & Collaborate 🤝
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3, duration: 0.8 }}
        className="contact-subtitle"
      >
        Whether it’s a new project, a collaboration, or just to say hi — I’d love to hear from you!
      </motion.p>

      {/* Quick Links */}
      <motion.div className="contact-links">
        {quickLinks.map((item, i) => (
          <motion.a
            key={i}
            href={item.link}
            target="_blank"
            rel="noopener noreferrer"
            className="social-link"
            whileHover={{ scale: 1.15, rotate: 5 }}
            transition={{ type: "spring", stiffness: 250 }}
          >
            <motion.img
              src={item.img}
              alt={item.title}
              className="social-icon"
              animate={{ y: [0, -6, 0] }}
              transition={{
                duration: 3 + i * 0.3,
                repeat: Infinity,
                ease: "easeInOut",
              }}
            />
          </motion.a>
        ))}
      </motion.div>

      {/* Contact Form */}
      <motion.form
        onSubmit={handleSubmit}
        noValidate
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, duration: 0.9 }}
        className="contact-form"
      >
        <input
          type="text"
          name="name"
          placeholder="Your Name"
          value={form.name}
          onChange={handleChange}
          disabled={isSending}
          autoComplete="name"
          required
        />
        <input
          type="email"
          name="contact"
          placeholder="Your Email Address"
          value={form.contact}
          onChange={handleChange}
          disabled={isSending}
          autoComplete="email"
          required
        />
        <input
          type="text"
          name="subject"
          placeholder="Subject"
          value={form.subject}
          onChange={handleChange}
          disabled={isSending}
          required
        />
        <textarea
          name="message"
          placeholder="Your Message..."
          value={form.message}
          onChange={handleChange}
          disabled={isSending}
          rows="5"
          required
        />
        <motion.button
          type="submit"
          className="contact-btn"
          disabled={isSending}
          whileHover={isSending ? undefined : { scale: 1.05 }}
          whileTap={isSending ? undefined : { scale: 0.95 }}
        >
          {isSending ? "⏳ Sending..." : "🚀 Send Message"}
        </motion.button>

        {status.text && (
          <motion.p
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3 }}
            className={`contact-status${status.type ? ` status-${status.type}` : ""}`}
          >
            {status.text}
          </motion.p>
        )}
      </motion.form>
    </section>
  );
}
