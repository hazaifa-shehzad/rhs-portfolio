import React from 'react';
import { GraduationCap, Calendar, Award } from 'lucide-react';

const Education = () => {
  return (
    <section id="education" className="section">
      <div className="container">
        <h2 className="section-title">Education</h2>
        
        <div className="education-content">
          <div className="education-card animate-fade-in-up">
            <div className="education-icon">
              <GraduationCap size={40} />
            </div>
            
            <div className="education-info">
              <h3 className="degree-title">Bachelor's in Software Engineering</h3>
              <p className="institution">Software Engineer</p>
              <div className="education-details">
                <div className="detail-item">
                  <Calendar size={16} />
                  <span>Fall'23 - Fall'27</span>
                </div>
                <div className="detail-item">
                  <Award size={16} />
                  <span>Focused on Full-Stack Development</span>
                </div>
              </div>
            </div>
          </div>
          
          <div className="education-highlights">
            <h3>Key Areas of Study</h3>
            <div className="highlights-grid">
              <div className="highlight-item">
                <div className="highlight-icon">
                  <span>📚</span>
                </div>
                <h4>Core Computer Science</h4>
                <p>Data Structures, Algorithms, Object-Oriented Programming, Software Design Principles</p>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">
                  <span>🗄️</span>
                </div>
                <h4>Database Systems</h4>
                <p>Relational Database Design, SQL, Normalization, Query Optimization, Transaction Management</p>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">
                  <span>🌐</span>
                </div>
                <h4>Web Development</h4>
                <p>Full-Stack Development, RESTful APIs, Modern Frameworks, Responsive Design</p>
              </div>
              
              <div className="highlight-item">
                <div className="highlight-icon">
                  <span>⚙️</span>
                </div>
                <h4>Software Engineering</h4>
                <p>SDLC Methodologies, Agile Development, Testing Strategies, Project Management</p>
              </div>
            </div>
          </div>
          
          <div className="academic-achievements">
            <h3>Academic Focus</h3>
            <div className="achievements-list">
              <div className="achievement-item">
                <div className="achievement-marker"></div>
                <div className="achievement-content">
                  <h4>Advanced Database Systems</h4>
                  <p>Comprehensive study of database design, optimization, and management with hands-on projects</p>
                </div>
              </div>
              
              <div className="achievement-item">
                <div className="achievement-marker"></div>
                <div className="achievement-content">
                  <h4>Full-Stack Web Development</h4>
                  <p>Modern web technologies including MERN stack, RESTful APIs, and responsive design</p>
                </div>
              </div>
              
              <div className="achievement-item">
                <div className="achievement-marker"></div>
                <div class="achievement-content">
                  <h4>Software Design & Architecture</h4>
                  <p>Design patterns, system architecture, and scalable application development</p>
                </div>
              </div>
              
              <div className="achievement-item">
                <div className="achievement-marker"></div>
                <div className="achievement-content">
                  <h4>Team-Based Projects</h4>
                  <p>Collaborative development using Agile methodologies and modern version control</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .education-content {
          display: flex;
          flex-direction: column;
          gap: 4rem;
        }
        
        .education-card {
          display: flex;
          align-items: center;
          gap: 2rem;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 1rem;
          padding: 3rem;
          margin: 0 auto;
          max-width: 800px;
          position: relative;
          transition: all 0.3s ease;
        }
        
        .education-card::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 4px;
          background: var(--gradient);
          border-radius: 1rem 1rem 0 0;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .education-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }
        
        .education-card:hover::before {
          opacity: 1;
        }
        
        .education-icon {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 100px;
          height: 100px;
          background: var(--gradient);
          border-radius: 50%;
          color: white;
          flex-shrink: 0;
        }
        
        .education-info {
          flex: 1;
        }
        
        .degree-title {
          color: var(--text-primary);
          font-size: 2rem;
          margin-bottom: 0.5rem;
          font-weight: 700;
        }
        
        .institution {
          color: var(--text-secondary);
          font-size: 1.3rem;
          margin-bottom: 1.5rem;
        }
        
        .education-details {
          display: flex;
          gap: 2rem;
          flex-wrap: wrap;
        }
        
        .detail-item {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          color: var(--accent-teal);
          font-weight: 600;
        }
        
        .education-highlights h3,
        .academic-achievements h3 {
          color: var(--text-primary);
          font-size: 1.8rem;
          margin-bottom: 2rem;
          text-align: center;
        }
        
        .highlights-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
        }
        
        .highlight-item {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 1rem;
          padding: 2rem;
          text-align: center;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .highlight-item::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--gradient);
          border-radius: 1rem 1rem 0 0;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .highlight-item:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }
        
        .highlight-item:hover::before {
          opacity: 1;
        }
        
        .highlight-icon {
          font-size: 3rem;
          margin-bottom: 1rem;
        }
        
        .highlight-item h4 {
          color: var(--text-primary);
          margin-bottom: 1rem;
          font-size: 1.2rem;
        }
        
        .highlight-item p {
          color: var(--text-secondary);
          line-height: 1.6;
          margin: 0;
        }
        
        .achievements-list {
          max-width: 800px;
          margin: 0 auto;
        }
        
        .achievement-item {
          display: flex;
          gap: 1.5rem;
          margin-bottom: 2rem;
          position: relative;
        }
        
        .achievement-item::before {
          content: '';
          position: absolute;
          left: 12px;
          top: 30px;
          bottom: -2rem;
          width: 2px;
          background: linear-gradient(to bottom, var(--accent-teal), transparent);
        }
        
        .achievement-item:last-child::before {
          display: none;
        }
        
        .achievement-marker {
          width: 24px;
          height: 24px;
          background: var(--gradient);
          border-radius: 50%;
          flex-shrink: 0;
          margin-top: 4px;
          position: relative;
          z-index: 1;
        }
        
        .achievement-content {
          flex: 1;
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 1rem;
          padding: 1.5rem;
          transition: all 0.3s ease;
        }
        
        .achievement-content:hover {
          transform: translateX(10px);
          box-shadow: var(--shadow);
        }
        
        .achievement-content h4 {
          color: var(--text-primary);
          margin-bottom: 0.5rem;
          font-size: 1.1rem;
        }
        
        .achievement-content p {
          color: var(--text-secondary);
          margin: 0;
          line-height: 1.5;
        }
        
        @media (max-width: 768px) {
          .education-card {
            flex-direction: column;
            text-align: center;
            padding: 2rem;
          }
          
          .education-icon {
            width: 80px;
            height: 80px;
          }
          
          .degree-title {
            font-size: 1.5rem;
          }
          
          .institution {
            font-size: 1.1rem;
          }
          
          .education-details {
            justify-content: center;
          }
          
          .highlights-grid {
            grid-template-columns: 1fr;
          }
          
          .highlight-item {
            padding: 1.5rem;
          }
          
          .achievement-item {
            flex-direction: column;
            gap: 1rem;
          }
          
          .achievement-item::before {
            display: none;
          }
          
          .achievement-content {
            padding: 1.25rem;
          }
          
          .achievement-content:hover {
            transform: translateY(-5px);
          }
        }
      `}</style>
    </section>
  );
};

export default Education;