function Hero() {
  return (
    <section className="hero" id="home">
      <div className="hero-content">
        <h1>Hi, I'm <span className="highlight">Shivraj</span> 👋</h1>
        <p className="hero-subtitle">B.Tech CSE - Cyber Security & Forensic</p>
        <p className="hero-description">
          A passionate developer from Pune, Maharashtra. I build clean, 
          responsive websites and love solving real-world problems through technology.
        </p>
        <div className="hero-buttons">
          <a href="#projects" className="btn-primary">View My Work</a>
          <a href="#contact" className="btn-secondary">Contact Me</a>
        </div>
      </div>
      <div className="hero-image">
        <img src="https://shivraj2121.github.io/shivraj-portfolio/profile.jpeg" alt="Shivraj Kadam" />
      </div>
    </section>
  )
}

export default Hero