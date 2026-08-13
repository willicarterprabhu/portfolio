import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import CustomCursor from './components/CustomCursor';
import profileImg from './assests/profile img.jpeg';

// --- Icons (SVG) ---
const IconSearch = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="11" cy="11" r="8"></circle><line x1="21" y1="21" x2="16.65" y2="16.65"></line></svg>;
const IconUsers = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2"></path><circle cx="9" cy="7" r="4"></circle><path d="M23 21v-2a4 4 0 0 0-3-3.87"></path><path d="M16 3.13a4 4 0 0 1 0 7.75"></path></svg>;
const IconBook = () => <svg width="40" height="40" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"></path><path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"></path></svg>;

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

const AboutSection = () => {
  return (
    <section className="section" id="about">
      <div className="container">
        <FadeUp>
          <h3 className="section-heading">
            <span className="gradient-text-hero">About Me</span>
          </h3>
        </FadeUp>

        <div className="about-grid">
          {/* LEFT COLUMN: Summary & Education */}
          <div className="about-col">
            <FadeUp delay={0.1}>
              <div className="about-summary-card">
                <h4>
                  ☆ I don't just write code — I build with purpose.
                </h4>
                <h4>
                  ☆ I turn ideas into real products and problems into working solutions.
                </h4>
                <h4>
                  ☆ I learn by building, break things by experimenting, and come back better.
                </h4>
                <h4>
                  ☆ From AI to full-stack development, I keep pushing my limits.
                </h4>
                <h4>
                  ☆ No shortcuts. No excuses. Just build, learn, repeat.
                </h4>
              </div>
            </FadeUp>

            <FadeUp delay={0.2} className="education-block">
              <h4 className="about-subheading">Education</h4>
              <div className="timeline">
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h5>Loyola-ICAM College of Engineering and Technology</h5>
                    <p>Degree</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h5>Vivekananda Polytechnic College</h5>
                    <p>Diploma</p>
                  </div>
                </div>
                <div className="timeline-item">
                  <div className="timeline-dot"></div>
                  <div className="timeline-content">
                    <h5>Jawahar Higher Secondary School (CBSE)</h5>
                    <p>Schooling</p>
                  </div>
                </div>
              </div>
            </FadeUp>
          </div>

          {/* RIGHT COLUMN: Skills, Certs, Internship */}
          <div className="about-col">
            
            <FadeUp delay={0.3} className="internship-block">
              <h4 className="about-subheading">Experience</h4>
              <div className="about-card highlight-card" data-cursor="interactive">
                <div className="card-glow"></div>
                <div className="card-eyebrow">Internship</div>
                <h5>NLC India Limited</h5>
                <p>Real-world application development and industry exposure.</p>
              </div>
            </FadeUp>

            <FadeUp delay={0.4} className="skills-block">
              <h4 className="about-subheading">Skills</h4>
              <div className="skills-wrap">
                {['Java', 'C', 'SQL', 'HTML', 'CSS', 'React'].map(skill => (
                  <span key={skill} className="skill-pill" data-cursor="interactive">
                    {skill}
                  </span>
                ))}
              </div>
            </FadeUp>

            <FadeUp delay={0.5} className="certs-block" id="certs">
              <h4 className="about-subheading">Certifications</h4>
              <ul className="certs-list">
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  Java Programming
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  DSA (Data Structures & Algorithms)
                </li>
                <li>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2"><path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline></svg>
                  Cloud Technology
                </li>
              </ul>
            </FadeUp>

          </div>
        </div>
      </div>
    </section>
  );
};

function App() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const roles = ["CS Student", "Java Developer", "Cloud Enthusiast", "Problem Solver"];

  // Contact Form State
  const [formData, setFormData] = useState({ name: '', email: '', message: '' });
  const [formStatus, setFormStatus] = useState({ type: '', message: '' });

  useEffect(() => {
    const interval = setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % roles.length);
    }, 2400);
    return () => clearInterval(interval);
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
      <CustomCursor />
      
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
                <span className="gradient-text-hero">Willi carter </span> <br />
                <span className="gradient-text-hero">Prabhu</span> <br />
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
        <section className="section" id="projects">
          <div className="container">
            <FadeUp>
              <h3 className="section-heading">Projects</h3>
            </FadeUp>

            <div className="zigzag-track">
              {/* SVG connecting spine — smooth S-curve */}
              <svg className="zigzag-spine" viewBox="0 0 100 700" preserveAspectRatio="none" aria-hidden="true">
                <defs>
                  <linearGradient id="zigGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="var(--purple)" />
                    <stop offset="50%" stopColor="var(--pink)" />
                    <stop offset="100%" stopColor="var(--cyan)" />
                  </linearGradient>
                </defs>
                {/* Thick dark road track */}
                <path
                  d="M 28,45 C 28,90 72,88 72,175 C 72,262 28,262 28,350 C 28,438 72,438 72,525 C 72,612 28,612 28,670"
                  fill="none"
                  stroke="rgba(255,255,255,0.04)"
                  strokeWidth="11"
                  strokeLinecap="round"
                />
                {/* Animated dashed center line */}
                <path
                  className="zigzag-dash-line"
                  d="M 28,45 C 28,90 72,88 72,175 C 72,262 28,262 28,350 C 28,438 72,438 72,525 C 72,612 28,612 28,670"
                  fill="none"
                  stroke="url(#zigGrad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeDasharray="10 8"
                />
              </svg>

              {/* Project 01 — far left */}
              <FadeUp pop className="showcase-panel project-pop zz-pos-1">
                <div className="overlay-stat">
                  <div className="stat-card stat-overlay-card">
                    <span className="stat-number">01</span>
                  </div>
                </div>
                <div className="showcase-glow" style={{ background: "var(--purple)" }}></div>
                <div className="showcase-eyebrow">Internship · NLC India Limited</div>
                <h3 className="showcase-title">Smart EC Billing System</h3>
                <p className="showcase-desc">
                  Developed an electricity billing and occupancy management tool during my internship. Streamlined data entry processes and integrated backend logic to compute tariffs dynamically.
                </p>
                <div className="showcase-tags">
                  <span className="tag">Java</span>
                  <span className="tag">HTML</span>
                  <span className="tag">CSS</span>
                </div>
              </FadeUp>

              {/* Project 02 — center-right */}
              <FadeUp pop delay={0.1} className="showcase-panel project-pop zz-pos-2">
                <div className="overlay-stat">
                  <div className="stat-card stat-overlay-card">
                    <span className="stat-number">02</span>
                  </div>
                </div>
                <div className="showcase-glow" style={{ background: "var(--pink)" }}></div>
                <h3 className="showcase-title">Activity Tracker</h3>
                <p className="showcase-desc">
                  GoalTracker is a responsive daily activity application built to monitor habits and goal progression. Built focusing on robust backend state management.
                </p>
                <div className="showcase-tags">
                  <span className="tag">Java</span>
                </div>
              </FadeUp>

              {/* Project 03 — far right */}
              <FadeUp pop delay={0.1} className="showcase-panel project-pop zz-pos-3">
                <div className="overlay-stat">
                  <div className="stat-card stat-overlay-card">
                    <span className="stat-number">03</span>
                  </div>
                </div>
                <div className="showcase-glow" style={{ background: "var(--cyan)" }}></div>
                <h3 className="showcase-title">Bio Spotter</h3>
                <p className="showcase-desc">
                  BioSpotter provides an efficient platform for identifying species and exploring biodiversity through technology.
                </p>
                <div className="showcase-tags">
                  <span className="tag">Java</span>
                  <span className="tag">HTML</span>
                  <span className="tag">CSS</span>
                </div>
              </FadeUp>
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
