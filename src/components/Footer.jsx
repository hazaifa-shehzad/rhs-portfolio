import React from 'react';
import { Github, Linkedin, Mail, Heart, ArrowUp } from 'lucide-react';

const Footer = () => {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: <Github size={20} />, href: 'https://github.com/hazaifa-shehzad', label: 'GitHub' },
    { icon: <Linkedin size={20} />, href: 'https://www.linkedin.com/in/raja-hazaifa-shehzad', label: 'LinkedIn' },
    { icon: <Mail size={20} />, href: 'mailto:rajahazaifashehzad@gmail.com', label: 'Email' }
  ];

  const quickLinks = [
    { label: 'Home', href: '#home' },
    { label: 'About', href: '#about' },
    { label: 'Skills', href: '#skills' },
    { label: 'Projects', href: '#projects' },
    { label: 'Experience', href: '#experience' },
    { label: 'Contact', href: '#contact' }
  ];

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-section">
            <div className="footer-brand">
              <h3 className="brand-name">Raja Hazaifa Shehzad</h3>
              <p className="brand-tagline">
                Full-Stack Developer crafting digital experiences with passion and precision.
              </p>
            </div>
          </div>
          
          <div className="footer-section">
            <h4>Quick Links</h4>
            <ul className="footer-links">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href}>{link.label}</a>
                </li>
              ))}
            </ul>
          </div>
          
          <div className="footer-section">
            <h4>Connect</h4>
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
            <div className="availability">
              <div className="availability-indicator"></div>
              <span>Available for new opportunities</span>
            </div>
          </div>
        </div>
        
        <div className="footer-bottom">
          <div className="copyright">
            <p>
              © 2025 Raja Hazaifa Shehzad | All Rights Reserved
            </p>
            <p className="made-with">
              Made with <Heart size={14} className="heart" /> using React & modern web technologies
            </p>
          </div>
          
          <button className="back-to-top" onClick={scrollToTop} aria-label="Back to top">
            <ArrowUp size={20} />
          </button>
        </div>
      </div>
      
      <style jsx>{`
        .footer {
          background: var(--bg-secondary);
          border-top: 1px solid var(--border);
          padding: 4rem 0 2rem;
          position: relative;
          overflow: hidden;
        }
        
        .footer::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 1px;
          background: var(--gradient);
        }
        
        .footer-content {
          display: grid;
          grid-template-columns: 2fr 1fr 1fr;
          gap: 3rem;
          margin-bottom: 3rem;
        }
        
        .footer-section h4 {
          color: var(--text-primary);
          font-size: 1.2rem;
          margin-bottom: 1.5rem;
          font-weight: 600;
        }
        
        .brand-name {
          color: var(--text-primary);
          font-size: 1.5rem;
          font-weight: 700;
          margin-bottom: 1rem;
          background: var(--gradient);
          background-clip: text;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
        }
        
        .brand-tagline {
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0;
        }
        
        .footer-links {
          list-style: none;
          padding: 0;
          margin: 0;
        }
        
        .footer-links li {
          margin-bottom: 0.75rem;
        }
        
        .footer-links a {
          color: var(--text-secondary);
          text-decoration: none;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .footer-links a:hover {
          color: var(--accent-teal);
          transform: translateX(5px);
        }
        
        .footer-links a::before {
          content: '';
          position: absolute;
          left: -15px;
          top: 50%;
          transform: translateY(-50%);
          width: 6px;
          height: 6px;
          background: var(--accent-teal);
          border-radius: 50%;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .footer-links a:hover::before {
          opacity: 1;
        }
        
        .social-links {
          display: flex;
          gap: 1rem;
          margin-bottom: 2rem;
        }
        
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 45px;
          height: 45px;
          background: var(--bg-card);
          color: var(--text-primary);
          border: 1px solid var(--border);
          border-radius: 50%;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .social-link:hover {
          background: var(--gradient);
          color: white;
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(20, 184, 166, 0.3);
        }
        
        .availability {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: #22C55E;
          font-size: 0.9rem;
          font-weight: 500;
        }
        
        .availability-indicator {
          width: 8px;
          height: 8px;
          background: #22C55E;
          border-radius: 50%;
          animation: pulse 2s ease-in-out infinite;
        }
        
        .footer-bottom {
          display: flex;
          justify-content: space-between;
          align-items: center;
          padding-top: 2rem;
          border-top: 1px solid var(--border);
        }
        
        .copyright {
          color: var(--text-secondary);
        }
        
        .copyright p {
          margin: 0;
          font-size: 0.9rem;
        }
        
        .made-with {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          margin-top: 0.5rem !important;
        }
        
        .heart {
          color: #EF4444;
          animation: heartbeat 1.5s ease-in-out infinite;
        }
        
        @keyframes heartbeat {
          0%, 50%, 100% { transform: scale(1); }
          25%, 75% { transform: scale(1.1); }
        }
        
        .back-to-top {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          background: var(--gradient);
          color: white;
          border: none;
          border-radius: 50%;
          cursor: pointer;
          transition: all 0.3s ease;
        }
        
        .back-to-top:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(20, 184, 166, 0.4);
        }
        
        @media (max-width: 1024px) {
          .footer-content {
            grid-template-columns: 1fr 1fr;
          }
          
          .footer-section:first-child {
            grid-column: 1 / -1;
          }
        }
        
        @media (max-width: 768px) {
          .footer {
            padding: 3rem 0 2rem;
          }
          
          .footer-content {
            grid-template-columns: 1fr;
            gap: 2rem;
          }
          
          .footer-section:first-child {
            grid-column: auto;
          }
          
          .footer-bottom {
            flex-direction: column;
            gap: 2rem;
            text-align: center;
          }
          
          .social-links {
            justify-content: center;
          }
        }
      `}</style>
    </footer>
  );
};

export default Footer;