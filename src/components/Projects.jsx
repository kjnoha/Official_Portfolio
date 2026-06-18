import React from 'react';
import { ExternalLink } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Section from './Section';
import './Projects.css';

const Projects = () => {
  const projectsData = [
    {
      title: 'Fake News Detection using Data and AI',
      year: '2026',
      tags: ['NLP', 'LLMs', 'Machine Learning'],
      description: [
        'Built a fake news detection system (94.5% accuracy) using a 5-model ML ensemble and LLMs across 127K+ articles.',
        'Designed an Agentic RAG pipeline with self-correction loops, reducing false positives by 18% via rigorous quality processes.'
      ],
      github: 'https://github.com/kjnoha',
      image: '/assets/project-fakenews.png'
    },
    {
      title: 'Indian Cuisine Classifier',
      year: '2025',
      tags: ['Python', 'TensorFlow', 'DenseNet121', 'Streamlit'],
      description: [
        'Built a deep learning model using DenseNet121 transfer learning to classify North Indian vs South Indian food images.',
        'Achieved 93.88% test accuracy and deployed the model as an interactive Streamlit web application.'
      ],
      github: 'https://github.com/kjnoha/Indian-Cusine-Classifier',
      image: '/assets/project-cuisine.png'
    },
    {
      title: 'Zomato Dataset – Restaurant Insights Dashboard',
      year: '2025',
      tags: ['Python', 'Power BI', 'EDA'],
      description: [
        'Performed exploratory data analysis on the Zomato restaurant dataset to uncover cuisine preferences, pricing patterns, and rating trends.',
        'Built an interactive Power BI dashboard with dynamic slicers for city, cuisine type, and price range to present actionable restaurant insights.'
      ],
      github: 'https://github.com/kjnoha/Zomato_Data_Analysis',
      image: '/assets/project-zomato.png'
    },
    {
      title: 'Weather Forecast Web Application',
      year: '2024',
      tags: ['HTML', 'CSS', 'JavaScript', 'REST API'],
      description: [
        'Developed a responsive weather app integrated with a live weather API, featuring automatic location detection and city-based search functionality.',
        'Implemented dynamic UI updates and a dark mode toggle, enhancing user experience through clean interface design.'
      ],
      github: 'https://github.com/kjnoha/Weather-web-application-Vaayu-',
      image: '/assets/project-weather.png'
    },
    {
      title: 'Online Quiz System',
      year: '2026',
      tags: ['PHP', 'MySQL', 'HTML', 'CSS'],
      description: [
        'Built a web-based quiz application with separate user and admin roles, featuring registration, quiz-taking, and secure password handling.',
        'Developed an admin dashboard to seamlessly manage questions and track user results across a MySQL database.'
      ],
      github: 'https://github.com/kjnoha/Online_Quiz_System',
      image: '/assets/project-quiz.png'
    }
  ];

  return (
    <Section id="projects" className="projects-section">
      <h2 className="section-title">Projects</h2>
      
      <div className="projects-grid">
        {projectsData.map((project, index) => (
          <div className="project-card shine-border-wrapper" key={index}>
            <div className="project-image-container">
              <img 
                src={project.image} 
                alt={project.title} 
                className="project-image"
                onError={(e) => {
                  e.target.style.display = 'none';
                  e.target.nextSibling.style.display = 'flex';
                }}
              />
              <div className="image-placeholder" style={{ display: 'none' }}>
                <span>{project.title} Image Placeholder</span>
              </div>
              <div className="project-links">
                <a href={project.github} target="_blank" rel="noreferrer" aria-label="GitHub">
                  <FaGithub size={20} />
                </a>
              </div>
            </div>
            
            <div className="project-content">
              <div className="project-header">
                <h3>{project.title}</h3>
                <span className="project-year">{project.year}</span>
              </div>
              
              <ul className="project-description">
                {project.description.map((desc, i) => (
                  <li key={i}>{desc}</li>
                ))}
              </ul>
              
              <div className="project-tags">
                {project.tags.map((tag, i) => (
                  <span className="tag" key={i}>{tag}</span>
                ))}
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Projects;

