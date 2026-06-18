import React from 'react';
import { Award } from 'lucide-react';
import Section from './Section';
import './Certifications.css';

const Certifications = () => {
  const certificationsData = [
    { name: 'Google Data Analytics', issuer: 'Google', date: 'Oct 2025' },
    { name: 'Data Visualization with Python', issuer: 'Cognitive Class', date: 'Jul 2025' },
    { name: 'Data Science and Analytics', issuer: 'HP LIFE', date: 'Jul 2025' },
    { name: 'Data Analytics and Visualization Job Simulation', issuer: 'Forage', date: 'Oct 2024' },
    { name: 'Foundations of Cybersecurity', issuer: 'Google', date: 'Jan 2024' }
  ];

  return (
    <Section id="certifications" className="certifications-section">
      <h2 className="section-title">Certifications</h2>
      
      <div className="certifications-list">
        {certificationsData.map((cert, index) => (
          <div className="cert-item" key={index}>
            <div className="cert-icon">
              <Award size={24} />
            </div>
            <div className="cert-content">
              <h3>{cert.name}</h3>
              <div className="cert-details">
                <span className="cert-issuer">{cert.issuer}</span>
                <span className="cert-separator">•</span>
                <span className="cert-date">{cert.date}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
};

export default Certifications;
