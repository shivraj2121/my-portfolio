import { FaGithub, FaLinkedin } from 'react-icons/fa'

function Contact() {
  return (
    <section className="contact" id="contact">
      <div className="contact-content">
        <h2 className="section-title">Get In <span className="highlight">Touch</span></h2>
        <p className="contact-description">
          I'm currently open to new opportunities. Whether you have a question, 
          a project idea, or just want to say hi — my inbox is always open!
        </p>
        <div className="contact-links">
          <a href="https://mail.google.com/mail/?view=cm&to=shivrajhkadam2121@gmail.com" target="_blank" className="btn-primary">✉️ Email Me</a>
          <a href="https://www.linkedin.com/in/shivraj-kadam-33141b314" target="_blank" className="btn-secondary">
            <FaLinkedin size={20} /> LinkedIn
          </a>
          <a href="https://github.com/shivraj2121" target="_blank" className="btn-secondary">
            <FaGithub size={20} /> GitHub
          </a>
          <a href="https://shivraj2121.github.io/shivraj-portfolio/Shivraj_Kadam_Resume.pdf" target="_blank" className="btn-secondary">📄 Download Resume</a>
        </div>
      </div>
    </section>
  )
}

export default Contact