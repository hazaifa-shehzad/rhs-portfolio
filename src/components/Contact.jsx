import React, { useState } from 'react';
import {
  Mail,
  Phone,
  MapPin,
  Send,
  Github,
  Linkedin,
  ExternalLink,
} from 'lucide-react';

const Contact = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    message: '',
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log('Form submitted:', formData);
    alert('Message sent successfully!');
    setFormData({ name: '', email: '', message: '' });
  };

  const contactItems = [
    {
      icon: <Mail size={20} />,
      label: 'Email',
      value: 'rajahazaifashehzad@gmail.com',
      href: 'mailto:rajahazaifashehzad@gmail.com',
    },
    {
      icon: <Phone size={20} />,
      label: 'Phone',
      value: '+92 300 1234567',
      href: 'tel:+923001234567',
    },
    {
      icon: <MapPin size={20} />,
      label: 'Location',
      value: 'Islamabad, Pakistan',
    },
  ];

  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com/hazaifa-shehzad', label: 'GitHub' },
    {
      icon: <Linkedin size={20} />,
      href: 'https://www.linkedin.com/in/raja-hazaifa-shehzad',
      label: 'LinkedIn',
    },
    { icon: <ExternalLink size={20} />, href: '#projects', label: 'Projects' },
  ];

  return (
    <section id="contact" className="section contact-section">
      <div className="container">
        <div className="contact-shell">
          <div className="contact-heading">
            <h2 className="section-title">Contact</h2>
            <p className="contact-intro">
              If you have a project, role, or collaboration in mind, send a message and I&apos;ll
              get back to you.
            </p>
          </div>

          <div className="contact-grid">
            <div className="contact-card contact-info">
              <div className="contact-copy">
                <span className="eyebrow">Let&apos;s connect</span>
                <h3>Build something solid.</h3>
                <p>
                  I work on full-stack web products with a focus on clean interfaces, practical
                  architecture, and maintainable code.
                </p>
              </div>

              <div className="contact-list">
                {contactItems.map((item) => (
                  <div className="contact-item" key={item.label}>
                    <div className="contact-icon">{item.icon}</div>
                    <div className="contact-meta">
                      <span className="contact-label">{item.label}</span>
                      {item.href ? (
                        <a href={item.href} className="contact-value">
                          {item.value}
                        </a>
                      ) : (
                        <span className="contact-value">{item.value}</span>
                      )}
                    </div>
                  </div>
                ))}
              </div>

              <div className="social-links">
                {socialLinks.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    className="social-link"
                    target={social.href.startsWith('http') ? '_blank' : undefined}
                    rel={social.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                    aria-label={social.label}
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            <div className="contact-card form-card">
              <form onSubmit={handleSubmit} className="contact-form">
                <div className="form-row">
                  <label className="form-field">
                    <span>Name</span>
                    <input
                      type="text"
                      name="name"
                      placeholder="Your name"
                      value={formData.name}
                      onChange={handleChange}
                      required
                    />
                  </label>

                  <label className="form-field">
                    <span>Email</span>
                    <input
                      type="email"
                      name="email"
                      placeholder="your@email.com"
                      value={formData.email}
                      onChange={handleChange}
                      required
                    />
                  </label>
                </div>

                <label className="form-field">
                  <span>Message</span>
                  <textarea
                    name="message"
                    placeholder="Tell me about your project or opportunity"
                    rows="6"
                    value={formData.message}
                    onChange={handleChange}
                    required
                  ></textarea>
                </label>

                <button type="submit" className="btn btn-primary submit-btn">
                  <Send size={18} />
                  <span>Send Message</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <style jsx>{`
        .contact-section {
          background:
            radial-gradient(circle at top right, rgba(20, 184, 166, 0.12), transparent 35%),
            linear-gradient(180deg, rgba(10, 10, 10, 0.98), rgba(16, 16, 20, 0.98));
        }

        .contact-shell {
          position: relative;
          z-index: 1;
        }

        .contact-heading {
          max-width: 680px;
          margin: 0 auto 3rem;
          text-align: center;
        }

        .contact-intro {
          margin: 0;
          font-size: 1.1rem;
        }

        .contact-grid {
          display: grid;
          grid-template-columns: minmax(280px, 0.95fr) minmax(340px, 1.05fr);
          gap: 2rem;
          align-items: stretch;
        }

        .contact-card {
          background: linear-gradient(180deg, rgba(38, 38, 38, 0.9), rgba(23, 23, 23, 0.95));
          border: 1px solid var(--border);
          border-radius: 1.5rem;
          padding: 2rem;
          box-shadow: var(--shadow);
        }

        .contact-info {
          display: flex;
          flex-direction: column;
          justify-content: space-between;
          gap: 2rem;
        }

        .eyebrow {
          display: inline-block;
          margin-bottom: 0.75rem;
          color: var(--accent-teal);
          font-size: 0.9rem;
          font-weight: 700;
          letter-spacing: 0.08em;
          text-transform: uppercase;
        }

        .contact-copy h3 {
          margin-bottom: 1rem;
          color: var(--text-primary);
        }

        .contact-copy p {
          margin: 0;
        }

        .contact-list {
          display: grid;
          gap: 1rem;
        }

        .contact-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          padding: 1rem;
          background: rgba(255, 255, 255, 0.03);
          border: 1px solid rgba(255, 255, 255, 0.06);
          border-radius: 1rem;
        }

        .contact-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          flex-shrink: 0;
          border-radius: 0.9rem;
          background: rgba(20, 184, 166, 0.12);
          color: var(--accent-teal);
        }

        .contact-meta {
          display: grid;
          gap: 0.2rem;
        }

        .contact-label {
          color: var(--text-secondary);
          font-size: 0.85rem;
          text-transform: uppercase;
          letter-spacing: 0.06em;
        }

        .contact-value {
          color: var(--text-primary);
          text-decoration: none;
          word-break: break-word;
          transition: color 0.3s ease;
        }

        a.contact-value:hover {
          color: var(--accent-teal);
        }

        .social-links {
          display: flex;
          gap: 1rem;
          flex-wrap: wrap;
        }

        .social-link {
          display: inline-flex;
          align-items: center;
          justify-content: center;
          width: 48px;
          height: 48px;
          border-radius: 999px;
          border: 1px solid var(--border);
          background: rgba(255, 255, 255, 0.04);
          color: var(--text-primary);
          text-decoration: none;
          transition: all 0.3s ease;
        }

        .social-link:hover {
          color: white;
          background: var(--gradient);
          transform: translateY(-2px);
        }

        .contact-form {
          display: grid;
          gap: 1.25rem;
          height: 100%;
        }

        .form-row {
          display: grid;
          grid-template-columns: repeat(2, minmax(0, 1fr));
          gap: 1rem;
        }

        .form-field {
          display: grid;
          gap: 0.6rem;
        }

        .form-field span {
          color: var(--text-primary);
          font-size: 0.95rem;
          font-weight: 600;
        }

        .form-field input,
        .form-field textarea {
          width: 100%;
          border: 1px solid rgba(255, 255, 255, 0.1);
          border-radius: 0.9rem;
          background: rgba(10, 10, 10, 0.8);
          color: var(--text-primary);
          padding: 0.95rem 1rem;
          font: inherit;
          transition: border-color 0.3s ease, box-shadow 0.3s ease, background 0.3s ease;
          resize: vertical;
        }

        .form-field input::placeholder,
        .form-field textarea::placeholder {
          color: rgba(255, 255, 255, 0.38);
        }

        .form-field input:focus,
        .form-field textarea:focus {
          outline: none;
          border-color: rgba(20, 184, 166, 0.7);
          box-shadow: 0 0 0 4px rgba(20, 184, 166, 0.12);
          background: rgba(10, 10, 10, 0.95);
        }

        .submit-btn {
          justify-content: center;
          width: 100%;
          margin-top: auto;
        }

        @media (max-width: 900px) {
          .contact-grid {
            grid-template-columns: 1fr;
          }
        }

        @media (max-width: 640px) {
          .contact-card {
            padding: 1.5rem;
          }

          .form-row {
            grid-template-columns: 1fr;
          }
        }
      `}</style>
    </section>
  );
};

export default Contact;
