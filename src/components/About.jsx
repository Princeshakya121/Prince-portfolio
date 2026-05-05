import { motion } from 'framer-motion';
import { FiCheckCircle } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import profileImg from '../assets/profile.jpg';
import './About.css';

const fadeUp = {
  hidden: { opacity: 0, y: 40 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.15, ease: 'easeOut' },
  }),
};

export default function About() {
  const { about } = portfolioData;

  return (
    <section id="about" className="about section">
      <div className="container">
        <motion.div
          className="section-header"
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
        >
          <span className="section-tag">About Me</span>
          <h2 className="section-title">
            Who I <span>Am</span>
          </h2>
          <p className="section-subtitle">
            A passionate AI/ML engineer crafting solutions at the intersection of technology and impact.
          </p>
        </motion.div>

        <div className="about__grid">
          {/* Avatar + Visual Side */}
          <motion.div
            className="about__visual"
            variants={fadeUp}
            custom={1}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <div className="about__avatar-wrapper">
              <div className="about__avatar-glow" />
              <div className="about__avatar">
                <img src={profileImg} alt={portfolioData.personal.name} className="about__image" />
              </div>
              {/* Floating decorative dots */}
              <div className="about__dot about__dot--1" />
              <div className="about__dot about__dot--2" />
              <div className="about__dot about__dot--3" />
            </div>

            {/* Stats */}
            <div className="about__stats">
              {about.stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  className="about__stat glass-card"
                  variants={fadeUp}
                  custom={2 + i * 0.3}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                >
                  <span className="about__stat-value gradient-text">{stat.value}</span>
                  <span className="about__stat-label">{stat.label}</span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Content Side */}
          <motion.div
            className="about__content"
            variants={fadeUp}
            custom={1.5}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            <p className="about__summary">{about.summary}</p>

            <div className="about__highlights">
              <h3 className="about__highlights-title">What I Specialize In</h3>
              <ul className="about__highlight-list">
                {about.highlights.map((item, i) => (
                  <motion.li
                    key={i}
                    className="about__highlight-item"
                    variants={fadeUp}
                    custom={2 + i * 0.2}
                    initial="hidden"
                    whileInView="visible"
                    viewport={{ once: true }}
                  >
                    <FiCheckCircle className="about__check-icon" size={18} />
                    <span>{item}</span>
                  </motion.li>
                ))}
              </ul>
            </div>

            <div className="about__ctas">
              <a
                href={portfolioData.personal.resumeUrl}
                download
                className="btn btn-primary"
                id="about-download-resume"
              >
                Download Resume
              </a>
              <button
                className="btn btn-secondary"
                onClick={() =>
                  document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })
                }
                id="about-contact-me"
              >
                Contact Me
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
