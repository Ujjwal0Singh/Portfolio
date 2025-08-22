import './index.css'

const About = () => (
  <>
    <div>
      <div className="wave" />
      <div className="wave" />
      <div className="wave" />
    </div>
    <section id="about" className="about-section">
      <div className="content-sec">
        <h1 className="heading">About Me</h1>
        <p className="para">
          I’m Ujjwal Singh, a final-year B.Tech (IT) student at Guru Ghasidas
          University and a passionate Full-Stack Developer. I specialize in
          building scalable and user-friendly applications with React.js,
          Node.js, Express.js, SQLite, and TailwindCSS. I’m also exploring AI/ML
          and Agentic AI systems, with projects like MCP learning path
          generator, also have hands-on with Data Analytics. Curious, innovative, and always eager to learn, I love
          working on real-world projects, hackathons, and collaborative
          problem-solving.
        </p>
      </div>
      <div className="image-cont">
        <img
          src="https://res.cloudinary.com/dqe5sjyny/image/upload/v1755348071/WhatsApp_Image_2024-10-09_at_19.46.22_fb33bd5f_aglfbj.jpg"
          className="profile-img"
          alt="profile img"
        />
      </div>
    </section>
  </>
)

export default About