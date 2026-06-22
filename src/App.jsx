import React from 'react';
import './App.css'; // <-- This links your custom style rules directly!

export default function App() {
  // Configured data profile
  const portfolioData = {
    name: "Bhone Pyae Aye",
    title: "Full-Stack Developer & Educator",
    bio: "Building impactful digital solutions, from real-time machine learning applications to scalable e-learning platforms.",
    skills: ["React", "JavaScript", "Python", "Node.js", "PHP", "MySQL"],
    
    projects: [
      {
        id: 1,
        title: "Real-Time Currency Recognition System",
        description: "A machine learning-powered web application designed to assist visually impaired individuals by identifying local currency notes instantly via webcam stream.",
        tags: ["React", "Python", "TensorFlow"],
        liveLink: "#",
        githubLink: "#"
      },
      {
        id: 2,
        title: "WYNS Learning Platform",
        description: "An affordable, localized digital learning system built to streamline international high school curriculum delivery and student performance tracking.",
        tags: ["React", "PHP", "MySQL"],
        liveLink: "#",
        githubLink: "#"
      }
    ],
    
    experience: [
      {
        role: "Lead Developer & Project Founder",
        company: "StudyRightNow",
        period: "2026 - Present",
        achievements: [
          "Designed and deployed a comprehensive computing and programming curriculum.",
          "Managed a cross-functional team of 8-10 members to deliver educational tech solutions."
        ]
      }
    ]
  };

  const { name, title, bio, skills, projects, experience } = portfolioData;

  return (
    <div className="portfolio-container">
      
      {/* 1. HERO SECTION */}
      <header className="section-wrapper hero">
        <p className="hero-subtitle">Hi, my name is</p>
        <h1 className="hero-name">{name}</h1>
        <h2 className="hero-title">{title}</h2>
        <p className="hero-bio">{bio}</p>
        
        <div className="skills-grid">
          {skills.map((skill, i) => (
            <span key={i} className="skill-pill">{skill}</span>
          ))}
        </div>
      </header>

      <hr className="divider" />

      {/* 2. EXPERIENCE SECTION */}
      <section className="section-wrapper">
        <h3 className="section-heading">
          <span className="section-number">01.</span> Where I've Worked
        </h3>
        <div>
          {experience.map((exp, idx) => (
            <div key={idx} className="exp-block">
              <h4 className="exp-role">
                {exp.role} <span className="exp-company">@ {exp.company}</span>
              </h4>
              <p className="exp-time">{exp.period}</p>
              <ul className="exp-list">
                {exp.achievements.map((item, i) => (
                  <li key={i}>{item}</li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* 3. PROJECTS SECTION */}
      <section className="section-wrapper">
        <h3 className="section-heading">
          <span className="section-number">02.</span> Feature Projects
        </h3>
        <div className="projects-grid">
          {projects.map((project) => (
            <div key={project.id} className="project-card">
              <div>
                <h4 className="project-title">{project.title}</h4>
                <p className="project-desc">{project.description}</p>
              </div>
              <div>
                <div className="project-tags">
                  {project.tags.map((tag, idx) => (
                    <span key={idx} className="project-tag">{tag}</span>
                  ))}
                </div>
                <div className="project-links">
                  <a href={project.liveLink} target="_blank" rel="noreferrer" className="link-primary">
                    Live Demo →
                  </a>
                  <a href={project.githubLink} target="_blank" rel="noreferrer" className="link-secondary">
                    GitHub
                  </a>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <hr className="divider" />

      {/* 4. CONTACT SECTION */}
      <footer className="contact-footer">
        <p className="contact-mini">03. What's Next?</p>
        <h3 className="contact-title">Get In Touch</h3>
        <p className="contact-text">
          Whether you have an upcoming software project, an educational platform idea, or just want to discuss tech, feel free to send a message!
        </p>
        <a href="mailto:your.email@example.com" className="btn-contact">
          Say Hello
        </a>
      </footer>

    </div>
  );
}