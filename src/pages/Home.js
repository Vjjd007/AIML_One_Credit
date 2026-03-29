import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import vijayImg from '../assets/vijay.png';
import './Home.css';

// Animated typing component
const TypeWriter = ({ texts, speed = 80 }) => {
  const [displayText, setDisplayText] = useState('');
  const [textIdx, setTextIdx] = useState(0);
  const [charIdx, setCharIdx] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = texts[textIdx];
    const timer = setTimeout(() => {
      if (!deleting) {
        if (charIdx < current.length) {
          setDisplayText(current.slice(0, charIdx + 1));
          setCharIdx(c => c + 1);
        } else {
          setTimeout(() => setDeleting(true), 1800);
        }
      } else {
        if (charIdx > 0) {
          setDisplayText(current.slice(0, charIdx - 1));
          setCharIdx(c => c - 1);
        } else {
          setDeleting(false);
          setTextIdx(i => (i + 1) % texts.length);
        }
      }
    }, deleting ? speed / 2 : speed);

    return () => clearTimeout(timer);
  }, [charIdx, deleting, textIdx, texts, speed]);

  return (
    <span className="typewriter">
      {displayText}
      <span className="cursor-blink">|</span>
    </span>
  );
};

// Floating particles
const Particles = () => {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let W = canvas.width = window.innerWidth;
    let H = canvas.height = window.innerHeight;
    let animId;

    const particles = Array.from({ length: 80 }, () => ({
      x: Math.random() * W,
      y: Math.random() * H,
      r: Math.random() * 2 + 0.5,
      vx: (Math.random() - 0.5) * 0.4,
      vy: (Math.random() - 0.5) * 0.4,
      opacity: Math.random() * 0.5 + 0.1,
      color: Math.random() > 0.5 ? '108,99,255' : '0,212,170',
    }));

    const draw = () => {
      ctx.clearRect(0, 0, W, H);

      // Draw connections
      particles.forEach((p, i) => {
        particles.slice(i + 1).forEach(q => {
          const dist = Math.hypot(p.x - q.x, p.y - q.y);
          if (dist < 120) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(108,99,255,${0.08 * (1 - dist / 120)})`;
            ctx.lineWidth = 0.5;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        });
      });

      // Draw particles
      particles.forEach(p => {
        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(${p.color},${p.opacity})`;
        ctx.fill();

        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0 || p.x > W) p.vx *= -1;
        if (p.y < 0 || p.y > H) p.vy *= -1;
      });

      animId = requestAnimationFrame(draw);
    };

    draw();

    const onResize = () => {
      W = canvas.width = window.innerWidth;
      H = canvas.height = window.innerHeight;
    };
    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
    };
  }, []);

  return <canvas ref={canvasRef} className="particles-canvas" />;
};

const Home = () => {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const t = setTimeout(() => setVisible(true), 100);
    return () => clearTimeout(t);
  }, []);

  const stats = [
    { num: '3+', label: 'Projects Built' },
    { num: '6+', label: 'Certifications' },
    { num: '7.35', label: 'CGPA Score' },
    { num: '2027', label: 'Graduating Year' },
  ];

  const techStack = ['Python', 'C++', 'Java', 'HTML', 'CSS', 'JavaScript', 'IoT', 'ML', 'Raspberry Pi', 'MATLAB'];

  return (
    <div className={`home grid-bg ${visible ? 'visible' : ''}`}>
      <Particles />

      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-left">
            <div className="hero-badge">
              <span className="glow-dot" />
              <span>Available for Internship</span>
            </div>

            <h1 className="hero-name">
              <span className="greeting">Hello, I'm</span>
              <span className="name-main">VIJAY E</span>
            </h1>

            <div className="hero-role">
              <TypeWriter
                texts={[
                  'AI & ML Engineer',
                  'Web Developer',
                  'IoT Innovator',
                  'Problem Solver',
                ]}
              />
            </div>

            <p className="hero-bio">
              A passionate engineering student from Tamil Nadu crafting intelligent systems
              that merge <span className="text-accent">Artificial Intelligence</span> with
              real-world impact. Currently pursuing B.E. in AI & ML at KSRCT.
            </p>

            <div className="hero-actions">
              <Link to="/projects" className="btn btn-primary">
                <span>View Projects</span>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Link>
              <Link to="/contact" className="btn btn-outline">
                <span>Get in Touch</span>
              </Link>
            </div>

            <div className="hero-socials">
              <a href="mailto:vjjdvjjd0@gmail.com" className="social-link" title="Email">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <rect x="2" y="4" width="20" height="16" rx="2"/>
                  <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
                </svg>
              </a>
              <a href="tel:7708347705" className="social-link" title="Phone">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.08 3.4 2 2 0 0 1 3.05 1.2h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16h1z"/>
                </svg>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="hero-img-container">
              <div className="img-ring ring-1" />
              <div className="img-ring ring-2" />
              <div className="img-ring ring-3" />
              <div className="hero-img-wrapper">
                <img src={vijayImg} alt="Vijay E" className="hero-img" />
                <div className="img-overlay" />
              </div>
              <div className="floating-badge badge-1">
                <span>🤖</span>
                <span>AI & ML</span>
              </div>
              <div className="floating-badge badge-2">
                <span>💻</span>
                <span>Web Dev</span>
              </div>
              <div className="floating-badge badge-3">
                <span>🔬</span>
                <span>IoT</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats */}
        <div className="stats-strip">
          {stats.map(({ num, label }) => (
            <div className="stat-item" key={label}>
              <span className="stat-num">{num}</span>
              <span className="stat-label">{label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Tech Stack Marquee */}
      <section className="tech-section">
        <div className="section-tag">Tech Stack</div>
        <div className="marquee-track">
          <div className="marquee-content">
            {[...techStack, ...techStack].map((tech, i) => (
              <span className="marquee-item" key={i}>
                <span className="marquee-dot" />
                {tech}
              </span>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Projects Preview */}
      <section className="home-preview">
        <div className="preview-header">
          <div>
            <div className="section-tag">Featured Work</div>
            <h2 className="section-title">
              What I've <span className="highlight">Built</span>
            </h2>
          </div>
          <Link to="/projects" className="btn btn-outline">
            All Projects →
          </Link>
        </div>

        <div className="preview-grid">
          <div className="preview-card card">
            <div className="card-icon">📱</div>
            <h3>Phono Kit</h3>
            <p>Assistive learning device for speech-challenged individuals using Raspberry Pi 5 & Python</p>
            <div className="card-tags">
              <span>Python</span><span>Raspberry Pi</span><span>C++</span>
            </div>
          </div>
          <div className="preview-card card">
            <div className="card-icon">🌊</div>
            <h3>River Monitor</h3>
            <p>IoT-based river pollution detection & alert system with real-time cloud monitoring</p>
            <div className="card-tags">
              <span>IoT</span><span>GSM</span><span>Cloud</span>
            </div>
          </div>
          <div className="preview-card card">
            <div className="card-icon">🔍</div>
            <h3>Fake Cert Detector</h3>
            <p>ML-powered certificate forgery detection using image forensics & authenticity classification</p>
            <div className="card-tags">
              <span>ML</span><span>Python</span><span>CV</span>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="cta-section">
        <div className="cta-inner">
          <div className="cta-glow" />
          <h2 className="cta-title">
            Let's Build Something <span className="highlight">Extraordinary</span>
          </h2>
          <p>Open to internship opportunities, collaborations, and exciting projects.</p>
          <Link to="/contact" className="btn btn-primary">
            Start a Conversation
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
        </div>
      </section>

      {/* Footer */}
      <footer className="home-footer">
        <span>Crafted with ❤️ by Vijay E</span>
        <span>© 2025 All Rights Reserved</span>
      </footer>
    </div>
  );
};

export default Home;
