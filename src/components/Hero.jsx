import React from 'react';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';

const Hero = () => {
  const scrollToSection = (sectionId) => {
    document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="home" className="hero">
      
      <div className="container">
        <div className="hero-content">
          <div className="hero-text animate-fade-in-left">
            <div className="hero-greeting">
              <span className="wave">👋</span>
              <span>Hello, I'm</span>
            </div>
            
            <h1 className="hero-title">
              Raja Hazaifa Shehzad
              <span className="hero-subtitle">Software Engineer | Full-Stack Web Developer</span>
            </h1>
            
            <p className="hero-description">
              Passionate about building scalable applications, clean user interfaces, 
              and solving real-world problems with code. I transform complex challenges 
              into elegant digital solutions.
            </p>
            
            <div className="hero-actions">
              <button 
                className="btn btn-primary"
                onClick={() => scrollToSection('projects')}
              >
                View My Work
                <ArrowDown size={20} />
              </button>
              
              <button 
                className="btn btn-secondary"
                onClick={() => scrollToSection('contact')}
              >
                Contact Me
                <Mail size={20} />
              </button>
            </div>
            
            <div className="hero-social">
              <a 
                href="https://github.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="GitHub"
              >
                <Github size={24} />
              </a>
              <a 
                href="https://linkedin.com" 
                target="_blank" 
                rel="noopener noreferrer"
                className="social-link"
                aria-label="LinkedIn"
              >
                <Linkedin size={24} />
              </a>
              <a 
                href="mailto:raja@example.com"
                className="social-link"
                aria-label="Email"
              >
                <Mail size={24} />
              </a>
            </div>
          </div>
          
          <div className="hero-image animate-fade-in-right">
            <div className="image-container">
              <div className="image-placeholder">
                <div className="avatar">
                  <span>RHS</span>
                </div>
              </div>
              <div className="floating-elements">
                <div className="floating-element element-1">React</div>
                <div className="floating-element element-2">Node.js</div>
                <div className="floating-element element-3">Python</div>
                <div className="floating-element element-4">MongoDB</div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`

        .hero {
          min-height: 100vh;
          display: flex;
          align-items: center;
          padding-top: 5rem;
          background: radial-gradient(ellipse at center, rgba(20, 184, 166, 0.1) 0%, transparent 70%);
          position: relative;
          overflow: hidden;
        }
        
        .hero::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: 
            radial-gradient(circle at 20% 80%, rgba(139, 92, 246, 0.1) 0%, transparent 50%),
            radial-gradient(circle at 80% 20%, rgba(59, 130, 246, 0.1) 0%, transparent 50%);
          pointer-events: none;
        }
        
        .hero-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          align-items: center;
          gap: 4rem;
          position: relative;
          z-index: 1;
        }
        
        .hero-greeting {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          font-size: 1.2rem;
          color: var(--accent-teal);
          margin-bottom: 1rem;
        }
        
        .wave {
          animation: wave 2s ease-in-out infinite;
          transform-origin: 70% 70%;
        }
        
        @keyframes wave {
          0%, 100% { transform: rotate(0deg); }
          10%, 30%, 50%, 70%, 90% { transform: rotate(-10deg); }
          20%, 40%, 60%, 80% { transform: rotate(10deg); }
        }
        
        .hero-title {
          margin-bottom: 1.5rem;
          line-height: 1.1;
        }
        
        .hero-subtitle {
          display: block;
          font-size: 0.6em;
          color: var(--text-secondary);
          font-weight: 500;
          margin-top: 0.5rem;
        }
        
        .hero-description {
          font-size: 1.25rem;
          margin-bottom: 2.5rem;
          max-width: 500px;
        }
        
        .hero-actions {
          display: flex;
          gap: 1rem;
          margin-bottom: 3rem;
          flex-wrap: wrap;
        }
        
        .hero-social {
          display: flex;
          gap: 1rem;
        }
        
        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          background: var(--bg-card);
          color: var(--text-primary);
          border: 1px solid var(--border);
          border-radius: 50%;
          transition: all 0.3s ease;
          text-decoration: none;
        }
        
        .social-link:hover {
          background: var(--gradient);
          transform: translateY(-3px);
          box-shadow: var(--shadow);
        }
        
        .hero-image {
          display: flex;
          justify-content: center;
          align-items: center;
        }
        
        .image-container {
          position: relative;
          width: 400px;
          height: 400px;
        }
        
        .image-placeholder {
          width: 100%;
          height: 100%;
          border-radius: 50%;
          background: var(--gradient);
          display: flex;
          align-items: center;
          justify-content: center;
          position: relative;
          overflow: hidden;
        }
        
        .avatar {
          width: 90%;
          height: 90%;
          background: var(--bg-card);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          font-size: 4rem;
          font-weight: bold;
          color: var(--accent-teal);
        }
        
        .floating-elements {
          position: absolute;
          top: 0;
          left: 0;
          width: 100%;
          height: 100%;
          pointer-events: none;
        }
        
        .floating-element {
          position: absolute;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 0.5rem;
          padding: 0.5rem 1rem;
          font-size: 0.9rem;
          font-weight: 600;
          color: var(--accent-teal);
          animation: float 3s ease-in-out infinite;
        }
        
        .element-1 { top: 10%; left: -10%; animation-delay: 0s; }
        .element-2 { top: 20%; right: -15%; animation-delay: 0.5s; }
        .element-3 { bottom: 30%; left: -5%; animation-delay: 1s; }
        .element-4 { bottom: 10%; right: -10%; animation-delay: 1.5s; }
        
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-20px); }
        }
        
        @media (max-width: 768px) {
          .hero-content {
            grid-template-columns: 1fr;
            text-align: center;
            gap: 2rem;
          }
          
          .hero-title {
            font-size: 2.5rem;
          }
          
          .hero-description {
            font-size: 1.1rem;
          }
          
          .hero-actions {
            justify-content: center;
          }
          
          .hero-social {
            justify-content: center;
          }
          
          .image-container {
            width: 300px;
            height: 300px;
          }
          
          .avatar {
            font-size: 3rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Hero;