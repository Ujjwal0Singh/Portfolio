import {useEffect, useState} from 'react'
import './index.css'
import {
  FaUser,
  FaProjectDiagram,
  FaEnvelope,
  FaReact,
  FaPaintBrush,
} from 'react-icons/fa' // Font Awesome Icons
// Alternatively, you can use other icon sets like:
// import { MdPerson, MdWork, MdMail } from 'react-icons/md'; // Material Design Icons
// import { FiUser, FiLayers, FiMail } from 'react-icons/fi'; // Feather Icons

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false)

  const handleScroll = () => {
    setScrolled(window.scrollY > 50)
  }

  useEffect(() => {
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <h1 className="logo">
        <FaReact className="logo-icon" />
        <FaPaintBrush className="logo-icon" />
      </h1>
      <ul className="nav-links">
        <li>
          <a href="#about" aria-label="About">
            <FaUser className="nav-icon" />
          </a>
        </li>
        <li>
          <a href="#projects" aria-label="Projects">
            <FaProjectDiagram className="nav-icon" />
          </a>
        </li>
        <li>
          <a href="#connect" aria-label="Connect">
            <FaEnvelope className="nav-icon" />
          </a>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar