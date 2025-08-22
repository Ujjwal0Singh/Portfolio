import './index.css'
import {FaLinkedin, FaGithub, FaTwitter, FaEnvelope} from 'react-icons/fa'

const Connect = () => (
  <section id="connect" className="connect-section">
    <h2>Let's Connect</h2>
    <div className="connect-links">
      <a
        href="https://www.linkedin.com/in/ujjwal-singh-12ka4"
        target="_blank"
        rel="noopener noreferrer"
        className="connect-link"
        aria-label="LinkedIn"
      >
        <FaLinkedin className="connect-icon" />
        <span>LinkedIn</span>
      </a>
      <a
        href="https://github.com/Ujjwal0Singh"
        target="_blank"
        rel="noopener noreferrer"
        className="connect-link"
        aria-label="GitHub"
      >
        <FaGithub className="connect-icon" />
        <span>GitHub</span>
      </a>
      <a
        href="https://x.com/UjjwalS33772526"
        target="_blank"
        rel="noopener noreferrer"
        className="connect-link"
        aria-label="Twitter"
      >
        <FaTwitter className="connect-icon" />
        <span>Twitter</span>
      </a>
      <a
        href="mailto:singhujjwal189@gmail.com"
        className="connect-link"
        aria-label="Email"
      >
        <FaEnvelope className="connect-icon" />
        <span>Email</span>
      </a>
    </div>
  </section>
)

export default Connect