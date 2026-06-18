import React from 'react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import { Mail, ArrowRight } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container footer-container">
        <div className="footer-logo">
          KJN<span>.</span>
        </div>

        <div className="footer-socials">
          <a href="https://github.com/kjnoha" target="_blank" rel="noreferrer" aria-label="GitHub">
            <FaGithub size={20} />
          </a>
          <a href="https://linkedin.com/in/kj-noha" target="_blank" rel="noreferrer" aria-label="LinkedIn">
            <FaLinkedin size={20} />
          </a>
          <a href="https://mail.google.com/mail/?view=cm&fs=1&to=kjnoha15@gmail.com" target="_blank" rel="noreferrer" aria-label="Email">
            <Mail size={20} />
          </a>
        </div>

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} K J Noha</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
