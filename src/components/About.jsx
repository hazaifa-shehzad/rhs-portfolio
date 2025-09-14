import React from 'react';
import { Code, Database, Globe, Lightbulb } from 'lucide-react';

const About = () => {
  const highlights = [
    {
      icon: <Code size={24} />,
      title: "Full-Stack Development",
      description: "Expertise in both frontend and backend technologies, creating end-to-end solutions."
    },
    {
      icon: <Database size={24} />,
      title: "Database Design",
      description: "Proficient in designing optimized, scalable database architectures and queries."
    },
    {
      icon: <Globe size={24} />,
      title: "Web Applications",
      description: "Building responsive, interactive web applications with modern frameworks."
    },
    {
      icon: <Lightbulb size={24} />,
      title: "Problem Solving",
      description: "Passionate about turning complex problems into simple, functional solutions."
    }
  ];

  return (
    <section id="about" className="section">
      <div className="container">
        <h2 className="section-title">About Me</h2>
        
        <div className="about-content">
          <div className="about-text animate-fade-in-left">
            <div className="intro-text">
              <p>
                I'm a <strong>Software Engineer</strong> with expertise in full-stack web development. 
                I specialize in creating scalable applications, designing optimized databases, and 
                delivering clean, efficient solutions.
              </p>
              
              <p>
                My journey in software development is driven by curiosity and a passion for 
                continuous learning. I thrive on building applications that not only meet 
                technical requirements but also provide exceptional user experiences.
              </p>
              
              <p>
                I'm passionate about turning complex problems into simple, functional digital 
                products. Whether it's architecting a robust backend API, crafting an intuitive 
                user interface, or optimizing database performance, I approach each challenge 
                with enthusiasm and attention to detail.
              </p>
            </div>
            
            <div className="qualities">
              <h3>What drives me:</h3>
              <ul>
                <li>Building scalable, maintainable applications</li>
                <li>Solving real-world problems through technology</li>
                <li>Continuous learning and adapting to new technologies</li>
                <li>Collaborating with teams using Agile methodologies</li>
                <li>Writing clean, efficient, and well-documented code</li>
                <li>Creating seamless user experiences with responsive design</li>
                <li>Optimizing database performance and data integrity</li>
                <li>Contributing to open-source projects and communities</li>
                <li>Staying updated with industry trends and best practices</li>
                <li>Mentoring and sharing knowledge with peers</li>
                
              </ul>
            </div>
          </div>
          
          <div className="about-highlights animate-fade-in-right">
            <div className="highlights-grid">
              {highlights.map((highlight, index) => (
                <div key={index} className="highlight-card">
                  <div className="highlight-icon">
                    {highlight.icon}
                  </div>
                  <h4>{highlight.title}</h4>
                  <p>{highlight.description}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .about-content {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 4rem;
          align-items: start;
        }
        
        .intro-text p {
          font-size: 1.15rem;
          margin-bottom: 1.5rem;
          line-height: 1.7;
        }
        
        .intro-text strong {
          color: var(--accent-teal);
          font-weight: 700;
        }
        
        .qualities {
          margin-top: 2rem;
          padding: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 1rem;
          position: relative;
          overflow: hidden;
        }
        
        .qualities::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--gradient);
        }
        
        .qualities h3 {
          color: var(--text-primary);
          margin-bottom: 1rem;
          font-size: 1.3rem;
        }
        
        .qualities ul {
          list-style: none;
          padding: 0;
        }
        
        .qualities li {
          padding: 0.5rem 0;
          color: var(--text-secondary);
          position: relative;
          padding-left: 1.5rem;
        }
        
        .qualities li::before {
          content: '▶';
          position: absolute;
          left: 0;
          color: var(--accent-teal);
          font-size: 0.8rem;
        }
        
        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(2, 1fr);
          gap: 1.5rem;
        }
        
        .highlight-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 1rem;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        
        .highlight-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 2px;
          background: var(--gradient);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .highlight-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-hover);
        }
        
        .highlight-card:hover::before {
          opacity: 1;
        }
        
        .highlight-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 60px;
          height: 60px;
          background: var(--gradient);
          border-radius: 50%;
          margin: 0 auto 1rem;
          color: white;
        }
        
        .highlight-card h4 {
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }
        
        .highlight-card p {
          color: var(--text-secondary);
          font-size: 0.95rem;
          margin: 0;
        }
        
        @media (max-width: 1024px) {
          .about-content {
            grid-template-columns: 1fr;
            gap: 3rem;
          }
        }
        
        @media (max-width: 768px) {
          .highlights-grid {
            grid-template-columns: 1fr;
          }
          
          .highlight-card {
            padding: 1.5rem;
          }
          
          .qualities {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default About;