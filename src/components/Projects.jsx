import React from 'react';
import { ExternalLink, Github, ArrowRight } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Food Delivery App (Prototype)",
      description: "UI inspired by FoodPanda, designed as a mobile-first delivery application with onboarding, menu browsing, cart, checkout, and delivery tracking features.",
      tech: ["React", "Tailwind CSS", "JavaScript", "Responsive Design"],
      image: "https://images.pexels.com/photos/4393426/pexels-photo-4393426.jpeg?auto=compress&cs=tinysrgb&w=600",
      github: "#",
      demo: "#",
      category: "Frontend"
    },
    {
      title: "E-Commerce Web App (MERN)",
      description: "Full-stack platform with product listings, shopping cart, user authentication, and order management. Complete e-commerce solution built with modern technologies.",
      tech: ["React", "Node.js", "Express", "MongoDB", "JWT"],
      image: "https://images.pexels.com/photos/230544/pexels-photo-230544.jpeg?auto=compress&cs=tinysrgb&w=600",
      github: "#",
      demo: "#",
      category: "Full-Stack"
    },
    {
      title: "Library Management System",
      description: "Built for managing book lending, returns, and student records with late fee calculations and comprehensive record management using SQLite database.",
      tech: ["Python", "SQLite", "Tkinter", "Database Design"],
      image: "https://images.pexels.com/photos/159711/books-bookstore-book-reading-159711.jpeg?auto=compress&cs=tinysrgb&w=600",
      github: "#",
      demo: "#",
      category: "Desktop"
    },
    {
      title: "Task Manager (React + Firebase)",
      description: "Productivity app with real-time synchronization, task creation, deadline management, and progress tracking. Built with Firebase for real-time updates.",
      tech: ["React", "Firebase", "Real-time Database", "Authentication"],
      image: "https://images.pexels.com/photos/3243/pen-calendar-to-do-checklist.jpg?auto=compress&cs=tinysrgb&w=600",
      github: "#",
      demo: "#",
      category: "Web App"
    },
    {
      title: "Weather Forecast App",
      description: "Fetches data from OpenWeather API with location-based weather detection and clean, intuitive UI. Displays current weather and 7-day forecast.",
      tech: ["JavaScript", "OpenWeather API", "HTML5", "CSS3"],
      image: "https://images.pexels.com/photos/1118873/pexels-photo-1118873.jpeg?auto=compress&cs=tinysrgb&w=600",
      github: "#",
      demo: "#",
      category: "API Integration"
    },
    {
      title: "Blog Platform (Django)",
      description: "Content management system with user accounts, blog creation, comments system, and admin panel. Built with Django and PostgreSQL.",
      tech: ["Django", "PostgreSQL", "Python", "HTML/CSS"],
      image: "https://images.pexels.com/photos/261662/pexels-photo-261662.jpeg?auto=compress&cs=tinysrgb&w=600",
      github: "#",
      demo: "#",
      category: "Backend"
    },
    {
      title: "Chat Application (Real-time)",
      description: "Real-time group chat application supporting multiple rooms using WebSockets. Features include message history, user presence, and room management.",
      tech: ["Node.js", "Socket.io", "Express", "MongoDB"],
      image: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=600",
      github: "#",
      demo: "#",
      category: "Real-time"
    },
    {
      title: "Portfolio Website",
      description: "Fully responsive personal portfolio with smooth animations, project highlights, and modern design. Built with React and Tailwind CSS.",
      tech: ["React", "Tailwind CSS", "Framer Motion", "Responsive Design"],
      image: "https://images.pexels.com/photos/196644/pexels-photo-196644.jpeg?auto=compress&cs=tinysrgb&w=600",
      github: "#",
      demo: "#",
      category: "Portfolio"
    }
  ];

  const categories = ["All", "Frontend", "Full-Stack", "Backend", "Web App", "Desktop", "API Integration", "Real-time", "Portfolio"];
  const [activeCategory, setActiveCategory] = React.useState("All");

  const filteredProjects = activeCategory === "All" 
    ? projects 
    : projects.filter(project => project.category === activeCategory);

  return (
    <section id="projects" className="section">
      <div className="container">
        <h2 className="section-title">Featured Projects</h2>
        
        <div className="category-filter">
          {categories.map((category) => (
            <button
              key={category}
              className={`filter-btn ${activeCategory === category ? 'active' : ''}`}
              onClick={() => setActiveCategory(category)}
            >
              {category}
            </button>
          ))}
        </div>
        
        <div className="projects-grid">
          {filteredProjects.map((project, index) => (
            <div key={index} className="project-card animate-fade-in-up">
              <div className="project-image">
                <img src={project.image} alt={project.title} />
                <div className="project-overlay">
                  <div className="project-links">
                    <a href={project.github} className="project-link" title="View Code">
                      <Github size={20} />
                    </a>
                    <a href={project.demo} className="project-link" title="Live Demo">
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
              </div>
              
              <div className="project-content">
                <div className="project-header">
                  <h3 className="project-title">{project.title}</h3>
                  <span className="project-category">{project.category}</span>
                </div>
                
                <p className="project-description">{project.description}</p>
                
                <div className="project-tech">
                  {project.tech.map((tech, techIndex) => (
                    <span key={techIndex} className="tech-tag">
                      {tech}
                    </span>
                  ))}
                </div>
                
                <div className="project-actions">
                  <a href={project.github} className="btn-project">
                    <Github size={18} />
                    Code
                  </a>
                  <a href={project.demo} className="btn-project primary">
                    <ExternalLink size={18} />
                    Live Demo
                    <ArrowRight size={16} />
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
        
        {filteredProjects.length === 0 && (
          <div className="no-projects">
            <p>No projects found in this category.</p>
          </div>
        )}
      </div>
      
      <style jsx>{`
        .category-filter {
          display: flex;
          justify-content: center;
          flex-wrap: wrap;
          gap: 1rem;
          margin-bottom: 3rem;
        }
        
        .filter-btn {
          padding: 0.75rem 1.5rem;
          background: transparent;
          border: 2px solid var(--border);
          color: var(--text-secondary);
          border-radius: 2rem;
          cursor: pointer;
          transition: all 0.3s ease;
          font-weight: 500;
        }
        
        .filter-btn:hover,
        .filter-btn.active {
          background: var(--gradient);
          border-color: transparent;
          color: white;
          transform: translateY(-2px);
        }
        
        .projects-grid {
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(400px, 1fr));
          gap: 2rem;
        }
        
        .project-card {
          background: var(--bg-card);
          border: 1px solid var(--border);
          border-radius: 1rem;
          overflow: hidden;
          transition: all 0.3s ease;
          position: relative;
        }
        
        .project-card:hover {
          transform: translateY(-10px);
          box-shadow: var(--shadow-hover);
        }
        
        .project-image {
          position: relative;
          height: 250px;
          overflow: hidden;
        }
        
        .project-image img {
          width: 100%;
          height: 100%;
          object-fit: cover;
          transition: transform 0.3s ease;
        }
        
        .project-card:hover .project-image img {
          transform: scale(1.05);
        }
        
        .project-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;
          background: rgba(0, 0, 0, 0.8);
          display: flex;
          align-items: center;
          justify-content: center;
          opacity: 0;
          transition: opacity 0.3s ease;
        }
        
        .project-card:hover .project-overlay {
          opacity: 1;
        }
        
        .project-links {
          display: flex;
          gap: 1rem;
        }
        
        .project-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 50px;
          height: 50px;
          background: var(--gradient);
          color: white;
          border-radius: 50%;
          text-decoration: none;
          transition: all 0.3s ease;
        }
        
        .project-link:hover {
          transform: scale(1.1);
          box-shadow: 0 5px 15px rgba(20, 184, 166, 0.4);
        }
        
        .project-content {
          padding: 2rem;
        }
        
        .project-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          margin-bottom: 1rem;
        }
        
        .project-title {
          color: var(--text-primary);
          margin: 0;
          font-size: 1.3rem;
          line-height: 1.3;
          flex: 1;
        }
        
        .project-category {
          background: var(--gradient);
          color: white;
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.8rem;
          font-weight: 600;
          margin-left: 1rem;
          flex-shrink: 0;
        }
        
        .project-description {
          color: var(--text-secondary);
          margin-bottom: 1.5rem;
          line-height: 1.6;
        }
        
        .project-tech {
          display: flex;
          flex-wrap: wrap;
          gap: 0.5rem;
          margin-bottom: 2rem;
        }
        
        .tech-tag {
          background: rgba(20, 184, 166, 0.1);
          color: var(--accent-teal);
          padding: 0.25rem 0.75rem;
          border-radius: 1rem;
          font-size: 0.8rem;
          font-weight: 500;
          border: 1px solid rgba(20, 184, 166, 0.3);
        }
        
        .project-actions {
          display: flex;
          gap: 1rem;
        }
        
        .btn-project {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          padding: 0.75rem 1.5rem;
          background: transparent;
          border: 2px solid var(--border);
          color: var(--text-primary);
          text-decoration: none;
          border-radius: 0.5rem;
          transition: all 0.3s ease;
          font-weight: 500;
          flex: 1;
          justify-content: center;
        }
        
        .btn-project:hover {
          border-color: var(--accent-teal);
          color: var(--accent-teal);
          transform: translateY(-2px);
        }
        
        .btn-project.primary {
          background: var(--gradient);
          border-color: transparent;
          color: white;
        }
        
        .btn-project.primary:hover {
          transform: translateY(-2px);
          box-shadow: 0 10px 20px rgba(20, 184, 166, 0.3);
          color: white;
        }
        
        .no-projects {
          text-align: center;
          padding: 4rem 2rem;
          color: var(--text-secondary);
        }
        
        @media (max-width: 768px) {
          .projects-grid {
            grid-template-columns: 1fr;
          }
          
          .project-card {
            margin: 0 auto;
            max-width: 100%;
          }
          
          .project-content {
            padding: 1.5rem;
          }
          
          .project-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
          
          .project-category {
            margin-left: 0;
          }
          
          .project-actions {
            flex-direction: column;
          }
          
          .category-filter {
            gap: 0.5rem;
          }
          
          .filter-btn {
            padding: 0.5rem 1rem;
            font-size: 0.9rem;
          }
        }
      `}</style>
    </section>
  );
};

export default Projects;