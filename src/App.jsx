import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import SnowEffect from './components/SnowEffect';
import SunsetScenery from './components/SunsetScenery';
import profileImg from './assests/profile img.jpeg';
import profile2Img from './assests/profile2 img.jpeg';
import internProImg from './assests/intern-pro.jpeg';
import activityTrackImg from './assests/Activity-track.jpeg';
import biospotterImg from './assests/Biospotter.jpeg';
import MediloopAI from './assests/MediloopAI.png';

const FadeUp = ({ children, delay = 0, className = "", pop = false }) => (
  <motion.div
    initial={{ opacity: 0, y: pop ? 60 : 30, scale: pop ? 0.93 : 1 }}
    whileInView={{ opacity: 1, y: 0, scale: 1 }}
    viewport={{ once: true, margin: "-60px" }}
    transition={{ duration: pop ? 0.7 : 0.6, delay, ease: [0.22, 1, 0.36, 1] }}
    className={className}
  >
    {children}
  </motion.div>
);

const IconUser = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
);

const IconBriefcase = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="2" y="7" width="20" height="14" rx="2" ry="2" />
    <path d="M16 21V5a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v16" />
  </svg>
);

const IconGraduation = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
    <path d="M6 12v5c0 1.1 2.7 2 6 2s6-.9 6-2v-5" />
  </svg>
);

const IconLayers = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
);

const IconExternal = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h6" />
    <polyline points="15 3 21 3 21 9" />
    <line x1="10" y1="14" x2="21" y2="3" />
  </svg>
);

const IconGithub = () => (
  <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
    <path d="M12 0C5.37 0 0 5.37 0 12c0 5.31 3.435 9.795 8.205 11.385.6.105.825-.255.825-.57 0-.285-.015-1.23-.015-2.235-3.015.555-3.795-.735-4.035-1.41-.135-.345-.72-1.41-1.23-1.695-.42-.225-1.02-.78-.015-.795.945-.015 1.62.87 1.845 1.23 1.08 1.815 2.805 1.305 3.495.99.105-.78.42-1.305.765-1.605-2.67-.3-5.46-1.335-5.46-5.925 0-1.305.465-2.385 1.23-3.225-.12-.3-.54-1.53.12-3.18 0 0 1.005-.315 3.3 1.23.96-.27 1.98-.405 3-.405s2.04.135 3 .405c2.295-1.56 3.3-1.23 3.3-1.23.66 1.65.24 2.88.12 3.18.765.84 1.23 1.905 1.23 3.225 0 4.605-2.805 5.625-5.475 5.925.435.375.81 1.095.81 2.22 0 1.605-.015 2.895-.015 3.3 0 .315.225.69.825.57A12.02 12.02 0 0024 12c0-6.63-5.37-12-12-12z" />
  </svg>
);

const SKILLS = ["Java", "C", "SQL", "HTML", "CSS", "React"];
const CERTS = ["Java Certified", "DSA Certified", "Cloud Technology"];

const EDUCATION = [
  { school: "Loyola-ICAM College of Engineering and Technology", label: "Degree" },
  { school: "Vivekananda Polytechnic College", label: "Diploma" },
  { school: "Jawahar Higher Secondary School", label: "Schooling · CBSE" },
];
const PROJECT_METRICS = [
];
const PROJECTS = [
  {
    id: "01",
    img: internProImg,
    alt: "Smart EC Billing System",
    eyebrow: "Internship · NLC India Limited",
    title: "Smart EC Billing System",
    desc: "Dynamic electricity billing and occupancy management platform built for automated tariff computations and streamlined data workflows.",
    tags: ["Java", "HTML/CSS", "React", "MySQL"],
    demoUrl: "https://eb-billing-system.vercel.app/",
    githubUrl: "https://github.com/willicarterprabhu/EB-Billing-System.git",
    isEven: false,
  },
  {
    id: "02",
    img: MediloopAI,
    alt: "MediloopAI",
    eyebrow: "Personal Project",
    title: "MediloopAI",
    desc: "Unlike a regular medicine-ordering platform, MediLoop AI focuses on the entire medicine lifecycle from understanding a prescription to ordering medicines and responsibly returning unused or expired ones.",
    tags: ["Java", "React", "HTML/CSS", "MySQL", "FastAPI", "Python"],
    demoUrl: "https://mediloop-ai-flame.vercel.app/login",
    githubUrl: "https://github.com/willicarterprabhu/MediloopAI.git",
    isEven: true,
  },
  {
    id: "03",
    img: biospotterImg,
    alt: "Bio Spotter",
    eyebrow: "Personal Project",
    title: "Bio Spotter",
    desc: "Platform for identifying biodiversity species and exploring nature taxonomy with structured, instant query search.",
    tags: ["Java", "HTML/CSS", "MySQL",],
    demoUrl: "https://bio-spotter-frontend.vercel.app/",
    githubUrl: "https://github.com/willicarterprabhu/Bio-Spotter.git",
    isEven: false,
  },
];

const EXPERIENCE = [
  {
    eyebrow: "Internship",
    org: "NLC India Limited",
    title: "Smart EC Billing System",
    desc: "Developed an electricity billing and occupancy management tool during my internship. Streamlined data entry and integrated backend logic to compute tariffs dynamically.",
    glow: "purple",
  },
  {
    eyebrow: "Personal Project",
    org: "Activity Tracker",
    title: "GoalTracker",
    desc: "A responsive daily activity application built to monitor habits and goal progression, with robust backend state management.",
    glow: "pink",
  },
];

function AboutSection() {
  return (
    <section className="section" id="about">
      <div className="container">
        <FadeUp>
          <h3 className="section-heading">
            <span className="gradient-text-hero">About Me</span>
          </h3>
        </FadeUp>

        <div className="about-b-layout">
          {/* Sticky sidebar */}
          <FadeUp delay={0.05} className="about-b-sidebar">
            <div className="about-b-avatar-ring">
              <div className="about-b-avatar-inner">
                <img src={profile2Img} alt="Willi Carter Prabhu" />
              </div>
            </div>
            <div>
              <div className="about-b-name">Willi Carter Prabhu</div>
              <div className="about-b-role" >Student of Loyola</div>
            </div>
            <ul className="about-b-facts">
              <li className="about-b-fact">
                <span className="about-b-fact-label">Location</span>
                <span className="about-b-fact-value">Cuddalore, Tamil Nadu</span>
              </li>
              <li className="about-b-fact">
                <span className="about-b-fact-label">Status</span>
                <span className="about-b-fact-value">Open to internships</span>
              </li>
              <li className="about-b-fact">
                <span className="about-b-fact-label">Email</span>
                <span className="about-b-fact-value">
                  <a href="mailto:ajaycarter728@gmail.com">ajaycarter728@gmail.com</a>
                </span>
              </li>
            </ul>
          </FadeUp>

          {/* Scrollable content */}
          <div className="about-b-main">
            {/* Who I am */}
            <FadeUp delay={0.1} className="about-b-block">
              <div className="about-b-block-header">
                <div className="about-b-block-icon about-b-block-icon--violet">
                  <IconUser />
                </div>
                <h4 className="about-b-block-title">Who I am</h4>
              </div>
              <p className="about-b-intro">
                I'm someone who enjoys learning by doing. Whenever I come across a new concept or technology,
                I like exploring it through projects, experimenting with different ideas, and understanding how things work behind the scenes.
                Every project teaches me something new.
              </p>
            </FadeUp>

            {/* Experience */}
            <FadeUp delay={0.15} className="about-b-block">
              <div className="about-b-block-header">
                <div className="about-b-block-icon about-b-block-icon--pink">
                  <IconBriefcase />
                </div>
                <h4 className="about-b-block-title">Experience</h4>
              </div>
              <div className="about-b-exp-grid">
                {EXPERIENCE.map((item) => (
                  <article
                    key={item.title}
                    className="about-b-exp-card"
                    data-cursor="interactive"
                  >
                    <div className={`about-b-exp-card-glow about-b-exp-card-glow--${item.glow}`} />
                    <div className="about-b-exp-eyebrow">{item.eyebrow}</div>
                    <h4>{item.org}</h4>
                    <div className="about-b-exp-subtitle">{item.title}</div>
                    <p>{item.desc}</p>
                  </article>
                ))}
              </div>
            </FadeUp>

            {/* Education */}
            <FadeUp delay={0.2} className="about-b-block">
              <div className="about-b-block-header">
                <div className="about-b-block-icon about-b-block-icon--cyan">
                  <IconGraduation />
                </div>
                <h4 className="about-b-block-title">Education</h4>
              </div>
              <div className="about-b-timeline">
                {EDUCATION.map((item) => (
                  <div key={item.school} className="about-b-timeline-item">
                    <div className="about-b-timeline-dot" />
                    <h4>{item.school}</h4>
                    <p>{item.label}</p>
                  </div>
                ))}
              </div>
            </FadeUp>

            {/* Skills & certifications */}
            <FadeUp delay={0.25} className="about-b-block">
              <div className="about-b-block-header">
                <div className="about-b-block-icon about-b-block-icon--orange">
                  <IconLayers />
                </div>
                <h4 className="about-b-block-title">Skills &amp; certifications</h4>
              </div>
              <div className="about-b-chips-group">
                <span className="about-b-chips-label">Tech skills</span>
                <div className="about-b-chips-row">
                  {SKILLS.map((skill) => (
                    <span key={skill} className="chip" data-cursor="interactive">
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
              <div className="about-b-chips-group">
                <span className="about-b-chips-label">Certifications</span>
                <div className="about-b-chips-row">
                  {CERTS.map((cert) => (
                    <span key={cert} className="chip chip--cert" data-cursor="interactive">
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
              <div className="about-b-linkedin-wrap">
                <a href="https://linkedin.com/in/willicarter" className="connect-btn" target="_blank" rel="noopener noreferrer">
                  <svg viewBox="0 0 24 24" fill="currentColor">
                    <path d="M20.45 20.45h-3.55v-5.57c0-1.33-.02-3.03-1.85-3.03-1.85 0-2.14 1.45-2.14 2.94v5.66H9.36V9h3.41v1.56h.05c.47-.9 1.63-1.85 3.36-1.85 3.6 0 4.27 2.37 4.27 5.45v6.29zM5.34 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.12 20.45H3.56V9h3.56z" />
                  </svg>
                  LinkedIn
                </a>
              </div>
            </FadeUp>
          </div>
        </div>
      </div>
    </section>
  );
}

const clamp01 = (v) => Math.max(0, Math.min(1, v));
const smoothstep = (a, b, v) => {
  const t = clamp01((v - a) / (b - a));
  return t * t * (3 - 2 * t);
};
const mixRgb = (a, b, t, alpha = 1) => {
  const r = Math.round(a[0] + (b[0] - a[0]) * t);
  const g = Math.round(a[1] + (b[1] - a[1]) * t);
  const bl = Math.round(a[2] + (b[2] - a[2]) * t);
  return alpha === 1 ? `rgb(${r}, ${g}, ${bl})` : `rgba(${r}, ${g}, ${bl}, ${alpha})`;
};

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["CS Student", "Java Developer", "Editing", "web developer", "Focused in projects", "GYM freak", "Unstoppable"];

  const line1Ref = useRef(null);
  const line2Ref = useRef(null);
  const photoWrapRef = useRef(null);

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2400);
    return () => clearInterval(interval);
  }, []);

  useEffect(() => {
    const NAME_MAX_SHIFT = 220;
    const PHOTO_MAX_RISE = 220;
    const SCROLL_RANGE = 500;
    let ticking = false;

    function updateOnScroll() {
      const y = window.scrollY;
      const progress = Math.max(0, Math.min(1, y / SCROLL_RANGE));

      if (line1Ref.current) {
        line1Ref.current.style.transform = `translateX(${progress * NAME_MAX_SHIFT}px)`;
      }
      if (line2Ref.current) {
        line2Ref.current.style.transform = `translateX(${-progress * NAME_MAX_SHIFT}px)`;
      }
      if (photoWrapRef.current) {
        photoWrapRef.current.style.transform = `translateY(${-progress * PHOTO_MAX_RISE}px)`;
        photoWrapRef.current.style.opacity = 1 - progress * 0.4;
      }

      // Smooth theme transition from p 0.55 to 0.60
      const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
      const pageProgress = maxScroll > 0 ? clamp01(y / maxScroll) : 0;
      const d = smoothstep(0.55, 0.60, pageProgress);
      const rootStyle = document.documentElement.style;

      rootStyle.setProperty('--sunset-d', d.toFixed(4));
      rootStyle.setProperty('--text', mixRgb([74, 13, 34], [251, 233, 228], d));
      rootStyle.setProperty('--heading-color', mixRgb([74, 13, 34], [255, 217, 160], d));
      rootStyle.setProperty('--text-muted', mixRgb([74, 13, 34], [251, 233, 228], d, 0.88));
      rootStyle.setProperty('--text-dim', mixRgb([122, 68, 82], [251, 233, 228], d, 0.72));
      rootStyle.setProperty('--bg-elev', mixRgb([255, 255, 255], [55, 14, 52], d, (0.60 + 0.04 * d).toFixed(3)));
      rootStyle.setProperty('--bg-elev-2', mixRgb([255, 255, 255], [68, 18, 64], d, 0.76));
      rootStyle.setProperty('--header-bg', mixRgb([253, 251, 250], [34, 10, 36], d, 0.68));
      rootStyle.setProperty('--mobile-nav-bg', mixRgb([253, 251, 250], [24, 7, 28], d, 0.95));
      rootStyle.setProperty('--input-bg', mixRgb([255, 255, 255], [32, 10, 34], d, 0.72));
      rootStyle.setProperty('--border', mixRgb([107, 15, 46], [255, 217, 160], d, 0.22));

      if (d >= 0.5) {
        document.documentElement.classList.add('sunset-dark');
      } else {
        document.documentElement.classList.remove('sunset-dark');
      }

      ticking = false;
    }

    function onScroll() {
      if (!ticking) {
        requestAnimationFrame(updateOnScroll);
        ticking = true;
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    updateOnScroll();

    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      document.documentElement.classList.remove('sunset-dark');
    };
  }, []);

  const handleNavClick = () => {
    setIsMobileMenuOpen(false);
  };

  const handleContactSubmit = async (e) => {
    e.preventDefault();
    setFormStatus({ type: 'loading', message: 'Sending...' });
    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(formData)
      });
      if (res.ok) {
        setFormStatus({ type: 'success', message: 'Message sent successfully! (Demo mode)' });
        setFormData({ name: '', email: '', message: '' });
      } else {
        setFormStatus({ type: 'error', message: 'Failed to send message.' });
      }
    } catch (err) {
      setFormStatus({ type: 'error', message: 'Network error.' });
    }
  };

  return (
    <div className="page-wrapper">
      <SunsetScenery />
      <CustomCursor />
      <SnowEffect />

      {/* BACKGROUND BLOBS */}
      <div className="blob-field">
        <div className="blob blob--purple"></div>
        <div className="blob blob--pink"></div>
        <div className="blob blob--cyan"></div>
        <div className="blob blob--orange"></div>
      </div>

      {/* NOISE OVERLAY */}
      <svg className="noise-overlay" width="100%" height="100%">
        <filter id="noiseFilter">
          <feTurbulence type="fractalTurbulence" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noiseFilter)" />
      </svg>

      {/* HEADER */}
      <header className="header">
        <div className="container header-inner">
          <a href="#" className="logo"><span className="dev gradient-text"> Portfolio</span></a>

          <nav className="nav-links">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#certs">Certs</a>
            <a href="#contact">Contact</a>
          </nav>

          <button className={`hamburger ${isMobileMenuOpen ? 'open' : ''}`} onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
            <span></span><span></span><span></span>
          </button>
        </div>
      </header>

      {/* MOBILE NAV OVERLAY */}
      <div className={`mobile-nav ${isMobileMenuOpen ? 'open' : ''}`}>
        <a href="#about" onClick={handleNavClick}>About</a>
        <a href="#skills" onClick={handleNavClick}>Skills</a>
        <a href="#projects" onClick={handleNavClick}>Projects</a>
        <a href="#certs" onClick={handleNavClick}>Certs</a>
        <a href="#contact" onClick={handleNavClick}>Contact</a>
      </div>

      <main>
        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="container hero-inner">
            <FadeUp className="hero-content">

              <h1 className="hero-title">
                <span ref={line1Ref} className="gradient-text-hero">Willi</span><br />
              </h1>
              <h1 className="hero-title2">
                <span ref={line2Ref} className="gradient-text-hero">CARTER</span>
              </h1>

              <div className="hero-role">
                <motion.span
                  key={roleIndex}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.5 }}
                  style={{ display: "inline-block" }}
                >
                  {roles[roleIndex]}
                </motion.span>
              </div>

              <p className="hero-desc">
                Hi, I'm Willi Carter Prabhu. A CS student who breaks problems down before coding.
                Let's dive into my profile
              </p>

              <div className="hero-buttons">
                <a href="#projects" className="btn btn-gradient">View My Work</a>
              </div>
            </FadeUp>

            <div ref={photoWrapRef} className="hero-photo-wrapper">
              <FadeUp delay={0.2} className="avatar-wrapper">
                <div className="avatar-orb avatar-orb--cyan"></div>
                <div className="avatar-orb avatar-orb--conic"></div>

                <div className="avatar-ring">
                  <div className="avatar-inner" data-cursor="interactive">
                    <img src={profileImg} alt="Willi Carter Prabhu" className="profile-img" />
                  </div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* MARQUEE */}
        <div className="marquee-section">
          <div className="marquee-track">
            {/* Duplicated contents for seamless loop */}
            {[...Array(4)].map((_, i) => (
              <div className="marquee-content" key={i}>
                <span className="gradient-text">Java</span> <span className="separator gradient-text">·</span>
                <span className="gradient-text">Front end Developer</span> <span className="separator gradient-text">·</span>
                <span className="gradient-text">Exploring new things</span> <span className="separator gradient-text">·</span>
                <span className="gradient-text">Learning Cloud</span> <span className="separator gradient-text">·</span>
                <span className="gradient-text">Bringing up new ideas</span> <span className="separator gradient-text">·</span>
                <span className="gradient-text">Be in fit</span> <span className="separator gradient-text">·</span>
                <span className="gradient-text">Repeat uh!</span> <span className="separator gradient-text">·</span>
              </div>
            ))}
          </div>
        </div>

        {/* ABOUT (NEW SECTION) */}
        <AboutSection />

        {/* PROJECTS SECTION */}
        <section className="section projects-section" id="projects">
          {/* Background dot grid and ambient blur orbs */}
          <div className="projects-bg-dots" aria-hidden="true" />
          <div className="projects-glow-orb projects-glow-orb--top-right" aria-hidden="true" />
          <div className="projects-glow-orb projects-glow-orb--bottom-left" aria-hidden="true" />

          <div className="container" style={{ position: 'relative', zIndex: 1 }}>
            <FadeUp>
              <h3 className="section-heading">
                <span className="gradient-text-hero">Projects</span>
              </h3>
            </FadeUp>

            {/* Metrics Strip */}
            <FadeUp delay={0.1} className="projects-metrics-strip">
              {PROJECT_METRICS.map((metric, idx) => (
                <div key={idx} className="projects-metric-card" data-cursor="interactive">
                  <div className="projects-metric-val gradient-text">{metric.value}</div>
                  <div className="projects-metric-label">{metric.label}</div>
                  <div className="projects-metric-sub">{metric.sub}</div>
                </div>
              ))}
            </FadeUp>

            {/* Functional Vertical Timeline */}
            <div className="projects-timeline">
              {/* Central dashed spine */}
              <div className="projects-timeline-spine" aria-hidden="true" />

              {PROJECTS.map((project, idx) => (
                <FadeUp key={project.id} delay={0.15 * (idx + 1)} className={`projects-timeline-item ${project.isEven ? 'projects-timeline-item--even' : 'projects-timeline-item--odd'}`}>
                  {/* Numbered circular node on spine */}
                  <div className="timeline-node" data-cursor="interactive">
                    <span>{project.id}</span>
                  </div>

                  {/* Project card */}
                  <div className="project-timeline-card">
                    {/* Media Column */}
                    <div className="project-card-media">
                      <img src={project.img} alt={project.alt} className="project-card-img" />
                      <div className="project-card-img-badge">{project.id}</div>
                    </div>

                    {/* Content Column */}
                    <div className="project-card-content">
                      <div className="project-card-eyebrow">{project.eyebrow}</div>
                      <h4 className="project-card-title">{project.title}</h4>
                      <p className="project-card-desc">{project.desc}</p>

                      {/* Tech stack pill badges */}
                      <div className="project-card-tags">
                        {project.tags.map((tag) => (
                          <span key={tag} className="chip" data-cursor="interactive">
                            {tag}
                          </span>
                        ))}
                      </div>

                      {/* 2-Stat Row */}
                      {project.stats?.length > 0 && (
                        <div className="project-stats-row">
                          {project.stats.map((stat, sIdx) => (
                            <div key={sIdx} className="project-stat-box">
                              <span className="project-stat-val">{stat.value}</span>
                              <span className="project-stat-lbl">{stat.label}</span>
                            </div>
                          ))}
                        </div>
                      )}

                      {/* Action buttons */}
                      <div className="project-card-actions">
                        <a
                          href={project.demoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-btn project-btn--primary"
                          data-cursor="interactive"
                        >
                          <IconExternal />
                          Live demo
                        </a>
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="project-btn project-btn--ghost"
                          data-cursor="interactive"
                        >
                          <IconGithub />
                          GitHub
                        </a>
                      </div>
                    </div>
                  </div>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>

        {/* SKILLS */}
        <section className="section" id="skills">
          <div className="container">
            <FadeUp>
              <h2 className="section-eyebrow">— Technical Arsenal</h2>
              <h3 className="section-heading">Tools of the trade</h3>
            </FadeUp>

            <div className="skills-grid">
              {[
                { name: "Java", tag: "Backend / Core", icon: "J", color: "#E76F00" },
                { name: "C", tag: "Programming", icon: "C", color: "#A8B9CC" },
                { name: "SQL", tag: "Database", icon: "DB", color: "#336791" },
                { name: "HTML", tag: "Frontend", icon: "H5", color: "#E34F26" },
                { name: "CSS", tag: "Styling", icon: "C3", color: "#1572B6" }
              ].map((skill, idx) => (
                <FadeUp delay={idx * 0.05} key={idx} className="skill-card">
                  <div className="skill-icon" style={{ background: skill.color }}>{skill.icon}</div>
                  <div>
                    <div className="skill-name">{skill.name}</div>
                    <div className="skill-tag">{skill.tag}</div>
                  </div>
                </FadeUp>
              ))}

              <FadeUp delay={0.25} className="skill-card dashed">
                <div className="skill-icon" style={{ background: "transparent", border: "1px dashed #fff" }}>☁️</div>
                <div>
                  <div className="skill-name">Cloud Tech</div>
                  <div className="skill-tag">Currently learning</div>
                </div>
              </FadeUp>
            </div>
          </div>
        </section>

        {/* EDUCATION & CERTS */}
        <section className="section" id="certs">
          <div className="container">
            <FadeUp>
              <h2 className="section-eyebrow">— Background</h2>
              <h3 className="section-heading">Education & Certifications</h3>
            </FadeUp>

            <div className="about-grid" style={{ marginBottom: "60px" }}>
              <div className="edu-stack">
                {[
                  { label: "Degree", title: "Loyola ICAM College of Engineering & Tech", desc: "B.Tech Computer Science" },
                  { label: "Diploma", title: "Vivekananda Polytechnic College", desc: "Computer Engineering" },
                  { label: "Schooling", title: "Jawahar Higher Secondary School", desc: "CBSE Board" }
                ].map((edu, idx) => (
                  <FadeUp delay={idx * 0.1} key={idx} className="edu-card">
                    <div className="edu-label">{edu.label}</div>
                    <div className="edu-info">
                      <h3>{edu.title}</h3>
                      <p>{edu.desc}</p>
                    </div>
                  </FadeUp>
                ))}
              </div>
            </div>

            <div className="certs-grid">
              {[
                { title: "Java Development", desc: "Comprehensive training in core Java and object-oriented programming principles." },
                { title: "Data Structures & Algorithms", desc: "Advanced problem solving techniques and algorithm optimization." },
                { title: "Cloud Technology", desc: "Foundational concepts in cloud computing and modern infrastructure." }
              ].map((cert, idx) => (
                <FadeUp delay={idx * 0.1} key={idx} className="cert-card">
                  <div className="cert-glow" style={{ background: ['var(--purple)', 'var(--pink)', 'var(--cyan)'][idx] }}></div>
                  <h3>{cert.title}</h3>
                  <p>{cert.desc}</p>
                </FadeUp>
              ))}
            </div>
          </div>
        </section>


        {/* QUOTE */}
        <section className="quote-section">
          <div className="container">
            <FadeUp>
              <div className="quote-mark gradient-text">"</div>
              <p className="quote-text">
                Technology never stops changing, and neither should we. Curiosity is the best tool a developer can have.
              </p>
              <div className="quote-author">— Willi Carter Prabhu</div>
            </FadeUp>
          </div>
        </section>

        {/* CTA BANNER */}
        <section className="section">
          <div className="container">
            <FadeUp>
              <div className="cta-banner">
                <h2>Have an internship or project in mind? Let's build it together.</h2>
                <a href="#contact" className="btn-dark">Reach Out Now</a>
              </div>
            </FadeUp>
          </div>
        </section>

        {/* CONTACT SETION */}
        <section className="section" id="contact">
          <div className="container">
            <FadeUp>
              <h2 className="section-eyebrow">— Contact</h2>
              <h3 className="section-heading">Let's connect</h3>
            </FadeUp>

            <div className="contact-grid">
              <FadeUp className="contact-rows">
                <div className="contact-row">
                  <div className="contact-icon-box">📧</div>
                  <div>
                    <div className="contact-label">Email</div>
                    <div className="contact-value"><a href="mailto:ajaycarter728@gmail.com">ajaycarter728@gmail.com</a></div>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="contact-icon-box">📱</div>
                  <div>
                    <div className="contact-label">Phone</div>
                    <div className="contact-value">+91 84287 01890</div>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="contact-icon-box">📍</div>
                  <div>
                    <div className="contact-label">Location</div>
                    <div className="contact-value">Cuddalore, Tamil Nadu</div>
                  </div>
                </div>
                <div className="contact-row">
                  <div className="contact-icon-box">🔗</div>
                  <div>
                    <div className="contact-label">LinkedIn</div>
                    <div className="contact-value"><a href="#">linkedin.com/in/willicarter</a></div>
                  </div>
                </div>
              </FadeUp>

              <FadeUp delay={0.2} className="contact-form-card">
                <form onSubmit={handleContactSubmit}>
                  <div className="form-group">
                    <label>Name</label>
                    <input
                      type="text"
                      className="form-input"
                      placeholder="John Doe"
                      required
                      value={formData.name}
                      onChange={e => setFormData({ ...formData, name: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Email</label>
                    <input
                      type="email"
                      className="form-input"
                      placeholder="john@example.com"
                      required
                      value={formData.email}
                      onChange={e => setFormData({ ...formData, email: e.target.value })}
                    />
                  </div>
                  <div className="form-group">
                    <label>Message</label>
                    <textarea
                      className="form-input"
                      placeholder="Hello, I'd like to discuss an opportunity..."
                      required
                      value={formData.message}
                      onChange={e => setFormData({ ...formData, message: e.target.value })}
                    ></textarea>
                  </div>
                  <button type="submit" className="btn btn-gradient">
                    {formStatus.type === 'loading' ? 'Sending...' : 'Send Message'}
                  </button>
                  {formStatus.message && (
                    <div className={formStatus.type === 'success' ? 'form-success' : 'form-note'} style={formStatus.type === 'error' ? { color: 'red' } : {}}>
                      {formStatus.type === 'success' && '✓ '} {formStatus.message}
                    </div>
                  )}
                  <div className="form-note">
                    * Note: This form connects to a demo Express backend.
                  </div>
                </form>
              </FadeUp>
            </div>
          </div>
        </section>
      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="container">
          <div className="footer-grid">
            <div>
              <div className="footer-brand">carter<span className="gradient-text">.dev</span></div>
              <p className="footer-blurb">
                Building robust software solutions, eager to learn, and always adapting to modern technology standard.
              </p>
              <div className="footer-socials">
                <a href="#" className="social-icon">IN</a>
                <a href="#" className="social-icon">GH</a>
                <a href="#" className="social-icon">TW</a>
              </div>
            </div>

            <div>
              <div className="footer-heading">Quick Links</div>
              <div className="footer-links">
                <a href="#home">Home</a>
                <a href="#about">About</a>
                <a href="#projects">Experience</a>
              </div>
            </div>

            <div>
              <div className="footer-heading">Contact</div>
              <div className="footer-links">
                <a href="mailto:ajaycarter728@gmail.com">ajaycarter728@gmail.com</a>
                <a href="tel:+918428701890">+91 84287 01890</a>
              </div>
            </div>
          </div>

          <div className="footer-bar">
            &copy; {new Date().getFullYear()} Willi Carter Prabhu. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

export default App;
