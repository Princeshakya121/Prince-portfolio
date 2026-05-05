import { useState } from 'react';
import { motion } from 'framer-motion';
import { FiGithub, FiExternalLink, FiChevronRight } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Projects.css';

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1, y: 0,
    transition: { duration: 0.6, delay: i * 0.12, ease: 'easeOut' },
  }),
};

function ProjectCard({ project, index }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.article
      className={`project-card glass-card ${project.featured ? 'project-card--featured' : ''}`}
      style={{ '--accent': project.accentColor }}
      variants={cardVariants}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount: 0.2 }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      whileHover={{ y: -8, transition: { duration: 0.3 } }}
    >
      {/* Top accent line */}
      <div className="project-card__accent-line" />

      {/* Header */}
      <div className="project-card__header">
        <div className="project-card__number">
          {String(index + 1).padStart(2, '0')}
        </div>
        <div className="project-card__category-badge">
          {project.category}
        </div>
        {project.featured && (
          <span className="project-card__featured-badge">⚡ Featured</span>
        )}
      </div>

      {/* Title */}
      <h3 className="project-card__title">{project.title}</h3>

      {/* Description */}
      <p className="project-card__desc">{project.description}</p>

      {/* Highlights */}
      <ul className="project-card__highlights">
        {project.highlights.map((h, i) => (
          <li key={i}>
            <FiChevronRight size={13} />
            {h}
          </li>
        ))}
      </ul>

      {/* Tech Stack */}
      <div className="project-card__tech">
        {project.tech.map(t => (
          <span key={t} className="project-card__tech-tag">{t}</span>
        ))}
      </div>

      {/* Actions */}
      <div className="project-card__actions">
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card__link"
          aria-label={`GitHub - ${project.title}`}
        >
          <FiGithub size={16} />
          View Code
        </a>
        <a
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
          className="project-card__link-icon"
          aria-label={`Open ${project.title}`}
        >
          <FiExternalLink size={16} />
        </a>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const { projects } = portfolioData;
  const featured = projects.filter(p => p.featured);
  const rest = projects.filter(p => !p.featured);

  return (
    <section id="projects" className="projects section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Portfolio</span>
          <h2 className="section-title">Featured <span>Projects</span></h2>
          <p className="section-subtitle">
            AI-powered applications and software solutions I've built from concept to deployment.
          </p>
        </motion.div>

        {/* Featured Projects — larger cards */}
        <div className="projects__featured-grid">
          {featured.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={i} />
          ))}
        </div>

        {/* More Projects divider */}
        <motion.div
          className="projects__divider"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span>More Projects</span>
        </motion.div>

        {/* Other Projects */}
        <div className="projects__rest-grid">
          {rest.map((project, i) => (
            <ProjectCard key={project.id} project={project} index={featured.length + i} />
          ))}
        </div>

        {/* GitHub CTA */}
        <motion.div
          className="projects__github-cta"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
        >
          <a
            href={portfolioData.personal.github}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn-secondary"
            id="view-all-github"
          >
            <FiGithub size={17} />
            View All on GitHub
          </a>
        </motion.div>
      </div>
    </section>
  );
}
