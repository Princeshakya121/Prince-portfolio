import { motion } from 'framer-motion';
import { FiGithub, FiLinkedin, FiMail, FiHeart } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Footer.css';

const quickLinks = [
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Education', href: '#education' },
  { label: 'Contact', href: '#contact' },
];

export default function Footer() {
  const { personal } = portfolioData;
  const year = new Date().getFullYear();

  const scrollTo = (href) => {
    document.querySelector(href)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="footer">
      <div className="footer__inner container">
        {/* Brand */}
        <motion.div
          className="footer__brand"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
        >
          <div className="footer__logo">
            <span className="logo-bracket">&lt;</span>
            <span className="logo-name">PS</span>
            <span className="logo-bracket">/&gt;</span>
          </div>
          <p className="footer__tagline">{personal.tagline}</p>
          <div className="footer__socials">
            <a href={personal.github} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
              <FiGithub size={18} />
            </a>
            <a href={personal.linkedin} target="_blank" rel="noopener noreferrer" aria-label="LinkedIn">
              <FiLinkedin size={18} />
            </a>
            <a href={`mailto:${personal.email}`} aria-label="Email">
              <FiMail size={18} />
            </a>
          </div>
        </motion.div>

        {/* Quick Links */}
        <motion.div
          className="footer__links"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <h4>Quick Links</h4>
          <ul>
            {quickLinks.map(l => (
              <li key={l.href}>
                <button onClick={() => scrollTo(l.href)}>{l.label}</button>
              </li>
            ))}
          </ul>
        </motion.div>

        {/* Contact */}
        <motion.div
          className="footer__contact"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          <h4>Contact</h4>
          <a href={`mailto:${personal.email}`}>{personal.email}</a>
          <span>{personal.location}</span>
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-outline footer__resume-btn"
          >
            View Resume
          </a>
        </motion.div>
      </div>

      {/* Bottom Bar */}
      <div className="footer__bottom">
        <div className="container footer__bottom-inner">
          <p>
            © {year} <strong>{personal.name}</strong>. All rights reserved.
          </p>
          <p className="footer__made-with">
            Made with <FiHeart className="footer__heart" size={12} /> using React & Framer Motion
          </p>
        </div>
      </div>
    </footer>
  );
}
