import React from 'react';
import { Database, Code, Users, Cog } from 'lucide-react';

const Experience = () => {
  const experiences = [
    {
      icon: <Database size={24} />,
      title: "SQL & Database Systems",
      period: "Advanced Coursework",
      description: "Designed and optimized relational databases with complex queries, ERD/EERD diagrams, normalization (up to 3NF), and concurrency control (2PL).",
      achievements: [
        "Implemented database-driven applications (library management, student records)",
        "Mastered query optimization and performance tuning",
        "Applied normalization principles up to 3NF",
        "Worked with concurrency control and transaction management"
      ],
      gradient: "linear-gradient(135deg, #14B8A6, #3B82F6)"
    },
    {
      icon: <Code size={24} />,
      title: "Python Development",
      period: "Core Programming",
      description: "Completed comprehensive projects in OOP, file handling, automation scripts, and data structures implementation.",
      achievements: [
        "Built practical tools like calculators and mini-management systems",
        "Implemented object-oriented design patterns",
        "Created automation scripts for data processing",
        "Developed efficient algorithms and data structures"
      ],
      gradient: "linear-gradient(135deg, #8B5CF6, #3B82F6)"
    },
    {
      icon: <Users size={24} />,
      title: "Team Projects (Full-Stack & Database Systems)",
      period: "Collaborative Development",
      description: "Built MERN-based applications in collaborative settings using modern development workflows.",
      achievements: [
        "Managed roles and responsibilities via GitHub",
        "Applied Agile methodologies and sprint planning",
        "Coordinated team code reviews and testing",
        "Delivered full-stack applications on schedule"
      ],
      gradient: "linear-gradient(135deg, #14B8A6, #8B5CF6)"
    },
    {
      icon: <Cog size={24} />,
      title: "Software Engineering Fundamentals",
      period: "Core Principles",
      description: "Comprehensive study of SDLC methodologies, UML diagrams, design patterns, and testing strategies.",
      achievements: [
        "Applied various SDLC models (Agile, Waterfall, Iterative)",
        "Created detailed UML diagrams for system design",
        "Implemented common design patterns (MVC, Observer, Factory)",
        "Developed comprehensive testing strategies and test cases"
      ],
      gradient: "linear-gradient(135deg, #3B82F6, #14B8A6)"
    }
  ];

  return (
    <section id="experience" className="section">
      <div className="container">
        <h2 className="section-title">Experience & Coursework</h2>
        
        <div className="timeline">
          {experiences.map((exp, index) => (
            <div key={index} className="timeline-item animate-fade-in-up">
              <div className="timeline-marker">
                <div
                  className="timeline-icon"
                  style={{ background: exp.gradient }}
                  aria-label={exp.title}
                >
                  {exp.icon}
                </div>
              </div>
              
              <div className="timeline-content">
                <div className="experience-card" style={{ "--gradient": exp.gradient }}>
                  <div className="experience-header">
                    <h3 className="experience-title">{exp.title}</h3>
                    <span className="experience-period">{exp.period}</span>
                  </div>
                  
                  <p className="experience-description">{exp.description}</p>
                  
                  <div className="achievements">
                    <h4>Key Achievements & Skills:</h4>
                    <ul>
                      {exp.achievements.map((achievement, achIndex) => (
                        <li key={achIndex}>{achievement}</li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        <div className="skills-summary">
          <h3>Core Competencies Developed</h3>
          <div className="competencies-grid">
            <div className="competency-card">
              <h4>Technical Skills</h4>
              <ul>
                <li>Database Design & Optimization</li>
                <li>Full-Stack Web Development</li>
                <li>Object-Oriented Programming</li>
                <li>API Design & Development</li>
              </ul>
            </div>
            <div className="competency-card">
              <h4>Methodologies</h4>
              <ul>
                <li>Agile Development</li>
                <li>Test-Driven Development</li>
                <li>Version Control (Git)</li>
                <li>Code Review Processes</li>
              </ul>
            </div>
            <div className="competency-card">
              <h4>Soft Skills</h4>
              <ul>
                <li>Team Collaboration</li>
                <li>Problem-Solving</li>
                <li>Project Management</li>
                <li>Technical Communication</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .timeline {
          position: relative;
          margin: 4rem 0;
        }
        
        .timeline::before {
          content: '';
          position: absolute;
          left: 50%;
          top: 0;
          bottom: 0;
          width: 4px;
          background: #e2e8f0; /* neutral line */
          transform: translateX(-50%);
          border-radius: 2px;
        }
        
        .timeline-item {
          position: relative;
          margin-bottom: 4rem;
          display: flex;
          align-items: center;
        }
        
        .timeline-item:nth-child(odd) {
          flex-direction: row;
        }
        
        .timeline-item:nth-child(even) {
          flex-direction: row-reverse;
        }
        
        .timeline-marker {
          position: absolute;
          left: 50%;
          transform: translateX(-50%);
          z-index: 2;
        }
        
        .timeline-icon {
          width: 60px;
          height: 60px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          color: white;
          box-shadow: 0 4px 8px rgba(0, 0, 0, 0.2);
        }
        
        .timeline-content {
          flex: 1;
          max-width: 45%;
        }
        
        .timeline-item:nth-child(odd) .timeline-content {
          margin-right: 5%;
          text-align: right;
        }
        
        .timeline-item:nth-child(even) .timeline-content {
          margin-left: 5%;
          text-align: left;
        }
        
        .experience-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 1rem;
          padding: 2rem;
          position: relative;
          transition: all 0.3s ease;
        }
        
        .experience-card::before {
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
        
        .experience-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }
        
        .experience-card:hover::before {
          opacity: 1;
        }
        
        .experience-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
          flex-wrap: wrap;
          gap: 0.5rem;
        }
        
        .timeline-item:nth-child(odd) .experience-header {
          flex-direction: row-reverse;
        }
        
        .experience-title {
          color: var(--text-primary);
          margin: 0;
          font-size: 1.3rem;
          line-height: 1.3;
        }
        
        .experience-period {
          background: var(--gradient);
          color: white;
          padding: 0.25rem 1rem;
          border-radius: 1rem;
          font-size: 0.85rem;
          font-weight: 600;
        }
        
        .experience-description {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        
        .achievements h4 {
          color: var(--accent-teal);
          font-size: 1rem;
          margin-bottom: 0.75rem;
        }
        
        .achievements ul {
          list-style: none;
          padding: 0;
        }
        
        .achievements li {
          color: var(--text-secondary);
          padding: 0.4rem 0;
          position: relative;
          padding-left: 1.5rem;
        }
        
        .timeline-item:nth-child(odd) .achievements li {
          padding-left: 0;
          padding-right: 1.5rem;
        }
        
        .achievements li::before {
          content: '▶';
          position: absolute;
          left: 0;
          color: var(--accent-teal);
          font-size: 0.7rem;
        }
        
        .timeline-item:nth-child(odd) .achievements li::before {
          left: auto;
          right: 0;
          content: '◀';
        }
        
        .skills-summary {
          margin-top: 5rem;
          text-align: center;
        }
        
        .skills-summary h3 {
          color: var(--text-primary);
          margin-bottom: 2rem;
          font-size: 1.8rem;
        }
        
        .competencies-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
          gap: 2rem;
          margin-top: 2rem;
        }
        
        .competency-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 1rem;
          padding: 2rem;
          text-align: left;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .competency-card::before {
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
        
        .competency-card:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }
        
        .competency-card:hover::before {
          opacity: 1;
        }
        
        .competency-card h4 {
          color: var(--text-primary);
          margin-bottom: 1rem;
          font-size: 1.2rem;
        }
        
        .competency-card ul {
          list-style: none;
          padding: 0;
        }
        
        .competency-card li {
          color: var(--text-secondary);
          padding: 0.4rem 0;
          position: relative;
          padding-left: 1.5rem;
        }
        
        .competency-card li::before {
          content: '▶';
          position: absolute;
          left: 0;
          color: var(--accent-teal);
          font-size: 0.7rem;
        }
        
        @media (max-width: 1024px) {
          .timeline::before {
            left: 30px;
          }
          
          .timeline-item {
            flex-direction: row !important;
            padding-left: 80px;
          }
          
          .timeline-marker {
            left: 30px;
            transform: translateX(-50%);
          }
          
          .timeline-content {
            max-width: 100%;
            margin: 0 !important;
            text-align: left !important;
          }
          
          .experience-header {
            flex-direction: column !important;
            align-items: flex-start !important;
          }
          
          .achievements li {
            padding-left: 1.5rem !important;
            padding-right: 0 !important;
          }
          
          .achievements li::before {
            left: 0 !important;
            right: auto !important;
            content: '▶' !important;
          }
        }
        
        @media (max-width: 768px) {
          .timeline::before {
            left: 20px;
          }
          
          .timeline-marker {
            left: 20px;
          }
          
          .timeline-item {
            padding-left: 60px;
          }
          
          .timeline-icon {
            width: 40px;
            height: 40px;
          }
          
          .experience-card {
            padding: 1.5rem;
          }
          
          .competencies-grid {
            grid-template-columns: 1fr;
          }
          
          .competency-card {
            padding: 1.5rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Experience;
