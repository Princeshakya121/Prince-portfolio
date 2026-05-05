import { motion } from 'framer-motion';
import { FiMapPin, FiCalendar, FiAward } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Education.css';

export default function Education() {
  const { education } = portfolioData;

  return (
    <section id="education" className="education section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Academic Background</span>
          <h2 className="section-title">My <span>Education</span></h2>
          <p className="section-subtitle">
            Academic foundation that drives my passion for AI and innovation.
          </p>
        </motion.div>

        <div className="education__cards">
          {education.map((edu, i) => (
            <motion.div
              key={i}
              className="education__card glass-card"
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true, amount: 0.3 }}
              transition={{ duration: 0.6, delay: i * 0.15 }}
              whileHover={{ y: -6, transition: { duration: 0.3 } }}
            >
              {/* Top Accent */}
              <div className="education__card-accent" />

              <div className="education__card-inner">
                {/* Left: Degree Info */}
                <div className="education__main">
                  <div className="education__degree-badge">
                    <FiAward size={20} />
                    <span>{edu.degree}</span>
                  </div>
                  <h3 className="education__field">{edu.field}</h3>
                  <p className="education__university">{edu.university}</p>

                  <div className="education__meta">
                    <span className="education__meta-item">
                      <FiMapPin size={14} />
                      {edu.location}
                    </span>
                    <span className="education__meta-item">
                      <FiCalendar size={14} />
                      {edu.duration}
                    </span>
                  </div>

                  <ul className="education__highlights">
                    {edu.highlights.map((h, j) => (
                      <li key={j}>{h}</li>
                    ))}
                  </ul>
                </div>

                {/* Right: CGPA */}
                <div className="education__cgpa-block">
                  <div className="education__cgpa-ring">
                    <svg viewBox="0 0 100 100" className="education__ring-svg">
                      <circle cx="50" cy="50" r="42" className="education__ring-track" />
                      <motion.circle
                        cx="50" cy="50" r="42"
                        className="education__ring-fill"
                        initial={{ strokeDashoffset: 264 }}
                        whileInView={{ strokeDashoffset: 264 - (264 * (edu.cgpa / 10)) }}
                        viewport={{ once: true }}
                        transition={{ duration: 1.5, ease: 'easeOut', delay: 0.3 }}
                      />
                    </svg>
                    <div className="education__cgpa-label">
                      <span className="education__cgpa-value gradient-text">{edu.cgpa}</span>
                      <span className="education__cgpa-sub">CGPA</span>
                    </div>
                  </div>
                  <p className="education__semester">Till {edu.semester}</p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
