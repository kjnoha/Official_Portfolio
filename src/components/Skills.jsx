import React from 'react';
import Section from './Section';
import BorderBeam from './BorderBeam';
import './Skills.css';

import { FaPython, FaHtml5, FaCss3Alt, FaJs, FaPhp, FaGitAlt } from 'react-icons/fa';
import { 
  FileCode2, Database, Library, Calculator, BrainCircuit, LineChart, 
  Brain, Bot, Smile, Network, PieChart, Layers, Server 
} from 'lucide-react';

const Skills = () => {
  const skillCategories = [
    {
      title: 'Languages',
      skills: [
        { name: 'Python', icon: <FaPython /> },
        { name: 'C', icon: <FileCode2 size={16} /> },
        { name: 'SQL', icon: <Database size={16} /> }
      ]
    },
    {
      title: 'Libraries & Frameworks',
      skills: [
        { name: 'Pandas', icon: <Library size={16} /> },
        { name: 'NumPy', icon: <Calculator size={16} /> },
        { name: 'Scikit-learn', icon: <BrainCircuit size={16} /> },
        { name: 'Matplotlib', icon: <LineChart size={16} /> },
        { name: 'TensorFlow', icon: <Brain size={16} /> }
      ]
    },
    {
      title: 'AI & NLP',
      skills: [
        { name: 'NLP', icon: <BrainCircuit size={16} /> },
        { name: 'LLMs', icon: <Bot size={16} /> },
        { name: 'Sentiment Analysis (VADER)', icon: <Smile size={16} /> },
        { name: 'Agentic RAG', icon: <Network size={16} /> },
        { name: 'Deep Learning', icon: <Brain size={16} /> }
      ]
    },
    {
      title: 'Tools & Platforms',
      skills: [
        { name: 'Power BI', icon: <PieChart size={16} /> },
        { name: 'MySQL', icon: <Database size={16} /> },
        { name: 'Streamlit', icon: <Layers size={16} /> },
        { name: 'Git', icon: <FaGitAlt /> }
      ]
    },
    {
      title: 'Web Technologies',
      skills: [
        { name: 'HTML', icon: <FaHtml5 /> },
        { name: 'CSS', icon: <FaCss3Alt /> },
        { name: 'JavaScript', icon: <FaJs /> },
        { name: 'PHP', icon: <FaPhp /> },
        { name: 'REST APIs', icon: <Server size={16} /> }
      ]
    }
  ];

  return (
    <Section id="skills" className="skills-section">
      <h2 className="section-title">Technical Skills</h2>
      
      <div className="skills-container">
        {skillCategories.map((category, index) => (
          <div className="skill-category" key={index}>
            <BorderBeam size={250} duration={12} delay={index * 2} />
            <h3 className="category-title">{category.title}</h3>
            <div className="skill-tags">
              {category.skills.map((skill, i) => (
                <span className="skill-tag" key={i}>
                  <span className="skill-icon">{skill.icon}</span>
                  {skill.name}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Skills;
