
import './App.css';

function App() {
  const skillGroups = [
    {
      title: 'Programming',
      skills: ['Java', 'OOPs']
    },
    {
      title: 'Database',
      skills: ['MySQL']
    },
    {
      title: 'Web Development',
      skills: ['HTML', 'CSS', 'JavaScript', 'React']
    }
  ];

  const highlights = [
    'Learning Java and object-oriented programming',
    'Building practical web applications using React',
    'Learning backend development and server-side concepts',
    'Exploring Generative AI and Agentic AI technologies',
    'Working with MySQL database concepts',
    'Continuously improving technical and problem-solving skills'
  ];

  return (
    <div className="portfolio">

      {/* Navigation */}
      <nav className="navbar">
        <a href="#home" className="logo">SK<span>.</span></a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#education">Education</a>
          <a href="#contact">Contact</a>
        </div>

        <a href="mailto:7488shivam@gmail.com" className="nav-btn">
          Let's Talk ↗
        </a>
      </nav>

      {/* Hero */}
      <main className="hero" id="home">
        <div className="hero-content">
          <p className="welcome">
            <span className="status-dot"></span>
            B.TECH CSE STUDENT · 2027
          </p>

          <h1>
            Hi, I'm <span>Shivam Kumar</span>
          </h1>

          <h2 className="hero-subtitle">
            Computer Science Student & Aspiring Software Developer
          </h2>

          <p className="description">
            I am a Computer Science student interested in software
            development, Java programming and database management.
            I enjoy learning new technologies and building useful
            web applications.
          </p>

          <div className="hero-buttons">
            <a href="#projects" className="primary-btn">
              View My Projects ↗
            </a>

            <a href="/resume.pdf" download className="secondary-btn">
              Download Resume ↓
            </a>
          </div>

          <div className="social-links">
            <a
              href="https://github.com/shiva94109"
              target="_blank"
              rel="noreferrer"
            >
              GitHub ↗
            </a>

            <a
              href="https://www.linkedin.com/in/shivam-kumar-608a05293/"
              target="_blank"
              rel="noreferrer"
            >
              LinkedIn ↗
            </a>
          </div>
        </div>

        <div className="hero-visual">
          <div className="visual-top">
            <span>PORTFOLIO / 2026</span>
            <span>01 — 06</span>
          </div>

          <img
            src="/profile.jpg"
            alt="Shivam Kumar"
            className="profile-image"
          />

          <div className="visual-bottom">
            <h3>Shivam Kumar</h3>
            <p>Computer Science Student</p>
            <span>BHOPAL, INDIA</span>
          </div>
        </div>
      </main>

      {/* About */}
      <section className="about-section" id="about">
        <div className="section-heading">
          <span>01 / ABOUT ME</span>
          <h2>Who I Am</h2>
        </div>

        <div className="about-content">
          <div>
            <p className="about-text">
              I am Shivam Kumar, pursuing a Bachelor of Technology
              in Computer Science and Engineering at Technocrats
              Institute of Technology, Bhopal.
              <br /><br />
              I have an interest in Java programming, database
              management and frontend development. I enjoy learning
              programming concepts and creating practical projects
              that help me improve my technical skills.
            </p>
          </div>

          <div className="education-card">
            <span className="small-label">KEY HIGHLIGHTS</span>

            <ul className="highlight-list">
              {highlights.map((item, index) => (
                <li key={index}>
                  <span>✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Skills */}
      <section className="skills-section" id="skills">
        <div className="section-heading">
          <span>02 / MY EXPERTISE</span>
          <h2>Technical Skills</h2>
        </div>

        <div className="skills-grid">
          {skillGroups.map((group, index) => (
            <div className="skill-card" key={group.title}>
              <span>0{index + 1}</span>
              <h3>{group.title}</h3>

              <div className="skill-tags">
                {group.skills.map((skill) => (
                  <p key={skill}>{skill}</p>
                ))}
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Projects */}
      <section className="projects-section" id="projects">
        <div className="section-heading">
          <span>03 / MY WORK</span>
          <h2>Featured Projects</h2>
        </div>

        <div className="projects-grid">

          {/* Project 1 */}
          <article className="project-card">
            <div className="project-top">
              <span>PROJECT 01</span>
              <span>REACT / WEB APP</span>
            </div>

            <div className="project-visual placement-visual">
              <div className="mock-window">
                <div className="mock-dots">● ● ●</div>
                <div className="mock-title">Placement Tracker</div>

                <div className="mock-stats">
                  <div>
                    Applications
                    <br />
                    <strong>01</strong>
                  </div>

                  <div>
                    Interviews
                    <br />
                    <strong>02</strong>
                  </div>
                </div>

                <div className="mock-line"></div>
                <div className="mock-line short"></div>
              </div>
            </div>

            <div className="project-info">
              <h3>Student Placement & Job Tracker</h3>

              <p>
                A web application to organize job applications,
                track interviews and manage placement progress
                in one place.
              </p>

              {/* Key Features */}
              <div className="project-features">
                <h4>Key Features</h4>
                <ul>
                  <li>Manage job applications with add, edit and delete functionality.</li>
                  <li>Search and filter applications by company and application status.</li>
                  <li>Track upcoming interviews, rounds and interview details.</li>
                </ul>
              </div>

              <div className="tech-stack">
                <span>React</span>
                <span>JavaScript</span>
                <span>CSS</span>
                <span>LocalStorage</span>
              </div>

              <a
                href="https://github.com/shiva94109/student-placement-job-tracker"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub ↗
              </a>
            </div>
          </article>

          {/* Project 2 */}
          <article className="project-card">
            <div className="project-top">
              <span>PROJECT 02</span>
              <span>JAVASCRIPT / API</span>
            </div>

            <div className="project-visual movie-visual">
              <div className="movie-layout">
                <span>DISCOVER MOVIES</span>

                <h3>
                  Find your<br />
                  next favourite.
                </h3>

                <div className="movie-posters">
                  <div>01</div>
                  <div>02</div>
                  <div>03</div>
                </div>
              </div>
            </div>

            <div className="project-info">
              <h3>Movie Search Application</h3>

              <p>
                A movie discovery application featuring movie
                search, detailed information, favorites and filters.
              </p>

              {/* Key Features */}
              <div className="project-features">
                <h4>Key Features</h4>
                <ul>
                  <li>Search movies and fetch details using the OMDb API.</li>
                  <li>Explore popular movies and manage favorite movies.</li>
                  <li>Browse movies with filtering options and detailed information.</li>
                </ul>
              </div>

              <div className="tech-stack">
                <span>HTML</span>
                <span>CSS</span>
                <span>JavaScript</span>
                <span>OMDb API</span>
              </div>

              <a
                href="https://github.com/shiva94109/movie-search-application"
                target="_blank"
                rel="noreferrer"
                className="project-link"
              >
                View on GitHub ↗
              </a>
            </div>
          </article>

        </div>
      </section>

      {/* Education */}
      <section className="education-section" id="education">
        <div className="section-heading">
          <span>04 / MY JOURNEY</span>
          <h2>Education</h2>
        </div>

        <div className="education-card">
          <span className="small-label">2023 — 2027</span>
          <h3>Bachelor of Technology</h3>
          <h4>Computer Science and Engineering</h4>
          <p>Technocrats Institute of Technology, Bhopal</p>
          <span className="education-year">B.Tech CSE · 2027 Batch</span>
        </div>

        <div className="education-card">
          <span className="small-label">CLASS 12TH</span>
          <h3>Senior Secondary Education</h3>
          <h4>CBSE Board</h4>
          <p>
            Shivam Convent School, New Bypass Road,
            K. Bagh, Patna, Bihar
          </p>
        </div>

        <div className="education-card">
          <span className="small-label">CLASS 10TH</span>
          <h3>Secondary Education</h3>
          <h4>CBSE Board</h4>
          <p>
            Patilputra Vidyapeeth, H. Inst. Road,
            Beur, Patna, Bihar
          </p>
        </div>
      </section>

      {/* Contact */}
      <section className="contact-section" id="contact">
        <span className="small-label">05 / GET IN TOUCH</span>

        <h2>
          Let's <span>Connect.</span>
        </h2>

        <p className="contact-description">
          I'm open to software development opportunities,
          internships and meaningful professional connections.
          Feel free to reach out.
        </p>

        <div className="contact-details">
          <a href="mailto:7488shivam@gmail.com">
            <strong>Email</strong>
            <span>7488shivam@gmail.com</span>
          </a>

          <a
            href="https://www.linkedin.com/in/shivam-kumar-608a05293/"
            target="_blank"
            rel="noreferrer"
          >
            <strong>LinkedIn</strong>
            <span>Connect professionally ↗</span>
          </a>

          <a
            href="https://github.com/shiva94109"
            target="_blank"
            rel="noreferrer"
          >
            <strong>GitHub</strong>
            <span>Explore my projects ↗</span>
          </a>
        </div>
      </section>

      {/* Footer */}
      <footer>
        <span>SHIVAM KUMAR © 2026</span>
        <span>DESIGNED & BUILT WITH REACT</span>
      </footer>

    </div>
  );
}

export default App;

