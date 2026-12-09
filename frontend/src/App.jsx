
import './App.css'

function App() {
  return (
    <div className="portfolio">

      {/* Navigation */}
      <header className="navbar">
        <a href="#home" className="logo">
          DERARA  <span>AI.</span>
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
            <div className="visual-card">
              <span className="visual-icon">⚡</span>
              <h2>AI + Robotics</h2>
              <p>Connecting intelligence with real-world systems.</p>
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

          <div className="projects-grid">
            <article className="project-card">
              <span className="project-status">In Development</span>
              <h3>NovaMart SaaS</h3>
              <p>
                An AI-powered retail management platform using
                FastAPI, PostgreSQL, authentication, and AI agents.
              </p>
            </article>

            <article className="project-card">
              <span className="project-status">Completed</span>
              <h3>AWS AI Customer Support Agent</h3>
              <p>
                An Agentic AI project using Amazon Bedrock AgentCore,
                tools, memory, and knowledge retrieval.
              </p>
            </article>

            <article className="project-card">
              <span className="project-status">Simulation Project</span>
              <h3>Arduino Digital Counter</h3>
              <p>
                A dual-digit seven-segment counter built with
                Arduino Uno and Proteus simulation.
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
          <a href="mailto:derarajemal@gmail.com" className="primary-button">
            Get in Touch
          </a>
        </section>
      </main>

      {/* Footer */}
      <footer>
        <p>© {new Date().getFullYear()} Derara Jemal. Built with React.</p>
      </footer>

    </div>
  )
}

export default App
