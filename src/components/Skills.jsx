import React from 'react';

const Skills = () => {
  const skillCategories = [
    {
      title: "Programming Languages",
      icon: "💻",
      skills: [
        { name: "Python", level: 90 },
        { name: "JavaScript (ES6+)", level: 95 },
        { name: "Java", level: 85 },
        { name: "C++", level: 80 },
        { name: "C", level: 75 }
      ]
    },
    {
      title: "Frontend Development",
      icon: "🎨",
      skills: [
        { name: "React", level: 95 },
        { name: "HTML5", level: 95 },
        { name: "CSS3", level: 90 },
        { name: "Tailwind CSS", level: 90 },
        { name: "Responsive Design", level: 90 }
      ]
    },
    {
      title: "Backend Development",
      icon: "⚙️",
      skills: [
        { name: "Node.js", level: 90 },
        { name: "Express.js", level: 90 },
        { name: "REST APIs", level: 85 },
        { name: "Django", level: 80 },
        { name: "Authentication", level: 85 }
      ]
    },
    {
      title: "Database & Tools",
      icon: "🗄️",
      skills: [
        { name: "MongoDB", level: 90 },
        { name: "SQL", level: 85 },
        { name: "Firebase", level: 85 },
        { name: "Database Design", level: 90 },
        { name: "Git & GitHub", level: 95 }
      ]
    },
    {
      title: "Other Competencies",
      icon: "🚀",
      skills: [
        { name: "Agile Workflows", level: 85 },
        { name: "Software Design", level: 80 },
        { name: "Testing", level: 75 },
        { name: "Problem Solving", level: 95 },
        { name: "Team Collaboration", level: 90 }
      ]
    }
  ];

  return (
    <section id="skills" className="section">
      <div className="container">
        <h2 className="section-title">Skills & Technologies</h2>
        
        <div className="skills-grid">
          {skillCategories.map((category, index) => (
            <div key={index} className="skill-category animate-fade-in-up">
              <div className="category-header">
                <span className="category-icon">{category.icon}</span>
                <h3 className="category-title">{category.title}</h3>
              </div>
              
              <div className="skills-list">
                {category.skills.map((skill, skillIndex) => (
                  <div key={skillIndex} className="skill-item">
                    <div className="skill-header">
                      <span className="skill-name">{skill.name}</span>
                      <span className="skill-percentage">{skill.level}%</span>
                    </div>
                    <div className="skill-bar">
                      <div 
                        className="skill-progress"
                        style={{ '--progress': `${skill.level}%` }}
                      ></div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
        
        <div className="technologies-showcase">
          <h3>Technologies I Work With</h3>
          <div className="tech-logos">
            {['React', 'Node.js', 'Python', 'MongoDB', 'Express', 'Git', 'Firebase', 'Django'].map((tech) => (
              <div key={tech} className="tech-badge">
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>
      
      <style jsx>{`
        .skills-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
          gap: 2rem;
          margin-bottom: 4rem;
        }
        
        .skill-category {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 1rem;
          padding: 2rem;
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        
        .skill-category::before {
          content: '';
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          height: 3px;
          background: var(--gradient);
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .skill-category:hover {
          transform: translateY(-5px);
          box-shadow: var(--shadow-hover);
        }
        
        .skill-category:hover::before {
          opacity: 1;
        }
        
        .category-header {
          display: flex;
          align-items: center;
          gap: 1rem;
          margin-bottom: 1.5rem;
        }
        
        .category-icon {
          font-size: 2rem;
        }
        
        .category-title {
          color: var(--text-primary);
          margin: 0;
          font-size: 1.3rem;
        }
        
        .skills-list {
          display: flex;
          flex-direction: column;
          gap: 1.5rem;
        }
        
        .skill-item {
          width: 100%;
        }
        
        .skill-header {
          display: flex;
          justify-content: space-between;
          align-items: center;
          margin-bottom: 0.5rem;
        }
        
        .skill-name {
          font-weight: 600;
          color: var(--text-primary);
        }
        
        .skill-percentage {
          font-size: 0.9rem;
          color: var(--accent-teal);
          font-weight: 600;
        }
        
        .skill-bar {
          width: 100%;
          height: 6px;
          background: rgba(255, 255, 255, 0.1);
          border-radius: 3px;
          overflow: hidden;
          position: relative;
        }
        
        .skill-progress {
          height: 100%;
          background: var(--gradient);
          border-radius: 3px;
          width: var(--progress);
          transition: width 1.5s ease-in-out;
          position: relative;
        }
        
        .skill-progress::after {
          content: '';
          position: absolute;
          top: 0;
          right: 0;
          bottom: 0;
          width: 20px;
          background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.3), transparent);
          animation: shine 2s ease-in-out infinite;
        }
        
        @keyframes shine {
          0% { transform: translateX(-20px); }
          100% { transform: translateX(20px); }
        }
        
        .technologies-showcase {
          text-align: center;
          padding: 3rem 2rem;
          background: var(--bg-secondary);
          border-radius: 1rem;
          border: 1px solid var(--border);
        }
        
        .technologies-showcase h3 {
          color: var(--text-primary);
          margin-bottom: 2rem;
          font-size: 1.5rem;
        }
        
        .tech-logos {
          display: flex;
          flex-wrap: wrap;
          justify-content: center;
          gap: 1rem;
        }
        
        .tech-badge {
          background: var(--gradient);
          color: white;
          padding: 0.75rem 1.5rem;
          border-radius: 2rem;
          font-weight: 600;
          font-size: 0.9rem;
          transition: all 0.3s ease;
          cursor: default;
        }
        
        .tech-badge:hover {
          transform: translateY(-3px);
          box-shadow: 0 10px 20px rgba(20, 184, 166, 0.3);
        }
        
        @media (max-width: 768px) {
          .skills-grid {
            grid-template-columns: 1fr;
            gap: 1.5rem;
          }
          
          .skill-category {
            padding: 1.5rem;
          }
          
          .category-title {
            font-size: 1.1rem;
          }
          
          .technologies-showcase {
            padding: 2rem 1rem;
          }
        }
        
        @media (max-width: 480px) {
          .skills-grid {
            grid-template-columns: 1fr;
          }
          
          .skill-category {
            padding: 1.5rem;
          }
          
          .tech-logos {
            gap: 0.5rem;
          }
          
          .tech-badge {
            padding: 0.5rem 1rem;
            font-size: 0.8rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Skills;