import React, { useEffect, useRef, useState } from 'react';
import vijayImg from '../assets/vijay.png';
import './About.css';

// Skill bar component
const SkillBar = ({ name, level, color = 'var(--accent)', delay = 0 }) => {
  const [width, setWidth] = useState(0);
  const ref = useRef(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setTimeout(() => setWidth(level), delay);
        }
      },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [level, delay]);

  return (
    <div className="skill-item" ref={ref}>
      <div className="skill-header">
        <span className="skill-name">{name}</span>
        <span className="skill-percent">{level}%</span>
      </div>
      <div className="skill-track">
        <div
          className="skill-fill"
          style={{
            width: `${width}%`,
            background: color,
            transition: `width 1.2s cubic-bezier(0.25, 0.46, 0.45, 0.94) ${delay}ms`,
          }}
        />
      </div>
    </div>
  );
};

// Animated counter
const Counter = ({ end, label }) => {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const animated = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !animated.current) {
        animated.current = true;
        let start = 0;
        const step = end / 50;
        const timer = setInterval(() => {
          start += step;
          if (start >= end) { setCount(end); clearInterval(timer); }
          else setCount(Math.floor(start));
        }, 30);
      }
    });
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [end]);

  return (
    <div className="counter-item" ref={ref}>
      <span className="counter-num">{count}+</span>
      <span className="counter-label">{label}</span>
    </div>
  );
};

const About = () => {
  const certifications = [
    { name: 'Practical Cyber Security', org: 'NPTEL', icon: '🛡️' },
    { name: 'Incubation & Entrepreneurship', org: 'NPTEL', icon: '🚀' },
    { name: 'Education for Sustainable Development', org: 'NPTEL', icon: '🌱' },
    { name: 'MATLAB Certification', org: 'Oracle', icon: '📊' },
    { name: 'ORAMP Certification', org: 'MATLAB', icon: '🔬' },
    { name: 'Workshop Participation', org: 'Various', icon: '🏆' },
  ];

  const softSkills = [
    { icon: '🤝', name: 'Teamwork', desc: 'Collaborative team player' },
    { icon: '🧩', name: 'Problem Solving', desc: 'Analytical thinker' },
    { icon: '⚡', name: 'Decision Making', desc: 'Decisive & confident' },
    { icon: '💬', name: 'Communication', desc: 'Clear & effective' },
  ];

  const timeline = [
    {
      year: '2023 – Present',
      title: 'B.E. – AI & Machine Learning',
      org: 'K.S. Rangasamy College of Technology, Tiruchengode',
      detail: 'CGPA: 7.35 | Currently in 3rd Year',
      icon: '🎓',
    },
    {
      year: '2021 – 2023',
      title: 'Higher Secondary Education (HSC)',
      org: 'URC Palaniammal Matric Higher Secondary School, Thindal',
      detail: 'Percentage: 79.9%',
      icon: '🏫',
    },
  ];

  return (
    <div className="about-page">
      {/* Hero */}
      <section className="about-hero grid-bg">
        <div className="about-hero-inner">
          <div className="about-hero-text">
            <div className="section-tag">About Me</div>
            <h1 className="section-title">
              Passionate about <br />
              <span className="highlight">AI-Driven</span> Solutions
            </h1>
            <p className="about-bio">
              I'm <strong>Vijay E</strong>, a 3rd-year B.E. student specializing in
              Artificial Intelligence & Machine Learning at KSRCT, Tiruchengode.
              My passion lies at the intersection of intelligent systems, hardware innovation,
              and real-world problem solving.
            </p>
            <p className="about-bio">
              From building assistive devices for speech-challenged individuals to
              developing IoT-based environmental monitoring systems, I thrive on
              creating technology that makes a meaningful difference in people's lives.
            </p>

            <div className="about-info-grid">
              <div className="info-item">
                <span className="info-label">Location</span>
                <span className="info-value">📍 Erode, Tamil Nadu</span>
              </div>
              <div className="info-item">
                <span className="info-label">Email</span>
                <span className="info-value">✉️ vjjdvjjd0@gmail.com</span>
              </div>
              <div className="info-item">
                <span className="info-label">Phone</span>
                <span className="info-value">📞 7708347705</span>
              </div>
              <div className="info-item">
                <span className="info-label">Status</span>
                <span className="info-value available">🟢 Open to Opportunities</span>
              </div>
            </div>
          </div>

          <div className="about-hero-img">
            <div className="about-img-frame">
              <img src={vijayImg} alt="Vijay E" />
              <div className="frame-corner top-left" />
              <div className="frame-corner top-right" />
              <div className="frame-corner bottom-left" />
              <div className="frame-corner bottom-right" />
            </div>
            <div className="about-counters">
              <Counter end={3} label="Projects" />
              <Counter end={6} label="Certificates" />
              <Counter end={2} label="Languages" />
            </div>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="skills-section">
        <div className="skills-inner">
          <div className="section-tag">Skills & Expertise</div>
          <h2 className="section-title">Technical <span className="highlight">Proficiency</span></h2>

          <div className="skills-grid">
            <div className="skills-col">
              <h3 className="skills-cat">
                <span className="cat-icon">💻</span> Programming Languages
              </h3>
              <SkillBar name="Python" level={72} color="linear-gradient(90deg, #6c63ff, #8b7fff)" delay={0} />
              <SkillBar name="C++" level={65} color="linear-gradient(90deg, #ff6b6b, #ff9e9e)" delay={100} />
              <SkillBar name="Java" level={55} color="linear-gradient(90deg, #00d4aa, #00f5c8)" delay={200} />
            </div>

            <div className="skills-col">
              <h3 className="skills-cat">
                <span className="cat-icon">🌐</span> Web Technologies
              </h3>
              <SkillBar name="HTML" level={80} color="linear-gradient(90deg, #6c63ff, #8b7fff)" delay={0} />
              <SkillBar name="CSS" level={75} color="linear-gradient(90deg, #ff6b6b, #ff9e9e)" delay={100} />
              <SkillBar name="JavaScript" level={65} color="linear-gradient(90deg, #00d4aa, #00f5c8)" delay={200} />
            </div>

            <div className="skills-col">
              <h3 className="skills-cat">
                <span className="cat-icon">🔧</span> Hardware & IoT
              </h3>
              <SkillBar name="Raspberry Pi" level={70} color="linear-gradient(90deg, #6c63ff, #8b7fff)" delay={0} />
              <SkillBar name="IoT Sensors" level={68} color="linear-gradient(90deg, #ff6b6b, #ff9e9e)" delay={100} />
              <SkillBar name="MATLAB" level={60} color="linear-gradient(90deg, #00d4aa, #00f5c8)" delay={200} />
            </div>
          </div>

          {/* Soft Skills */}
          <div className="soft-skills">
            <h3 className="skills-cat" style={{ marginBottom: '24px' }}>
              <span className="cat-icon">🧠</span> Soft Skills
            </h3>
            <div className="soft-grid">
              {softSkills.map(({ icon, name, desc }) => (
                <div className="soft-card card" key={name}>
                  <div className="soft-icon">{icon}</div>
                  <div className="soft-name">{name}</div>
                  <div className="soft-desc">{desc}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Education Timeline */}
      <section className="education-section grid-bg">
        <div className="edu-inner">
          <div className="section-tag">Education</div>
          <h2 className="section-title">Academic <span className="highlight">Journey</span></h2>

          <div className="timeline">
            {timeline.map((item, i) => (
              <div className="timeline-item" key={i}>
                <div className="timeline-icon">{item.icon}</div>
                <div className="timeline-line" />
                <div className="timeline-card card">
                  <div className="timeline-year">{item.year}</div>
                  <h3 className="timeline-title">{item.title}</h3>
                  <div className="timeline-org">{item.org}</div>
                  <div className="timeline-detail">{item.detail}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="certs-section">
        <div className="certs-inner">
          <div className="section-tag">Certifications</div>
          <h2 className="section-title">Professional <span className="highlight">Credentials</span></h2>

          <div className="certs-grid">
            {certifications.map(({ name, org, icon }) => (
              <div className="cert-card card" key={name}>
                <div className="cert-icon">{icon}</div>
                <div className="cert-info">
                  <div className="cert-name">{name}</div>
                  <div className="cert-org">{org}</div>
                </div>
                <div className="cert-badge">✓</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Languages */}
      <section className="lang-section">
        <div className="lang-inner">
          <div className="section-tag">Languages</div>
          <h2 className="section-title">Communication <span className="highlight">Skills</span></h2>
          <div className="lang-grid">
            <div className="lang-card card">
              <div className="lang-flag">🇮🇳</div>
              <div className="lang-name">Tamil</div>
              <div className="lang-level">Native / Mother Tongue</div>
              <div className="lang-bar">
                <div className="lang-fill" style={{ width: '100%' }} />
              </div>
            </div>
            <div className="lang-card card">
              <div className="lang-flag">🇬🇧</div>
              <div className="lang-name">English</div>
              <div className="lang-level">Professional Working Proficiency</div>
              <div className="lang-bar">
                <div className="lang-fill" style={{ width: '80%' }} />
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
