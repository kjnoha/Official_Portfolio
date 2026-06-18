import React from 'react';
import { BookOpen, Code, Brain } from 'lucide-react';
import BorderBeam from './BorderBeam';
import Section from './Section';
import './About.css';

const About = () => {
  return (
    <Section id="about" className="about-section">
      <h2 className="section-title">About Me</h2>
      
      <div className="about-content">
        <div className="about-text">
          <p>
            I have completed my B.Tech in Computer Science and Engineering at <strong>NMAM Institute of Technology, Nitte</strong> (Aug 2022 – May 2026).
          </p>
          <p>
            My passion lies at the intersection of Data Science, Machine Learning, and Natural Language Processing (NLP). 
            I am driven by the challenge of transforming raw data into actionable insights and building practical AI tools 
            that solve real-world problems.
          </p>
          <p>
            Through hands-on internships and extensive project work, I've gained experience in analyzing real-world datasets, 
            developing deep learning models, and deploying intelligent applications using modern tech stacks.
          </p>
        </div>

        <div className="about-cards">
          <div className="about-card">
            <BorderBeam size={200} duration={8} />
            <div className="about-card-icon">
              <Brain size={28} />
            </div>
            <h3>AI & ML</h3>
            <p>Developing predictive models and deep learning architectures.</p>
          </div>
          <div className="about-card">
            <BorderBeam size={200} duration={8} delay={2} />
            <div className="about-card-icon">
              <BookOpen size={28} />
            </div>
            <h3>Data Science</h3>
            <p>Extracting insights through EDA and building interactive dashboards.</p>
          </div>
          <div className="about-card">
            <BorderBeam size={200} duration={8} delay={4} />
            <div className="about-card-icon">
              <Code size={28} />
            </div>
            <h3>NLP / LLMs</h3>
            <p>Creating sentiment analyzers and agentic RAG pipelines.</p>
          </div>
        </div>
      </div>
    </Section>
  );
};

export default About;

