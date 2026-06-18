import React from 'react';
import { ArrowDown, Download, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import Section from './Section';
import './Hero.css';

const Hero = () => {
  return (
    <Section id="hero" className="hero-section">
      <div className="hero-content">
        <p className="hero-greeting">Hi, my name is</p>
        <h1 className="hero-name">K J Noha.</h1>
        <h2 className="hero-title">Computer Science Graduate | Data Science & AI Enthusiast</h2>
        
        <p className="hero-description">
          B.Tech CSE graduate passionate about data science, machine learning, NLP, 
          and building AI-powered applications that solve real-world problems.
        </p>

        <div className="hero-cta">
          <a href="#projects" className="btn btn-primary">
            View Projects <ArrowDown size={18} />
          </a>
          <a href="/assets/resume.pdf" target="_blank" rel="noreferrer" className="btn btn-outline">
            Download Resume <Download size={18} />
          </a>
        </div>

        <div className="hero-social">
          <a href="https://github.com/kjnoha" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub size={24} />
          </a>
          <a href="https://linkedin.com/in/kj-noha" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin size={24} />
          </a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=kjnoha15@gmail.com" target="_blank" rel="noreferrer" aria-label="Email">
            <Mail size={24} />
          </a>
        </div>
      </div>
      
      {/* Optional: Add a 3D or abstract data visualization graphic here */}
      <div className="hero-image-container">
        <div className="hero-blob"></div>
        <img 
          src="/assets/profile.jpg" 
          alt="K J Noha" 
          className="hero-image"
          onError={(e) => {
            e.target.style.display = 'none';
            e.target.nextSibling.style.display = 'flex';
          }}
        />
        <div className="image-placeholder" style={{ display: 'none' }}>
          <span>Profile Image Placeholder</span>
        </div>
      </div>
    </Section>
  );
};

export default Hero;

