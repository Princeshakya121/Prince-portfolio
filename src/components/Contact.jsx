import { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { FiMail, FiPhone, FiMapPin, FiSend, FiGithub, FiLinkedin } from 'react-icons/fi';
import { portfolioData } from '../data/portfolioData';
import './Contact.css';

const contactInfo = [
  { icon: FiMail, label: 'Email', value: portfolioData.personal.email, href: `mailto:${portfolioData.personal.email}` },
  { icon: FiPhone, label: 'Phone', value: portfolioData.personal.phone, href: `tel:${portfolioData.personal.phone}` },
  { icon: FiMapPin, label: 'Location', value: portfolioData.personal.location, href: null },
];

export default function Contact() {
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', message: '' });
  const [status, setStatus] = useState('idle'); // idle | sending | sent | error
  const formRef = useRef(null);

  const handleChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setStatus('sending');
    // Simulate async submit (replace with real API/emailjs)
    setTimeout(() => {
      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setStatus('idle'), 5000);
    }, 1500);
  };

  return (
    <section id="contact" className="contact section">
      <div className="container">
        <motion.div
          className="section-header"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <span className="section-tag">Get In Touch</span>
          <h2 className="section-title">Let's <span>Connect</span></h2>
          <p className="section-subtitle">
            Open to full-time roles, freelance projects, and collaborations in AI/ML and software development.
          </p>
        </motion.div>

        <div className="contact__grid">
          {/* Left: Info */}
          <motion.div
            className="contact__info"
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="contact__info-intro">
              <h3>Interested in working together?</h3>
              <p>
                Whether you have a project idea, job opportunity, or just want to chat about AI — my inbox is always open. I typically respond within 24 hours.
              </p>
            </div>

            {contactInfo.map((item, i) => {
              const Icon = item.icon;
              const content = (
                <div className="contact__info-card glass-card" key={i}>
                  <div className="contact__info-icon">
                    <Icon size={20} />
                  </div>
                  <div>
                    <p className="contact__info-label">{item.label}</p>
                    <p className="contact__info-value">{item.value}</p>
                  </div>
                </div>
              );
              return item.href ? (
                <a key={i} href={item.href} className="contact__info-link">
                  {content}
                </a>
              ) : content;
            })}

            {/* Social Buttons */}
            <div className="contact__socials">
              <a
                href={portfolioData.personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-btn"
                id="contact-github"
              >
                <FiGithub size={18} />
                GitHub
              </a>
              <a
                href={portfolioData.personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="contact__social-btn contact__social-btn--linkedin"
                id="contact-linkedin"
              >
                <FiLinkedin size={18} />
                LinkedIn
              </a>
            </div>
          </motion.div>

          {/* Right: Form */}
          <motion.div
            className="contact__form-wrapper"
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form
              className="contact__form glass-card"
              onSubmit={handleSubmit}
              ref={formRef}
            >
              <h3 className="contact__form-title">Send a Message</h3>

              <div className="contact__form-row">
                <div className="contact__field">
                  <label htmlFor="name">Your Name</label>
                  <input
                    id="name"
                    type="text"
                    name="name"
                    placeholder="John Doe"
                    value={formData.name}
                    onChange={handleChange}
                    required
                  />
                </div>
                <div className="contact__field">
                  <label htmlFor="email">Email Address</label>
                  <input
                    id="email"
                    type="email"
                    name="email"
                    placeholder="john@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    required
                  />
                </div>
              </div>

              <div className="contact__field">
                <label htmlFor="subject">Subject</label>
                <input
                  id="subject"
                  type="text"
                  name="subject"
                  placeholder="Job Opportunity / Collaboration"
                  value={formData.subject}
                  onChange={handleChange}
                  required
                />
              </div>

              <div className="contact__field">
                <label htmlFor="message">Message</label>
                <textarea
                  id="message"
                  name="message"
                  rows={5}
                  placeholder="Tell me about your project or opportunity..."
                  value={formData.message}
                  onChange={handleChange}
                  required
                />
              </div>

              <button
                type="submit"
                className={`btn btn-primary contact__submit ${status === 'sending' ? 'sending' : ''}`}
                disabled={status === 'sending' || status === 'sent'}
                id="contact-submit"
              >
                {status === 'idle' && <><FiSend size={16} /> Send Message</>}
                {status === 'sending' && <><span className="spinner" /> Sending...</>}
                {status === 'sent' && '✓ Message Sent!'}
                {status === 'error' && 'Try Again'}
              </button>

              {status === 'sent' && (
                <motion.p
                  className="contact__success"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                >
                  Thanks for reaching out! I'll get back to you soon.
                </motion.p>
              )}
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
