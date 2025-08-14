import React from "react";
import meImage from './assets/me.jpg';
function App() {
  const skills = [
    "HTML", "CSS", "JavaScript", "MERN", "DSA in C++",
    "SQL", "OOPs", "AI/ML", "IoT", "PCB Design"
  ];

  const projects = [
    { title: "Tic Tac Toe", description: "A classic tic-tac-toe game.", tech: "HTML, CSS, JS", link: "#" },
    { title: "Keep Notes", description: "Notes-taking web app.", tech: "MERN Stack", link: "https://github.com/shivanikushwaha1709/make-notes" },
    { title: "5V Converter", description: "Voltage conversion project.", tech: "Electronics", link: "#" },
    { title: "Restaurant Landing", description: "Restaurant landing page UI.", tech: "HTML, CSS, JS", link: "https://github.com/shivanikushwaha1709/resaurant-landding-page-UI" }
  ];

  return (
    <>
      <style>{`
        * {margin:0;padding:0;box-sizing:border-box;scroll-behavior:smooth;font-family:Arial,sans-serif;}
        body {color:#333;background:#f9f9f9;line-height:1.6;}
        a {text-decoration:none;color:inherit;}
        .btn {display:inline-block;background:#007BFF;color:#fff;padding:.6rem 1.2rem;border-radius:4px;transition:.3s;}
        .btn:hover {background:#0056b3;}
        header {position:fixed;top:0;width:100%;background:#fff;display:flex;justify-content:space-between;align-items:center;padding:1rem 2rem;box-shadow:0 2px 4px rgba(0,0,0,0.1);z-index:1000;}
        nav a {margin-left:1.5rem;font-weight:bold;transition:color .3s;}
        nav a:hover {color:#007BFF;}
        .hero {height:100vh;display:flex;align-items:center;justify-content:center;background:linear-gradient(to right,#e0f7fa,#fff);text-align:center;}
        .hero h1 {font-size:3rem;margin-bottom:1rem;animation:fadeIn 1s ease forwards;}
        .hero p {font-size:1.2rem;margin-bottom:2rem;animation:fadeIn 2s ease forwards;}
        section {padding:6rem 2rem 3rem 2rem;}
        h2 {text-align:center;margin-bottom:2rem;font-size:2rem;color:#007BFF;}
        .about-container {display:flex;flex-wrap:wrap;gap:2rem;justify-content:center;align-items:center;}
        .about img {width:250px;border-radius:50%;}
        .about-text {max-width:500px;}
        .skills-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(120px,1fr));gap:1rem;justify-items:center;}
        .skill-card {background:#fff;padding:1rem;border-radius:8px;box-shadow:0 2px 5px rgba(0,0,0,0.1);transition:transform .3s;}
        .skill-card:hover {transform:translateY(-5px);}
        .projects-grid {display:grid;grid-template-columns:repeat(auto-fit,minmax(250px,1fr));gap:2rem;}
        .project-card {background:#fff;padding:1.5rem;border-radius:8px;box-shadow:0 2px 5px rgba(0,0,0,0.1);transition:transform .3s;}
        .project-card:hover {transform:translateY(-5px);}
        .contact-info {text-align:center;margin-bottom:2rem;}
        .contact-form {max-width:500px;margin:auto;display:flex;flex-direction:column;gap:1rem;}
        .contact-form input,.contact-form textarea {padding:.8rem;border-radius:4px;border:1px solid #ccc;outline:none;}
        .contact-form input:focus,.contact-form textarea:focus {border-color:#007BFF;}
        footer {background:#007BFF;color:#fff;padding:1.5rem;text-align:center;}
        footer .socials a {margin:0 .5rem;color:#fff;font-weight:bold;}
        footer .socials a:hover {text-decoration:underline;}
        @keyframes fadeIn {from {opacity:0;transform:translateY(20px);} to {opacity:1;transform:translateY(0);}}
        @media(max-width:768px){.about-container{flex-direction:column;} nav{display:flex;flex-wrap:wrap;justify-content:center;} nav a{margin:.5rem;}}
      `}</style>

      <header>
        <div className="logo">Shivani Kushawaha</div>
        <nav>
          <a href="#hero">Home</a>
          <a href="#about">About</a>
          <a href="#skills">Skills</a>
          <a href="#projects">Projects</a>
          <a href="#contact">Contact</a>
        </nav>
      </header>

      <section id="hero" className="hero">
        <div>
          <h1>Hello, I'm Shivani Kushawaha</h1>
          <p>Full-stack Developer | AI/ML Enthusiast | IoT Hobbyist</p>
          <a href="#contact" className="btn">Contact Me</a>
        </div>
      </section>

      <section id="about" className="about">
        <h2>About Me</h2>
        <div className="about-container">
          <img src={meImage}  alt="Shivani Kushawaha" />
          <div className="about-text">
            <p>Hello! I'm Shivani Kushawaha from Prayagraj. Passionate about web development, AI/ML, IoT, and continuous learning. I enjoy building projects that solve real-world problems.</p>
          </div>
        </div>
      </section>

      <section id="skills" className="skills">
        <h2>Skills</h2>
        <div className="skills-grid">
          {skills.map((skill, idx) => <div key={idx} className="skill-card">{skill}</div>)}
        </div>
      </section>

      <section id="projects" className="projects">
        <h2>Projects</h2>
        <div className="projects-grid">
          {projects.map((proj, idx) => (
            <div key={idx} className="project-card">
              <h3>{proj.title}</h3>
              <p>{proj.description}</p>
              <p><strong>Tech:</strong> {proj.tech}</p>
              <a href={proj.link} target="_blank" rel="noreferrer" className="btn">View Project</a>
            </div>
          ))}
        </div>
      </section>

      <section id="contact" className="contact">
        <h2>Contact</h2>
        <div className="contact-info">
          <p>📞 +918604470775</p>
          <p>✉️ kushwahashivani@gmail.com</p>
        </div>
        <form className="contact-form">
          <input type="text" placeholder="Name" required />
          <input type="email" placeholder="Email" required />
          <textarea placeholder="Message" rows="5" required></textarea>
          <button type="submit" className="btn">Send Message</button>
        </form>
      </section>

      <footer>
        <p>© 2025 Shivani Kushawaha</p>
        <div className="socials">
          <a href="https://github.com/shivanikushwaha1709" target="_blank" rel="noreferrer">GitHub</a>
          <a href="https://www.linkedin.com/in/shivani-kushwaha-30344332b/" target="_blank" rel="noreferrer">LinkedIn</a>
          <a href="https://www.codechef.com/users/fit_vivid_07" target="_blank" rel="noreferrer">CodeChef</a>
        </div>
      </footer>
    </>
  );
}

export default App;
