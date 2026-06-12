const certifications = [
  {
    id: 1,
    title: "Networking Basics",
    provider: "Cisco Networking Academy",
    icon: "🌐"
  },
  {
    id: 2,
    title: "AWS Academy Cloud Foundation",
    provider: "AWS Academy",
    icon: "☁️"
  },
  {
    id: 3,
    title: "Foundations of Cybersecurity",
    provider: "Coursera",
    icon: "🔐"
  },
  {
    id: 4,
    title: "Basic Python Training",
    provider: "Offline Training",
    icon: "🐍"
  }
]

function Certifications() {
  return (
    <section className="certifications" id="certifications">
      <h2 className="section-title">My <span className="highlight">Certifications</span></h2>
      <div className="cert-grid">
        {certifications.map((cert) => (
          <div className="cert-card" key={cert.id}>
            <div className="cert-icon">{cert.icon}</div>
            <h3>{cert.title}</h3>
            <p>{cert.provider}</p>
          </div>
        ))}
      </div>
    </section>
  )
}

export default Certifications