import React, { useState } from 'react';
import './Projects.css';

const projects = [
  {
    id: 1,
    title: 'Phono Kit',
    subtitle: 'Assistive Learning Device for Speech-Challenged Individuals',
    category: 'IoT & Hardware',
    icon: '📱',
    color: '#6c63ff',
    gradient: 'linear-gradient(135deg, #6c63ff22, #8b7fff11)',
    description:
      'A toy-shaped interactive assistive device helping physically challenged individuals with speech and pronunciation difficulties. Features gamified learning with points and star-based rewards to motivate regular practice.',
    features: [
      'Word display & reading practice system',
      'Points and star-based reward system',
      'Mobile application connectivity',
      'Real-time monitoring',
      'Rechargeable battery with USB charging',
    ],
    tech: ['Python', 'C++', 'Raspberry Pi 5', 'Microphone', 'Speaker', 'Display Module'],
    impact: 'Empowering Speech-Impaired Individuals',
    status: 'Completed',
  },
  {
    id: 2,
    title: 'River Pollution Monitor',
    subtitle: 'IoT-Based River Pollution Detection & Alert System',
    category: 'IoT & Environment',
    icon: '🌊',
    color: '#00d4aa',
    gradient: 'linear-gradient(135deg, #00d4aa22, #00f5c811)',
    description:
      'An IoT-based system that detects river water pollution from illegal industrial discharge. Continuously monitors water quality parameters and triggers automatic alerts with location details to authorities.',
    features: [
      'Real-time pH, temperature & turbidity monitoring',
      'Automatic GSM alert to District Collector',
      'Live GPS location in alerts',
      'Cloud database for sensor data',
      'Battery backup for continuous operation',
    ],
    tech: ['Raspberry Pi 5', 'GSM Module', 'IoT Sensors', 'Cloud DB', 'Ethernet', 'Python'],
    impact: 'Environmental Protection & Enforcement',
    status: 'Completed',
  },
  {
    id: 3,
    title: 'Fake Certificate Detector',
    subtitle: 'AI-Based Certificate Forgery Detection Using Image Forensics',
    category: 'AI & Machine Learning',
    icon: '🔍',
    color: '#ff6b6b',
    gradient: 'linear-gradient(135deg, #ff6b6b22, #ff9e9e11)',
    description:
      'A machine learning model that detects tampered or forged certificates from uploaded PDF documents. Applies image forensic analysis to identify manipulation and generates authenticity reports.',
    features: [
      'PDF to image conversion pipeline',
      'Image forensic analysis for tampering',
      'Feature extraction & classification',
      'Real/Fake authenticity reports',
      'Automated verification workflow',
    ],
    tech: ['Python', 'Machine Learning', 'OpenCV', 'PIL', 'Image Forensics', 'scikit-learn'],
    impact: 'Fighting Document Fraud with AI',
    status: 'Completed',
  },
];

const ProjectCard = ({ project, index }) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div
      className={`project-card ${expanded ? 'expanded' : ''}`}
      style={{ animationDelay: `${index * 0.15}s` }}
    >
      <div className="project-card-inner" style={{ background: project.gradient }}>
        <div className="project-header">
          <div className="project-icon" style={{ color: project.color }}>{project.icon}</div>
          <div className="project-meta">
            <span className="project-category" style={{ color: project.color }}>
              {project.category}
            </span>
            <span className={`project-status ${project.status.toLowerCase()}`}>
              ● {project.status}
            </span>
          </div>
        </div>

        <h3 className="project-title">{project.title}</h3>
        <p className="project-subtitle">{project.subtitle}</p>
        <p className="project-desc">{project.description}</p>

        {expanded && (
          <div className="project-details">
            <div className="features-section">
              <h4>Key Features</h4>
              <ul>
                {project.features.map((f, i) => (
                  <li key={i}>
                    <span className="feature-dot" style={{ background: project.color }} />
                    {f}
                  </li>
                ))}
              </ul>
            </div>

            <div className="impact-badge" style={{ borderColor: project.color, color: project.color }}>
              <span>🎯</span> {project.impact}
            </div>
          </div>
        )}

        <div className="project-tech">
          {project.tech.slice(0, expanded ? undefined : 4).map(t => (
            <span className="tech-tag" key={t} style={{ borderColor: `${project.color}44`, color: project.color }}>
              {t}
            </span>
          ))}
          {!expanded && project.tech.length > 4 && (
            <span className="tech-more">+{project.tech.length - 4}</span>
          )}
        </div>

        <button
          className="project-toggle"
          onClick={() => setExpanded(!expanded)}
          style={{ color: project.color, borderColor: `${project.color}44` }}
        >
          {expanded ? '↑ Show Less' : '↓ View Details'}
        </button>
      </div>
    </div>
  );
};

const Projects = () => {
  return (
    <div className="projects-page">
      {/* Header */}
      <section className="projects-hero grid-bg">
        <div className="projects-hero-inner">
          <div className="section-tag">My Work</div>
          <h1 className="section-title">
            Projects That <span className="highlight">Matter</span>
          </h1>
          <p className="projects-lead">
            Every project I build aims to solve real problems and create meaningful impact.
            From assistive technology to environmental monitoring and AI-powered security.
          </p>

          <div className="project-stats">
            <div className="ps-item">
              <span className="ps-num">3</span>
              <span className="ps-label">Projects Completed</span>
            </div>
            <div className="ps-divider" />
            <div className="ps-item">
              <span className="ps-num">3</span>
              <span className="ps-label">Domains Covered</span>
            </div>
            <div className="ps-divider" />
            <div className="ps-item">
              <span className="ps-num">10+</span>
              <span className="ps-label">Technologies Used</span>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="projects-grid-section">
        <div className="projects-grid-inner">
          <div className="projects-grid">
            {projects.map((project, i) => (
              <ProjectCard key={project.id} project={project} index={i} />
            ))}
          </div>
        </div>
      </section>

      {/* Domain Expertise */}
      <section className="domains-section grid-bg">
        <div className="domains-inner">
          <div className="section-tag">Domain Expertise</div>
          <h2 className="section-title">Areas of <span className="highlight">Specialization</span></h2>

          <div className="domains-grid">
            {[
              { icon: '🤖', title: 'Artificial Intelligence', desc: 'Machine learning models, image classification, data analysis and intelligent automation systems.', color: '#6c63ff' },
              { icon: '🔧', title: 'IoT & Hardware', desc: 'Raspberry Pi integration, sensor networks, GSM communication and embedded systems.', color: '#00d4aa' },
              { icon: '🌐', title: 'Web Development', desc: 'Building responsive, modern web interfaces using HTML, CSS, and JavaScript.', color: '#ff6b6b' },
              { icon: '🛡️', title: 'Cybersecurity', desc: 'Foundational knowledge in cyber security practices and secure system design.', color: '#ffd700' },
            ].map(({ icon, title, desc, color }) => (
              <div className="domain-card card" key={title}>
                <div className="domain-icon" style={{ color }}>{icon}</div>
                <h3 className="domain-title" style={{ color }}>{title}</h3>
                <p className="domain-desc">{desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Collaborate */}
      <section className="collab-section">
        <div className="collab-inner">
          <div className="collab-glow" />
          <h2 className="collab-title">
            Have a Project Idea? <span className="highlight">Let's Collaborate!</span>
          </h2>
          <p>I'm always eager to work on innovative projects and tackle challenging problems.</p>
          <a href="mailto:vjjdvjjd0@gmail.com" className="btn btn-primary">
            <span>📧</span>
            <span>vjjdvjjd0@gmail.com</span>
          </a>
        </div>
      </section>
    </div>
  );
};

export default Projects;
