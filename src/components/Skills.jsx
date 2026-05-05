import { useState } from 'react';
import { motion } from 'framer-motion';
import {
  FiCode, FiGlobe, FiDatabase, FiCpu,
  FiCloud, FiShield, FiTerminal, FiGitBranch,
} from 'react-icons/fi';
import {
  SiPython, SiJavascript, SiHtml5, SiReact,
  SiMysql, SiGit, SiTensorflow, SiCplusplus,
  SiSqlite, SiOpencv, SiHuggingface, SiGooglecloud,
  SiKalilinux, SiGnubash,
} from 'react-icons/si';
import { portfolioData } from '../data/portfolioData';
import './Skills.css';

const categoryColors = {
  Programming: '#00d4ff',
  'Web Development': '#7c3aed',
  Database: '#10b981',
  'AI & ML': '#f59e0b',
  Tools: '#ec4899',
};

/* Map skill names to guaranteed-valid icons */
const skillIconMap = {
  Python: SiPython,
  JavaScript: SiJavascript,
  'C++': SiCplusplus,
  HTML5: SiHtml5,
  CSS3: FiGlobe,
  'React.js': SiReact,
  MySQL: SiMysql,
  SQLite: SiSqlite,
  'Machine Learning': FiCpu,
  'Deep Learning': SiTensorflow,
  'Computer Vision': SiOpencv,
  NLP: SiHuggingface,
  'Cloud Computing': SiGooglecloud,
  'Cyber Security': SiKalilinux,
  'Shell Scripting': SiGnubash,
  'Git & GitHub': SiGit,
};

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: i * 0.08, ease: 'easeOut' },
  }),
};

function SkillBar({ skill, color, index }) {
  const Icon = skillIconMap[skill.name] || FiCode;
  return (
    <motion.div
      className="skill-item"
      variants={fadeUp}
      custom={index}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true }}
    >
      <div className="skill-item__header">
        <div className="skill-item__icon" style={{ color }}>
          <Icon size={18} />
        </div>
        <span className="skill-item__name">{skill.name}</span>
        <span className="skill-item__percent" style={{ color }}>{skill.level}%</span>
      </div>
      <div className="skill-item__bar-track">
        <motion.div
          className="skill-item__bar-fill"
          style={{ background: `linear-gradient(90deg, ${color}, ${color}99)` }}
          initial={{ width: 0 }}
          whileInView={{ width: `${skill.level}%` }}
          transition={{ duration: 1, delay: index * 0.08, ease: 'easeOut' }}
          viewport={{ once: true }}
        />
      </div>
    </motion.div>
  );
}

export default function Skills() {
  const { skills } = portfolioData;
  const categories = Object.keys(skills);
  const [activeTab, setActiveTab] = useState(categories[0]);

  return (
    <section id="skills" className="skills section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Technical Skills</span>
          <h2 className="section-title">My <span>Expertise</span></h2>
          <p className="section-subtitle">
            Technologies and tools I use to build intelligent, scalable solutions.
          </p>
        </motion.div>

        {/* Category Tabs */}
        <motion.div
          className="skills__tabs"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
        >
          {categories.map((cat) => (
            <button
              key={cat}
              className={`skills__tab ${activeTab === cat ? 'active' : ''}`}
              onClick={() => setActiveTab(cat)}
              style={activeTab === cat ? { '--tab-color': categoryColors[cat] } : {}}
            >
              <span
                className="skills__tab-dot"
                style={{ background: categoryColors[cat] }}
              />
              {cat}
            </button>
          ))}
        </motion.div>

        {/* Skills Grid */}
        <motion.div
          key={activeTab}
          className="skills__grid"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.35 }}
        >
          {skills[activeTab].map((skill, i) => (
            <SkillBar
              key={skill.name}
              skill={skill}
              color={categoryColors[activeTab]}
              index={i}
            />
          ))}
        </motion.div>

        {/* Additional Tech Badges */}
        <motion.div
          className="skills__all-badges"
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, delay: 0.3 }}
        >
          <p className="skills__badge-label">Also familiar with</p>
          <div className="skills__badge-cloud">
            {[
              'NumPy', 'Pandas', 'Flask', 'Jupyter', 'VS Code',
              'Linux', 'Arduino', 'REST APIs', 'JWT', 'AI Automation',
            ].map((tag) => (
              <span key={tag} className="skills__badge">{tag}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
