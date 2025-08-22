import './index.css'

const projects = [
  {
    id: 1,
    title: 'Learning Path Generator',
    description:
      'Learning Path Generator with Model Context Protocol (MCP) is a Streamlit-based AI-powered application that creates personalized learning journeys tailored to individual goals. By leveraging the Model Context Protocol (MCP), the system dynamically integrates resources from YouTube, Google Drive, and Notion to build a structured and interactive study plan.',
    imageUrl:
      'https://res.cloudinary.com/dqe5sjyny/image/upload/v1755349954/Screenshot_224_qy9xhl.png',
    deployedLink:
      'https://mcp-learning-path-generator-jakubnv24az4sxvjfetftp.streamlit.app/',
  },
  {
    id: 2,
    title: 'Prime Video Clone',
    description:
      'Welcome to the Prime Video Clone, an engaging and interactive video streaming platform designed with the power of ReactJS. This site replicates the intuitive interface and user experience of Prime Video, providing a seamless browsing experience for action and comedy genre enthusiasts.',
    imageUrl: 'https://i.imgur.com/BbQdqtG.png',
    deployedLink: 'https://primeujj.ccbp.tech/',
  },
  {
    id: 3,
    title: 'Nxt Trendz',
    description:
      'A responsive e-commerce platform showcasing the latest trends with a sleek interface. It enhances the user experience by featuring dynamic product listings and smooth navigation.',
    imageUrl: 'https://i.imgur.com/ZiaGZQ2.png',
    deployedLink: 'https://ujjecom.ccbp.tech',
  },
  {
    id: 4,
    title: 'Jobby App',
    description: 'A responsive mobile app developed using React Native.',
    imageUrl: 'https://i.imgur.com/mH0rgId.png',
    deployedLink: 'https://jobbyujj.ccbp.tech',
  },
  {
    id: 5,
    title: 'Language Change of Interface',
    description:
      'A web app that allows users to toggle between different languages in the interface. The project focuses on improving accessibility for a global audience.',
    imageUrl: 'https://i.imgur.com/4LIFpku.png',
    deployedLink: 'https://windowlangujj.ccbp.tech',
  },
  {
    id: 6,
    title: 'Popular Languages',
    description:
      'A web app that highlights the most popular programming languages. It offers insights into trends and usage statistics with a visually appealing design.',
    imageUrl: 'https://i.imgur.com/GtFwXqE.png',
    deployedLink: 'https://popularujj.ccbp.tech',
  },
  {
    id: 7,
    title: 'IPL Dashboard',
    description:
      'A real-time IPL stats dashboard displaying match details, player performances, and standings. The platform offers a clean UI for easy navigation through data.',
    imageUrl: 'https://i.imgur.com/d7cj9bd.png',
    deployedLink: 'https://ipldashujj.ccbp.tech',
  },
  {
    id: 8,
    title: 'Blog Website of React',
    description:
      ' A responsive and dynamic blog platform where users can create, edit, and view posts. Built using React, it offers a modern UI with seamless navigation and interaction for content management.',
    imageUrl: 'https://i.imgur.com/BtBxwvP.png',
    deployedLink: 'https://blogujjapp.ccbp.tech',
  },
  {
    id: 9,
    title: 'Match Game',
    description:
      'A fun memory-matching game that challenges users to pair similar icons. It’s designed with an intuitive interface and engaging animations.',
    imageUrl: 'https://i.imgur.com/0AR5UXP.png',
    deployedLink: 'https://matchgameujj.ccbp.tech',
  },
  {
    id: 10,
    title: 'Password Manager',
    description:
      'A secure platform to store and manage multiple passwords. It offers an easy-to-use interface with encryption to safeguard user data.',
    imageUrl: 'https://i.imgur.com/5Ep8rhz.png',
    deployedLink: 'https://passmanujj.ccbp.tech',
  },
  {
    id: 11,
    title: 'Digital Timer',
    description:
      'A fully functional digital timer with start, pause, and reset options. It’s built for users looking for a simple and clean time management tool.',
    imageUrl: 'https://i.imgur.com/avx9Wq9.png',
    deployedLink: 'https://digitalujjtimer.ccbp.tech',
  },
  {
    id: 12,
    title: 'Emoji Game',
    description:
      'An engaging game that tests memory by challenging users to avoid selecting the same emoji twice. The app is fun, interactive, and responsive.',
    imageUrl: 'https://i.imgur.com/69gLViy.png',
    deployedLink: 'https://emojiappujj.ccbp.tech',
  },
  {
    id: 13,
    title: 'Add Apointment',
    description:
      'A tool for scheduling and managing appointments efficiently. The app offers a straightforward interface for users to add, view, and delete appointments.',
    imageUrl: 'https://i.imgur.com/xsWYzZ5.png',
    deployedLink: 'https://appointujj.ccbp.tech',
  },
  {
    id: 14,
    title: 'Money Manager',
    description:
      'A finance-tracking app designed to manage income and expenses. The app provides a clear breakdown of financial data to help users stay on top of their budgets.',
    imageUrl: 'https://i.imgur.com/yoSTdJG.png',
    deployedLink: 'https://moneymanagujj.ccbp.tech',
  },
  {
    id: 15,
    title: 'App Store',
    description:
      'A simulated app store showcasing various applications. It allows users to explore and discover apps through a clean and responsive interface.',
    imageUrl: 'https://i.imgur.com/pqnKNon.png',
    deployedLink: 'https://appstoreujj.ccbp.tech',
  },
  {
    id: 16,
    title: 'Text To Speech',
    description:
      'A simple web tool that converts text input into speech. It’s designed to help users quickly hear any text through a user-friendly interface.',
    imageUrl: 'https://i.imgur.com/DAjJWSB.png',
    deployedLink: 'https://aeurl.ccbp.tech',
  },
  {
    id: 17,
    title: 'Sound System',
    description:
      'A simulated sound system app allowing users to interact with sound controls. The project features a sleek design with intuitive audio controls.',
    imageUrl: 'https://i.imgur.com/3qLlMKW.png',
    deployedLink: 'https://druw.ccbp.tech',
  },
  {
    id: 18,
    title: 'Food Munch',
    description:
      'A restaurant website with a clean layout showcasing menu items. The site is responsive, offering users a smooth experience across devices.',
    imageUrl: 'https://i.imgur.com/4yJgp3T.png',
    deployedLink: 'https://ujjwalfoodmunch.ccbp.tech',
  },
]

const Projects = () => (
  <section id="projects" className="projects-section">
    <h2>My Projects</h2>
    <div className="project-grid">
      {projects.map(project => (
        <div key={project.id} className="project-card">
          <img
            src={project.imageUrl}
            alt={project.title}
            className="project-image"
          />
          <h3>{project.title}</h3>
          <p>{project.description}</p>
          <a
            href={project.deployedLink}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Project
          </a>
        </div>
      ))}
    </div>
  </section>
)

export default Projects