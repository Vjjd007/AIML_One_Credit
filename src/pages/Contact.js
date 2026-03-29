import React, { useState } from 'react';
import './Contact.css';

const Contact = () => {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [submitted, setSubmitted] = useState(false);
  const [focused, setFocused] = useState('');

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const mailtoLink = `mailto:vjjdvjjd0@gmail.com?subject=${encodeURIComponent(form.subject || 'Contact from Portfolio')}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\n\nMessage:\n${form.message}`)}`;
    window.location.href = mailtoLink;
    setSubmitted(true);
    setTimeout(() => setSubmitted(false), 4000);
  };

  const contactInfo = [
    {
      icon: '📧',
      label: 'Email',
      value: 'vjjdvjjd0@gmail.com',
      href: 'mailto:vjjdvjjd0@gmail.com',
      color: '#6c63ff',
    },
    {
      icon: '📞',
      label: 'Phone',
      value: '+91 7708347705',
      href: 'tel:7708347705',
      color: '#00d4aa',
    },
    {
      icon: '📍',
      label: 'Location',
      value: 'Erode, Tamil Nadu, India',
      href: 'https://maps.google.com/?q=Erode,TamilNadu',
      color: '#ff6b6b',
    },
    {
      icon: '🎓',
      label: 'College',
      value: 'KSRCT, Tiruchengode',
      href: '#',
      color: '#ffd700',
    },
  ];

  const faqs = [
    {
      q: 'Are you available for internships?',
      a: 'Yes! I am actively looking for internship opportunities in AI/ML, Web Development, and IoT domains.',
    },
    {
      q: 'Can you collaborate on open-source projects?',
      a: 'Absolutely! I love contributing to meaningful open-source projects that create real impact.',
    },
    {
      q: 'What is your typical response time?',
      a: 'I usually respond within 24-48 hours. For urgent matters, calling is the fastest way to reach me.',
    },
  ];

  return (
    <div className="contact-page">
      {/* Header */}
      <section className="contact-hero grid-bg">
        <div className="contact-hero-inner">
          <div className="section-tag">Get In Touch</div>
          <h1 className="section-title">
            Let's <span className="highlight">Connect</span>
          </h1>
          <p className="contact-lead">
            Whether you have a project idea, an internship opportunity, or just want to say hi —
            my inbox is always open. I'll get back to you as soon as possible.
          </p>
        </div>
      </section>

      {/* Main Content */}
      <section className="contact-main">
        <div className="contact-main-inner">
          {/* Contact Info */}
          <div className="contact-left">
            <h2 className="contact-section-title">Contact Info</h2>
            <p className="contact-info-lead">
              Reach me through any of these channels. I'm most responsive via email.
            </p>

            <div className="contact-cards">
              {contactInfo.map(({ icon, label, value, href, color }) => (
                <a
                  href={href}
                  className="contact-card"
                  key={label}
                  target={href.startsWith('http') ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                >
                  <div className="contact-card-icon" style={{ color, background: `${color}15`, border: `1px solid ${color}33` }}>
                    {icon}
                  </div>
                  <div className="contact-card-info">
                    <div className="contact-card-label">{label}</div>
                    <div className="contact-card-value">{value}</div>
                  </div>
                  <div className="contact-card-arrow" style={{ color }}>→</div>
                </a>
              ))}
            </div>

            {/* Status */}
            <div className="availability-box">
              <div className="avail-header">
                <span className="glow-dot" />
                <span>Current Status</span>
              </div>
              <h3>Open to Opportunities</h3>
              <p>Actively seeking internships in AI/ML, IoT, and Web Development. Available for part-time collaborations.</p>
              <div className="avail-tags">
                <span>Internship</span>
                <span>Part-time</span>
                <span>Collaboration</span>
              </div>
            </div>

            {/* FAQs */}
            <div className="faq-section">
              <h3 className="faq-title">Quick FAQs</h3>
              {faqs.map(({ q, a }) => (
                <div className="faq-item" key={q}>
                  <div className="faq-q">{q}</div>
                  <div className="faq-a">{a}</div>
                </div>
              ))}
            </div>
          </div>

          {/* Contact Form */}
          <div className="contact-right">
            <div className="contact-form-wrapper">
              <h2 className="contact-section-title">Send a Message</h2>
              <p className="form-lead">Fill out the form below and I'll get back to you soon.</p>

              {submitted && (
                <div className="form-success">
                  <span>✅</span>
                  <span>Opening your email client... Thank you for reaching out!</span>
                </div>
              )}

              <form className="contact-form" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className={`form-group ${focused === 'name' ? 'focused' : ''} ${form.name ? 'filled' : ''}`}>
                    <label>Your Name</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      onFocus={() => setFocused('name')}
                      onBlur={() => setFocused('')}
                      placeholder="Vijay E"
                      required
                    />
                  </div>
                  <div className={`form-group ${focused === 'email' ? 'focused' : ''} ${form.email ? 'filled' : ''}`}>
                    <label>Email Address</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      onFocus={() => setFocused('email')}
                      onBlur={() => setFocused('')}
                      placeholder="you@example.com"
                      required
                    />
                  </div>
                </div>

                <div className={`form-group ${focused === 'subject' ? 'focused' : ''} ${form.subject ? 'filled' : ''}`}>
                  <label>Subject</label>
                  <input
                    type="text"
                    name="subject"
                    value={form.subject}
                    onChange={handleChange}
                    onFocus={() => setFocused('subject')}
                    onBlur={() => setFocused('')}
                    placeholder="Internship Opportunity / Project Collaboration..."
                  />
                </div>

                <div className={`form-group ${focused === 'message' ? 'focused' : ''} ${form.message ? 'filled' : ''}`}>
                  <label>Message</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    onFocus={() => setFocused('message')}
                    onBlur={() => setFocused('')}
                    placeholder="Tell me about your project or opportunity..."
                    rows={6}
                    required
                  />
                </div>

                <button type="submit" className="btn btn-primary submit-btn">
                  <span>Send Message</span>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="22" y1="2" x2="11" y2="13"/>
                    <polygon points="22 2 15 22 11 13 2 9 22 2"/>
                  </svg>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>

      {/* Map-style Location */}
      <section className="location-section grid-bg">
        <div className="location-inner">
          <div className="section-tag">Location</div>
          <h2 className="section-title">Based in <span className="highlight">Tamil Nadu</span></h2>
          <div className="location-card">
            <div className="location-visual">
              <div className="location-map-placeholder">
                <div className="map-grid">
                  {Array.from({ length: 100 }).map((_, i) => (
                    <div className="map-cell" key={i} />
                  ))}
                </div>
                <div className="map-pin">
                  <div className="pin-body">📍</div>
                  <div className="pin-label">Erode, TN</div>
                  <div className="pin-pulse" />
                </div>
              </div>
            </div>
            <div className="location-info">
              <div className="loc-item">
                <span className="loc-icon">🏙️</span>
                <div>
                  <div className="loc-label">City</div>
                  <div className="loc-value">Erode</div>
                </div>
              </div>
              <div className="loc-item">
                <span className="loc-icon">🗺️</span>
                <div>
                  <div className="loc-label">State</div>
                  <div className="loc-value">Tamil Nadu, India</div>
                </div>
              </div>
              <div className="loc-item">
                <span className="loc-icon">🎓</span>
                <div>
                  <div className="loc-label">College</div>
                  <div className="loc-value">KSRCT, Tiruchengode</div>
                </div>
              </div>
              <div className="loc-item">
                <span className="loc-icon">🌐</span>
                <div>
                  <div className="loc-label">Open to</div>
                  <div className="loc-value">Remote & On-site Roles</div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="contact-footer">
        <div className="footer-inner">
          <div className="footer-brand">
            <span className="footer-logo">
              <span style={{ color: 'var(--accent)' }}>&lt;</span>VE<span style={{ color: 'var(--accent)' }}>/&gt;</span>
            </span>
            <span className="footer-tagline">Building Tomorrow's Solutions Today</span>
          </div>
          <div className="footer-links">
            <a href="mailto:vjjdvjjd0@gmail.com">Email</a>
            <a href="tel:7708347705">Phone</a>
          </div>
          <div className="footer-copy">
            © 2025 Vijay E. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default Contact;
