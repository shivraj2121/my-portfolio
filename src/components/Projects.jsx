const projects = [
  {
    id: 1,
    title: "Hotel Management System",
    description: "A comprehensive system to automate hotel operations including room bookings, guest check-in/check-out, billing, inventory and complaint management.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "#"
  },
  {
    id: 2,
    title: "Student Council Management System",
    description: "A web-based system to manage student council activities including elections, event coordination and communication between students and council members.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "#"
  },
  {
    id: 3,
    title: "Assured Contract Farming System",
    description: "A digital platform helping farmers and buyers create reliable farming agreements, ensuring stable market access with contract tracking and dispute resolution.",
    tech: ["HTML", "CSS", "JavaScript"],
    link: "#"
  },
  {
    id: 4,
    title: "Secure Grayscale Image Communication",
    description: "Real-time image communication using visual cryptography for secure and private image transmission.",
    tech: ["Python", "Cybersecurity"],
    link: "#"
  },
  {
    id: 5,
    title: "Sentinel WAF",
    description: "Web Application Firewall designed to detect and block malicious web traffic to protect web applications.",
    tech: ["Cybersecurity", "Networking"],
    link: "#"
  }
]

function Projects() {
  return (
    <section className="projects" id="projects">
      <h2 className="section-title">My <span className="highlight">Projects</span></h2>
      <div className="projects-grid">
        {projects.map((project) => (
          <div className="project-card" key={project.id}>
            <h3>{project.title}</h3>
            <p>{project.description}</p>
            <div className="project-tech">
              {project.tech.map((tech) => (
                <span className="skill-tag" key={tech}>{tech}</span>
              ))}
            </div>
            <a href={project.link} className="btn-primary">View Project</a>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Projects