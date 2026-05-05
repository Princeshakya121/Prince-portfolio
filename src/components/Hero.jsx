import { useRef } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { FiGithub, FiLinkedin, FiArrowDown, FiDownload, FiMail } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Hero.css';

export default function Hero() {
  const { personal } = portfolioData;
  const scrollRef = useRef(null);

  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };

  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="hero" className="hero section" ref={scrollRef}>
      {/* Decorative Rings */}
      <div className="hero__ring hero__ring--1" />
      <div className="hero__ring hero__ring--2" />
      <div className="hero__ring hero__ring--3" />

      <div className="container hero__container">
        {/* Badge */}
        <motion.div
          className="hero__badge"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
        >
          <span className="hero__badge-dot" />
          Available for opportunities
        </motion.div>

        {/* Name */}
        <motion.h1
          className="hero__name"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
        >
          Hi, I'm{' '}
          <span className="hero__name-highlight">{personal.name}</span>
        </motion.h1>

        {/* Typing Title */}
        <motion.div
          className="hero__title"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.5 }}
        >
          <TypeAnimation
            sequence={[
              'AI & Machine Learning Engineer',
              2000,
              'Software Developer',
              2000,
              'Computer Vision Enthusiast',
              2000,
              'Building Intelligent Systems',
              2000,
            ]}
            wrapper="span"
            speed={50}
            repeat={Infinity}
          />
        </motion.div>

        {/* Tagline */}
        <motion.p
          className="hero__tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.65 }}
        >
          {personal.tagline}
        </motion.p>

        {/* CTA Buttons */}
        <motion.div
          className="hero__ctas"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.8 }}
        >
          <button className="btn btn-primary" onClick={scrollToProjects} id="hero-view-projects">
            View Projects
          </button>
          <a
            href={personal.resumeUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            id="hero-download-resume"
          >
            <FiDownload size={16} />
            Download Resume
          </a>
          <button className="btn btn-outline" onClick={scrollToContact} id="hero-contact">
            <FiMail size={16} />
            Contact Me
          </button>
        </motion.div>

        {/* Social Links */}
        <motion.div
          className="hero__socials"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.7, delay: 1 }}
        >
          <a
            href={personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            aria-label="GitHub"
          >
            <FiGithub size={20} />
          </a>
          <div className="hero__social-divider" />
          <a
            href={personal.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            className="hero__social-link"
            aria-label="LinkedIn"
          >
            <FiLinkedin size={20} />
          </a>
          <div className="hero__social-divider" />
          <a
            href={`mailto:${personal.email}`}
            className="hero__social-link"
            aria-label="Email"
          >
            <FiMail size={20} />
          </a>
        </motion.div>

        {/* Scroll Indicator */}
        <motion.div
          className="hero__scroll-hint"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.4 }}
        >
          <motion.div
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          >
            <FiArrowDown size={18} />
          </motion.div>
          <span>Scroll to explore</span>
        </motion.div>
      </div>

      {/* Tech Floating Chips */}
      <div className="hero__chips">
        {['Python', 'ML', 'AI', 'OpenCV', 'NLP', 'React'].map((chip, i) => (
          <motion.div
            key={chip}
            className="hero__chip"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 0.6, scale: 1 }}
            transition={{ delay: 1.2 + i * 0.1, duration: 0.4 }}
            style={{ '--chip-delay': `${i * 0.7}s` }}
          >
            {chip}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
