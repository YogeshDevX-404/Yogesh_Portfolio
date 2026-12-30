import React from 'react'
import { motion } from 'framer-motion'
import { Github, ExternalLink } from 'lucide-react'
import '../CSS/projects.css'

const PROJECTS = [
  {
    title: '🏫 Scholar ERP – School Management System',
    desc: 'A full-stack school ERP management system with role-based access control across 7 roles, a 10-step student admission wizard, fee collection with receipts, staff management, attendance tracking, timetables, and analytics reports.',
    ss: '/scholar-erp.png',
    tech: ['React', 'TypeScript', 'Vite', 'Tailwind CSS', 'shadcn/ui', 'Redux Toolkit', 'TanStack Query', 'Recharts', 'Supabase', 'PostgreSQL'],
    live: 'https://schoolmanagementerp-roan.vercel.app/app/',
    code: 'https://github.com/YogeshDevX-404/School-Management-System'
  },
  {
    title: '📈 AI Stock Prediction (TradeGenius AI)',
    desc: 'An AI-powered stock market intelligence platform architecture featuring interactive dashboards, portfolio and watchlist management, prediction views, alerts, Express REST APIs, Prisma ORM schemas, and Docker Compose orchestration.',
    ss: '/tradegenius-ai.png',
    tech: ['React 19', 'TypeScript', 'Tailwind CSS', 'Zustand', 'TanStack Query', 'Lightweight Charts', 'Node.js', 'Express', 'Prisma', 'PostgreSQL', 'Docker'],
    live: 'https://ai-stock-prediction-sigma.vercel.app/',
    code: 'https://github.com/YogeshDevX-404/AiStockPrediction'
  },
  {
    title: '✨ Personal Branding Project (YogeshDevX)',
    desc: 'A freelance portfolio and personal brand website built for showcasing selected work, services, process, and testimonials, featuring smooth Lenis scrolling, GSAP timelines, a custom cursor, and a validated contact form.',
    ss: '/personal-branding.png',
    tech: ['React 19', 'TypeScript', 'Vite', 'Tailwind CSS', 'GSAP', 'Framer Motion', 'Lenis', 'Lucide React'],
    live: 'https://personal-branding-project.vercel.app/',
    code: 'https://github.com/YogeshDevX-404/personalBrandingProject'
  },
  {
  title: '💻 Realtime Code Editor',
  desc: 'A collaborative real-time code editor built using the MERN stack and WebSockets, allowing multiple users to write and edit code simultaneously with instant synchronization and seamless user experience and interaction.',
  ss: '/areal.png',
  tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'WebSocket'],
  live: 'https://realtimecodedtior-3.onrender.com/',
  code: 'https://github.com/YogeshDevX-404/RealTimeCodEdtior'
  },
  
  {
  title: '📝 EnigmaTechClub BlogApp',
  desc: 'A full-stack blog platform developed for Enigma Tech Club using the MERN stack, enabling users to create, edit, and manage blogs with a smooth and interactive user experience.',
  ss: '/aenigma.png',
  tech: ['JavaScript', 'MongoDB', 'Express.js', 'React.js', 'Node.js'],
  live: 'https://enigma-website-1client-gh1x.onrender.com/',
  code: 'https://github.com/YogeshDevX-404/Enigma_Website-'
  },
  {
  title: '🚀 AI Career Coach (IntelliRise)',
  desc: 'An AI-powered career guidance platform that helps users with resume building, AI-generated cover letters, interview preparation, and personalized career insights to grow professionally.',
  ss: '/ai.png',
  tech: ['Next.js', 'React', 'Tailwind CSS', 'PostgreSQL', 'Prisma', 'Inngest', 'Clerk'],
  live: 'https://ai-career-coach-qdmo.onrender.com/',
  code: 'https://github.com/YogeshDevX-404/AI-Career-Coach'
},
{
  title: '🎓 Admitease – Admission Consulting Platform',
  desc: 'A web-based admission consulting platform designed to help students explore colleges, get guidance, and simplify the admission process with an intuitive and user-friendly interface.',
  ss: '/admi.png',
  tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js'],
  live: '#',
  code: 'https://github.com/YogeshDevX-404/Admitease'
},
{
  title: '🚖 Uber Clone with AI Ride Assistant',
  desc: 'A full-stack Uber clone with real-time ride booking, live location tracking, and an AI-powered assistant that suggests the best ride options based on user preferences.',
  ss: '/uber.png',
  tech: ['MongoDB', 'Express.js', 'React.js', 'Node.js', 'Socket.io', 'Google Maps API', 'AI Integration'],
  live: '#',
  code: 'https://github.com/YogeshDevX-404/Uber-Clone'
},

  {
  title: '🤖 Multilingual AI Assistant',
  desc: 'A multilingual AI chatbot built for learning and logic-building, allowing users to ask questions in any language and receive responses using the Servam AI API.',
  ss: '/ai-assistence.png',
  tech: ['Python', 'Flask', 'Servam AI API', 'HTML', 'CSS', 'JavaScript'],
  live: '#',
  code: 'https://github.com/YogeshDevX-404/Multilangual_Ai_Assistence'
  },
  {
  title: '📖 Book Style Portfolio Website',
  desc: 'A creative book-style portfolio website built using HTML, CSS, and JavaScript, designed to strengthen core frontend fundamentals with a unique and interactive UI for portfolio presentation .',
  ss: '/book.png',
  tech: ['HTML5', 'CSS3', 'JavaScript', 'bootstrap', 'Netlify'],
  live: 'https://bookstyleportfolio.netlify.app/',
  code: 'https://github.com/YogeshDevX-404/BookStylePortfolio'
  },
  {
  title: '☕ E-Commerce CoffeeShop',
  desc: 'A responsive e-commerce coffee shop website built using HTML, CSS, and JavaScript, featuring product listings, interactive UI, and a smooth shopping experience.',
  ss: '/aifresh.png',
  tech: ['HTML', 'CSS', 'JavaScript', 'Bootstrap', 'jQuery'],
  live: 'https://ecommercecoffeeshop.netlify.app/',
  code: 'https://github.com/YogeshDevX-404/CoffeeShop'
 },
  {
  title: '🛒 Amazon Clone Website',
  desc: 'A responsive Amazon clone built using HTML and CSS, replicating the homepage UI with a clean layout, product sections, and user-friendly design for learning frontend development.',
  ss: '/amaszon.png',
  tech: ['HTML5', 'CSS3', 'JavaScript', 'bootstrap', 'Netlify'],
  live: 'https://amaszonclone.netlify.app/',
  code: 'https://github.com/YogeshDevX-404/AmaszonClone'
},
]

export default function Projects() {
  return (
    <motion.section
      className="container"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      id="projects"
    >
      <div className="card projects-container">
        <motion.h2
          className="projects-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.1 }}
        >
          🚀 Projects
        </motion.h2>
        <p className="projects-subtitle">
          A collection of my major works — blending research, AI innovation.
        </p>

        <div className="projects-grid">
          {PROJECTS.map((p, idx) => (
            <motion.div
              key={idx}
              className="project-card"
              initial={{ opacity: 0, y: 20, scale: 0.97 }}
              whileInView={{ opacity: 1, y: 0, scale: 1 }}
              transition={{ duration: 0.3, delay: (idx % 3) * 0.05 }}
              whileHover={{ scale: 1.02 }}
              viewport={{ once: true, amount: 0.05 }}
            >
              <motion.div className="ss project-ss" whileHover={{ scale: 1.04 }}>
                <img src={p.ss} alt={p.title} />
              </motion.div>

              <div className="project-content">
                <h3 className="project-title">{p.title}</h3>
                <p className="project-desc">{p.desc}</p>

                <div className="project-tech">
                  {p.tech.map((t) => (
                    <span key={t} className="tech-badge">
                      {t}
                    </span>
                  ))}
                </div>

                <div className="project-links">
                  <motion.a
                    href={p.code}
                    target="_blank"
                    rel="noreferrer"
                    className="btn code-btn"
                    whileHover={{ scale: 1.06 }}
                  >
                    <Github size={14} /> Code
                  </motion.a>
                  <motion.a
                    href={p.live}
                    target="_blank"
                    rel="noreferrer"
                    className="btn live-btn"
                    whileHover={{ scale: 1.06 }}
                  >
                    <ExternalLink size={14} /> Live
                  </motion.a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </motion.section>
  )
}
