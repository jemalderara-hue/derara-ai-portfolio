import profilePhoto from "./assets/derara profile.jpeg";
import './App.css'
import Chatbot from "./components/Chatbot";

function App() {
  return (
    <div className="portfolio">
      <Chatbot />

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
            <span>DERARA</span>
        </a>

        <nav>
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      {/* Hero section */}
      <main>
        <section id="home" className="hero-section">
          <div className="hero-content">
            <p className="eyebrow">
              AI ENGINEERING · ROBOTICS · AUTOMATION
            </p>

            <h1>
              Building Intelligent
              <span> Solutions for the Real World.</span>
            </h1>

            <p className="hero-description">
              I'm Derara Jemal, an Electromechanical Engineering
              student exploring AI engineering, intelligent agents,
              robotics, and automation.
            </p>

            <div className="hero-buttons">
              <a href="#projects" className="primary-button">
                Explore Projects
              </a>

              <a href="#contact" className="secondary-button">
                Contact Me
              </a>
            </div>
          </div>

         
<div className="hero-visual">
  <div className="profile-card">
    <img
  src={profilePhoto}
  alt="Derara Jemal"
  className="profile-photo"
/>

    <p className="profile-labels">ENGINEERING PROFILE</p>

    <h2>Derara Jemal</h2>

    <p className="profile-role">
      Aspiring AI & Robotics Engineer
    </p>

    <div className="profile-divider"></div>

    <div className="focus-item">
      <span>01</span>
      <p>Artificial Intelligence & AI Agents</p>
    </div>

    <div className="focus-item">
      <span>02</span>
      <p>Robotics & Intelligent Automation</p>
    </div>

    <div className="focus-item">
      <span>03</span>
      <p>Intelligent Vehicles & Automotive Systems</p>
    </div>

  </div>
</div>

        </section>

        {/* About section */}
        <section id="about" className="content-section">
          <p className="eyebrow">GET TO KNOW ME</p>
          <h2>About Me</h2>

          <p>
            I study Electromechanical Engineering at Addis Ababa
            Science and Technology University (AASTU). My goal is
            to become an AI and Robotics Engineer specializing in
            intelligent vehicles.
          </p>

          <p>
            I am developing practical skills in AI agents, machine
            learning, software development, automotive electronics,
            and intelligent automation.
          </p>
        </section>

        {/* Skills section */}
        <section id="skills" className="content-section">
          <p className="eyebrow">WHAT I AM LEARNING AND BUILDING</p>
          <h2>Technical Skills</h2>

          <div className="skills-grid">
            <div className="skill-card">
              <h3>AI Engineering</h3>
              <p>Python, LLMs, RAG, AI agents, prompt engineering</p>
            </div>

            <div className="skill-card">
              <h3>Backend Development</h3>
              <p>FastAPI, REST APIs, PostgreSQL, authentication</p>
            </div>

            <div className="skill-card">
              <h3>Cloud and AI Platforms</h3>
              <p>AWS, Amazon Bedrock, AgentCore, Lambda</p>
            </div>

            <div className="skill-card">
              <h3>Electromechanical Systems</h3>
              <p>Arduino, embedded systems, automotive electronics</p>
            </div>
          </div>
        </section>

        
{/* Projects section */}
<section id="projects" className="content-section">
  <p className="eyebrow">MY PRACTICAL WORK</p>
  <h2>Featured Projects</h2>
  <p className="section-description">
    Projects that demonstrate my practical experience
    in AI engineering, backend development, and embedded systems.
  </p>

  <div className="projects-grid">

    {/* Project 1: NovaMart */}
    <article className="project-card">
      <span className="project-status">In Development</span>
      <h3>NovaMart AI SaaS</h3>
      <p>
        An AI-powered retail management platform designed
        to help retailers manage business operations,
        customer information, and intelligent support.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>FastAPI</span>
        <span>PostgreSQL</span>
        <span>SQLAlchemy</span>
        <span>AI Agents</span>
        <span>JWT</span>
      </div>

      <p className="project-note">
        Currently building the backend and authentication system.
      </p>
    </article>

    {/* Project 2: AWS AI Agent */}
    <article className="project-card">
      <span className="project-status">Completed</span>
      <h3>AWS AI Customer Support Agent</h3>
      <p>
        An Agentic AI customer support system that uses
        intelligent tools, memory, and knowledge retrieval
        to assist customers with support requests.
      </p>

      <div className="project-tags">
        <span>Python</span>
        <span>Amazon Bedrock</span>
        <span>AgentCore</span>
        <span>AWS Lambda</span>
        <span>RAG</span>
        <span>AI Agents</span>
      </div>

      <p className="project-note">
        Completed as a Udacity project. Evaluation score: 120/120.
      </p>
      <div className="project-actions">
  <a
    href="https://github.com/jemalderara-hue/ai-support-agent"
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    View Repository ↗
  </a>

  <a
    href="https://github.com/jemalderara-hue/ai-support-agent/wiki"
    target="_blank"
    rel="noopener noreferrer"
    className="project-link"
  >
    Documentation ↗
  </a>
</div>
    </article>

    {/* Project 3: Arduino */}
    <article className="project-card">
      <span className="project-status">Simulation Project</span>
      <h3>Arduino Digital Counter</h3>
      <p>
        A dual-digit seven-segment counter using Arduino Uno.
        It counts from 00 to 99 when a push button is pressed,
        with automatic reset after 99.
      </p>

      <div className="project-tags">
        <span>Arduino Uno</span>
        <span>Embedded C/C++</span>
        <span>Proteus</span>
        <span>Digital Electronics</span>
      </div>

      <p className="project-note">
        Demonstrates digital logic, display multiplexing,
        and button debouncing.
      </p>
    </article>

  </div>
</section>

        {/* Contact section */}
       
<section id="contact" className="content-section contact-section">
  <p className="eyebrow">LET'S CONNECT</p>
  <h2>Have an idea or project?</h2>
  <p>
    I'm interested in AI engineering, robotics,
    intelligent automation, and technology projects.
  </p>

  <div className="social-links">
    <a
  href="https://github.com/jemalderara-hue/ai-support-agent/wiki"
  target="_blank"
  rel="noopener noreferrer"
  className="project-link"
>
  View Project Documentation ↗
</a>

    <a
      href="https://www.linkedin.com/in/derara-jemal-439a24389/"
      target="_blank"
      rel="noopener noreferrer"
      className="social-button"
    >
      <span>LinkedIn</span>
      <span>↗</span>
    </a>
  </div>
</section>
      </main>

      {/* Footer */}
            <footer>
        <p>© 2026 Derara Jemal. Built with React.</p>
      </footer>

      {/* AI Chatbot */}
      <Chatbot />

    </div>
  )
}

export default App
