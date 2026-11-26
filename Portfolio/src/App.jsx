import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [msg, setMsg] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const skills = [
    "Java",
    "C++",
    "HTML",
    "CSS",
    "JavaScript",
    "React",
    "Node.js",
    "Express.js",
    "MongoDB",
    "SQL",
    "Git & GitHub"
  ];

  const projects = [
    {
      title: "Spamtify – Music Player",
      tech: "HTML, CSS, Javascript",
      desc: "A responsive music streaming web application inspired by Spotify's clean and intuitive UI. Built with interactive audio controls allowing users to play, pause, skip tracks, and adjust volume seamlessly, utilizing JavaScript DOM manipulation and event handling for smooth playback and dynamic playlist navigation.",
      link: "https://spamtify.netlify.app/"
    },
    {
      title: "Netflix UI Clone",
      tech: "HTML, CSS",
      desc: "A sleek, responsive front-end replica of the Netflix streaming platform interface. Designed using modern CSS Flexbox and Grid layouts to recreate the hero banner, movie carousels, hover effects, and FAQ section, focusing heavily on visual accuracy, clean styling, and cross-device responsiveness.",
      link: "https://1stprojectofishu.netlify.app/"
    },
  ];

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setName("");
    setEmail("");
    setMsg("");
  }

  return (
    <div className="container">
      {/* Header with Photo */}
      <header className="header">
        <div className="profile-pic-box">
          <img
            src="/myphoto.jpg"
            alt="Bharat Sharma"
            className="profile-pic"
          />
        </div>

        <div className="header-info">
          <h1>Bharat Sharma</h1>
          <p className="role">MCA Student | Full Stack Web Developer</p>
          <p className="tagline">
            Building practical and responsive web applications using the MERN stack.
          </p>
          <nav className="navbar">
            <a href="#about">About</a>
            <a href="#skills">Skills</a>
            <a href="#projects">Projects</a>
            <a href="#education">Education</a>
            <a href="#contact">Contact</a>
          </nav>
        </div>
      </header>

      {/* About Section */}
      <section id="about" className="section">
        <h2>About Me</h2>
        <p>
          Hello! I am Bharat Sharma, an MCA student with a strong interest in full-stack
          web development. I enjoy creating clean, user-friendly websites and learning how
          frontend interfaces connect with backend databases and APIs.
        </p>
      </section>

      {/* Skills Section */}
      <section id="skills" className="section">
        <h2>Skills</h2>
        <div className="skill-list">
          {skills.map((skill, index) => (
            <span key={index} className="badge">
              {skill}
            </span>
          ))}
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="section">
        <h2>Projects</h2>
        <div className="project-grid">
          {projects.map((p, index) => (
            <div key={index} className="card">
              <h3>{p.title}</h3>
              <p className="tech">{p.tech}</p>
              <p>{p.desc}</p>
              <a href={p.link} className="project-link">
                View the Project
              </a>
            </div>
          ))}
        </div>
      </section>

      {/* Education Section */}
      <section id="education" className="section">
        <h2>Education</h2>
        <div className="edu-box">
          <h3>Master of Computer Applications (MCA)</h3>
          <p className="edu-sub">Currently Pursuing</p>
          <p>
            Key Subjects: Web Development, Database Management Systems (DBMS),
            Operating Systems, and Software Engineering.
          </p>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="section">
        <h2>Contact Me</h2>
        <p className="contact-text">
          Feel free to reach out for internships, project collaborations, or feedback.
        </p>

        <form onSubmit={handleSubmit} className="contact-form">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <input
            type="email"
            placeholder="Your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            value={msg}
            onChange={(e) => setMsg(e.target.value)}
            required
          />
          <button type="submit">Send Message</button>
        </form>

        {submitted && (
          <p className="success">Thank you! Your message has been sent.</p>
        )}
      </section>

      {/* Footer */}
      <footer className="footer">
        <p>© {new Date().getFullYear()} Bharat Sharma | Built with React</p>
      </footer>
    </div>
  );
}

export default App;