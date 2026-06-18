import React from 'react';
import { Mail, Phone, Send } from 'lucide-react';
import { FaLinkedin, FaGithub } from 'react-icons/fa';
import Section from './Section';
import './Contact.css';

const Contact = () => {
  return (
    <Section id="contact" className="contact-section">
      <h2 className="section-title">Get In Touch</h2>
      <div className="contact-container shine-border-wrapper">
        <div className="contact-info">
          <h3>Let's Connect</h3>
          <p>
            I'm currently looking for new opportunities and collaborations. 
            Whether you have a question or just want to say hi, I'll try my best to get back to you!
          </p>
          
          <div className="contact-details">
            <a href="https://mail.google.com/mail/?view=cm&fs=1&to=kjnoha15@gmail.com" target="_blank" rel="noreferrer" className="contact-item">
              <div className="contact-icon">
                <Mail size={20} />
              </div>
              <span>kjnoha15@gmail.com</span>
            </a>
            
            <a href="tel:+918971070532" className="contact-item">
              <div className="contact-icon">
                <Phone size={20} />
              </div>
              <span>+91 8971070532</span>
            </a>
            
            <a href="https://linkedin.com/in/kj-noha" target="_blank" rel="noreferrer" className="contact-item">
              <div className="contact-icon">
                <FaLinkedin size={20} />
              </div>
              <span>linkedin.com/in/kj-noha</span>
            </a>
            
            <a href="https://github.com/kjnoha" target="_blank" rel="noreferrer" className="contact-item">
              <div className="contact-icon">
                <FaGithub size={20} />
              </div>
              <span>github.com/kjnoha</span>
            </a>
          </div>
        </div>

      </div>
    </Section>
  );
};

export default Contact;

