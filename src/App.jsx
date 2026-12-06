
import './App.css'

function App() {
  const services = [
    {
      number: '01',
      icon: '🌐',
      title: 'Website Development',
      description: 'Modern, responsive and professional websites designed to grow your business.'
    },
    {
      number: '02',
      icon: '📱',
      title: 'Mobile Applications',
      description: 'Smart mobile applications built around your business requirements.'
    },
    {
      number: '03',
      icon: '⚙️',
      title: 'Custom Software',
      description: 'Powerful management systems and software tailored to your workflow.'
    },
    {
      number: '04',
      icon: '☁️',
      title: 'Digital Solutions',
      description: 'Reliable digital tools to simplify your everyday business operations.'
    }
  ]

  const projects = [
    {
      name: 'Chittu Manager',
      category: 'Management Application',
      description: 'A dedicated chit account and payment management solution.'
    },
    {
      name: 'Palani Pani Poori',
      category: 'Business Website',
      description: 'A modern digital presence for a local street food business.'
    }
  ]

  const handleEnquiry = (e) => {
    e.preventDefault()

    const formData = new FormData(e.currentTarget)

    const name = formData.get('name')
    const business = formData.get('business')
    const phone = formData.get('phone')
    const service = formData.get('service')
    const requirements = formData.get('requirements')

    const message = `
NEW PROJECT ENQUIRY
HP TECHNOLOGIES
----------------------------

Customer Name: ${name}
Business Name: ${business || 'Not provided'}
Phone Number: ${phone}
Required Service: ${service}

Project Requirements:
${requirements}

----------------------------
Built for Your Business.
    `

    const whatsappURL = `https://wa.me/919345487215?text=${encodeURIComponent(message)}`

    window.open(whatsappURL, '_blank', 'noopener,noreferrer')
  }

  return (
    <div className="website">

      {/* NAVIGATION */}

      <nav className="navbar">
        <a href="#home" className="logo">
          <span>HP</span> TECHNOLOGIES
        </a>

        <div className="nav-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#projects">Projects</a>
        </div>

        <a href="#contact" className="nav-button">
          Let's Talk ↗
        </a>
      </nav>

      <main>

        {/* HERO SECTION */}

        <section className="hero" id="home">

          <div className="hero-content">

            <span className="eyebrow">
              ✦ YOUR DIGITAL PARTNER
            </span>

            <h1>
              We Build Digital
              <br />
              Experiences That
              <br />
              <span>Move Businesses.</span>
            </h1>

            <p>
              From powerful websites to custom software,
              we transform your ideas into digital solutions
              built around your business.
            </p>

            <div className="hero-actions">

              <a href="#contact" className="gold-button">
                Start Your Project ↗
              </a>

              <a href="#projects" className="outline-button">
                Explore Our Work
              </a>

            </div>

          </div>

          <div className="hero-visual">

            <div className="visual-glow"></div>

            <div className="hero-emblem">
              <span>HP</span>
              <div className="emblem-line"></div>
              <small>TECHNOLOGIES</small>
            </div>

            <div className="floating-text">
              BUILT FOR YOUR BUSINESS
            </div>

          </div>

          <div className="hero-bottom">
            <span>INNOVATION</span>
            <span>CREATIVITY</span>
            <span>TECHNOLOGY</span>
            <span>GROWTH</span>
          </div>

        </section>

        {/* ABOUT SECTION */}

        <section className="about section" id="about">

          <div className="section-label">
            01 / ABOUT US
          </div>

          <div className="about-content">

            <h2>
              Technology should make
              <span> business simpler.</span>
            </h2>

            <p>
              HP Technologies is a digital solutions brand focused
              on creating useful websites, applications and custom
              software. We believe every business deserves the right
              technology to grow.
            </p>

          </div>

        </section>

        {/* SERVICES SECTION */}

        <section className="services section" id="services">

          <div className="section-label">
            02 / WHAT WE DO
          </div>

          <div className="section-heading">

            <h2>Our Services</h2>

            <p>
              Everything your business needs to move forward.
            </p>

          </div>

          <div className="service-grid">

            {services.map((service) => (

              <article className="service-card" key={service.number}>

                <div className="service-top">

                  <span>{service.number}</span>

                  <span className="service-icon">
                    {service.icon}
                  </span>

                </div>

                <h3>{service.title}</h3>

                <p>{service.description}</p>

                <a href="#contact">
                  Discuss your project ↗
                </a>

              </article>

            ))}

          </div>

        </section>

        {/* PROJECTS SECTION */}

        <section className="projects section" id="projects">

          <div className="section-label">
            03 / SELECTED WORK
          </div>

          <div className="section-heading">

            <h2>Projects We Build</h2>

            <p>
              Real projects. Practical digital solutions.
            </p>

          </div>

          <div className="project-grid">

            {projects.map((project, index) => (

              <article className="project-card" key={project.name}>

                <div className="project-preview">

                  <span>HP / 0{index + 1}</span>

                  <strong>{project.name}</strong>

                  <small>{project.category}</small>

                </div>

                <div className="project-info">

                  <h3>{project.name}</h3>

                  <p>{project.description}</p>

                </div>

              </article>

            ))}

          </div>

        </section>

        {/* CONTACT / CLIENT ENQUIRY SECTION */}

        <section className="contact section" id="contact">

          <div className="section-label">
            04 / GET IN TOUCH
          </div>

          <h2>
            Have an idea?
            <br />
            <span>Let's build it.</span>
          </h2>

          <p>
            Tell us about your business and project requirements.
            Our team will be happy to discuss your ideas.
          </p>

          <form
            className="contact-form"
            onSubmit={handleEnquiry}
          >

            <div className="form-heading">
              <h3>Start Your Project</h3>
              <span>PROJECT ENQUIRY FORM</span>
            </div>

            <label htmlFor="customer-name">
              Full Name *
            </label>

            <input
              id="customer-name"
              type="text"
              name="name"
              placeholder="Enter your full name"
              required
            />

            <label htmlFor="business-name">
              Business Name
            </label>

            <input
              id="business-name"
              type="text"
              name="business"
              placeholder="Enter your business name"
            />

            <label htmlFor="customer-phone">
              Phone Number *
            </label>

            <input
              id="customer-phone"
              type="tel"
              name="phone"
              placeholder="Enter your phone number"
              pattern="[0-9+\-\s()]{7,20}"
              required
            />

            <label htmlFor="required-service">
              Select Your Service *
            </label>

            <select
              id="required-service"
              name="service"
              defaultValue=""
              required
            >

              <option value="" disabled>
                Choose a service
              </option>

              <option value="Website Development">
                Website Development
              </option>

              <option value="Mobile Application">
                Mobile Application
              </option>

              <option value="Custom Software">
                Custom Software
              </option>

              <option value="Business Management System">
                Business Management System
              </option>

              <option value="E-commerce Website">
                E-commerce Website
              </option>

              <option value="Other">
                Other Requirements
              </option>

            </select>

            <label htmlFor="project-requirements">
              Project Requirements *
            </label>

            <textarea
              id="project-requirements"
              name="requirements"
              placeholder="Describe what you need. Tell us about your ideas, features and expectations..."
              rows="6"
              required
            />

            <button
              type="submit"
              className="gold-button enquiry-submit"
            >
              Send Enquiry via WhatsApp ↗
            </button>

            <small className="form-note">
              Your enquiry will open directly in WhatsApp.
              Review and press Send to submit it.
            </small>

          </form>

          {/* DIRECT CONTACT DETAILS */}

          <div className="direct-contact">

            <a
              href="https://wa.me/919345487215"
              target="_blank"
              rel="noreferrer"
            >
              <span>✆</span> +91 93454 87215
            </a>

            <a href="mailto:HARISHPALANI2908@GMAIL.COM">
              <span>✉</span> HARISHPALANI2908@GMAIL.COM
            </a>

          </div>

          <small className="contact-note">
            HP TECHNOLOGIES · BUILT FOR YOUR BUSINESS
          </small>

        </section>

      </main>

      {/* FOOTER */}

      <footer className="footer">

        <a href="#home" className="logo">
          <span>HP</span> TECHNOLOGIES
        </a>

        <p>Built for Your Business.</p>

        <small>
          © {new Date().getFullYear()} HP Technologies.
          All rights reserved.
        </small>

      </footer>

    </div>
  )
}

export default App
