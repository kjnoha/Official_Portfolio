import React from 'react';
import { Briefcase, Calendar } from 'lucide-react';
import { FaGithub } from 'react-icons/fa';
import Section from './Section';
import './Experience.css';

const Experience = () => {
  return (
    <Section id="experience" className="experience-section">
      <h2 className="section-title">Experience</h2>
      
      <div className="experience-timeline">
        <div className="timeline-item">
          <div className="timeline-dot">
            <Briefcase size={20} />
          </div>
          <div className="timeline-content shine-border-wrapper">
            <div className="timeline-header">
              <h3>Data Science and Analytics Intern</h3>
              <span className="timeline-date">
                <Calendar size={16} /> Mar 2025 – May 2025
              </span>
            </div>
            <h4 className="timeline-company">Zidio Development (Remote)</h4>
            
            <ul className="timeline-tasks">
              <li>
                Analysed IPL match data using Python and built an interactive Power BI dashboard to visualise 
                team performance, toss patterns, and match outcome trends across seasons. 
                <a href="https://github.com/kjnoha/ipl_dataAnalysis" target="_blank" rel="noreferrer" className="inline-icon-link" aria-label="GitHub">
                  <FaGithub size={16} />
                </a>
              </li>
              <li>
                Built an Employee Mood Analyzer in Python using VADER sentiment analysis to detect emotions 
                from employee text input and suggest personalised wellness responses.
                <a href="https://github.com/kjnoha/Employee_Mood_Analyzer" target="_blank" rel="noreferrer" className="inline-icon-link" aria-label="GitHub">
                  <FaGithub size={16} />
                </a>
              </li>
            </ul>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default Experience;

