import { motion } from 'framer-motion';
import { FiShield, FiStar, FiCode, FiAward } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Experience.css';

const iconMap = { shield: FiShield, star: FiStar, code: FiCode, award: FiAward };

export default function Experience() {
  const { experience } = portfolioData;

  return (
    <section id="experience" className="experience section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Achievements</span>
          <h2 className="section-title">
            Certifications & <span>Experience</span>
          </h2>
          <p className="section-subtitle">
            Recognition and training that shaped my technical foundation.
          </p>
        </motion.div>

        <div className="experience__timeline">
          {experience.map((item, i) => {
            const Icon = iconMap[item.icon] || FiAward;
            return (
              <motion.div
                key={i}
                className="experience__item"
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                {/* Timeline connector */}
                <div className="experience__connector">
                  <div
                    className="experience__icon"
                    style={{ background: `color-mix(in srgb, ${item.color} 12%, transparent)`, borderColor: `color-mix(in srgb, ${item.color} 30%, transparent)`, color: item.color }}
                  >
                    <Icon size={20} />
                  </div>
                  {i < experience.length - 1 && (
                    <div className="experience__line" style={{ background: `linear-gradient(${item.color}, ${experience[i + 1].color})` }} />
                  )}
                </div>

                {/* Card */}
                <motion.div
                  className="experience__card glass-card"
                  whileHover={{ x: 6, transition: { duration: 0.2 } }}
                >
                  <div className="experience__card-header">
                    <span
                      className="experience__year"
                      style={{ color: item.color }}
                    >
                      {item.year}
                    </span>
                    <span
                      className="experience__type"
                      style={{
                        background: `color-mix(in srgb, ${item.color} 10%, transparent)`,
                        color: item.color,
                        borderColor: `color-mix(in srgb, ${item.color} 25%, transparent)`,
                      }}
                    >
                      {item.type}
                    </span>
                  </div>
                  <h3 className="experience__title">{item.title}</h3>
                  <p className="experience__org">{item.organization}</p>
                  <p className="experience__desc">{item.description}</p>
                </motion.div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
