
import { useEffect, useState } from 'react'
import './App.css'

function App() {
  const heroPhrases = ['Digital Experiences.', 'Smart Websites.', 'Business Solutions.']
  const [heroText, setHeroText] = useState('')
  const [heroPhraseIndex, setHeroPhraseIndex] = useState(0)
  const [heroDeleting, setHeroDeleting] = useState(false)

  useEffect(() => {
    if (!window.matchMedia('(pointer: fine)').matches) return

    const cards = document.querySelectorAll('.project-card, .service-card, .skill-card')
    const handlers = []

    cards.forEach((card) => {
      const handleMove = (event) => {
        const bounds = card.getBoundingClientRect()
        card.style.setProperty('--card-pointer-x', `${event.clientX - bounds.left}px`)
        card.style.setProperty('--card-pointer-y', `${event.clientY - bounds.top}px`)
      }
      card.addEventListener('pointermove', handleMove, { passive: true })
      handlers.push(() => card.removeEventListener('pointermove', handleMove))
    })

    return () => handlers.forEach((cleanup) => cleanup())
  }, [])

  useEffect(() => {
    const isFinePointer = window.matchMedia('(pointer: fine)').matches
    if (!isFinePointer || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const glow = document.querySelector('.cursor-glow')
    if (!glow) return

    let frame = 0
    let latestX = 0
    let latestY = 0

    const handlePointerMove = (event) => {
      latestX = event.clientX
      latestY = event.clientY
      if (frame) return

      frame = window.requestAnimationFrame(() => {
        glow.style.transform = `translate3d(${latestX - 150}px, ${latestY - 150}px, 0)`
        glow.classList.add('cursor-glow-active')
        frame = 0
      })
    }

    const handlePointerLeave = () => glow.classList.remove('cursor-glow-active')

    window.addEventListener('pointermove', handlePointerMove, { passive: true })
    document.addEventListener('mouseleave', handlePointerLeave)

    return () => {
      window.removeEventListener('pointermove', handlePointerMove)
      document.removeEventListener('mouseleave', handlePointerLeave)
      if (frame) window.cancelAnimationFrame(frame)
    }
  }, [])

  useEffect(() => {
    const revealItems = document.querySelectorAll(
      '.section-label, .about-content, .skills-heading, .skill-card, .education-heading, .education-card, .certificate-card, .services-intro, .service-card, .projects .section-heading, .project-card, .contact > h2, .contact > p, .contact-form'
    )

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible')
          observer.unobserve(entry.target)
        }
      })
    }, { threshold: 0.12, rootMargin: '0px 0px -35px 0px' })

    revealItems.forEach((item) => {
      item.classList.add('scroll-reveal')
      observer.observe(item)
    })

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    const currentPhrase = heroPhrases[heroPhraseIndex]
    let delay = heroDeleting ? 42 : 88

    if (!heroDeleting && heroText === currentPhrase) {
      delay = 1700
    } else if (heroDeleting && heroText === '') {
      delay = 350
    }

    const timer = window.setTimeout(() => {
      if (!heroDeleting && heroText === currentPhrase) {
        setHeroDeleting(true)
      } else if (heroDeleting && heroText === '') {
        setHeroDeleting(false)
        setHeroPhraseIndex((index) => (index + 1) % heroPhrases.length)
      } else if (heroDeleting) {
        setHeroText(currentPhrase.slice(0, -1 * (currentPhrase.length - heroText.length + 1)))
      } else {
        setHeroText(currentPhrase.slice(0, heroText.length + 1))
      }
    }, delay)

    return () => window.clearTimeout(timer)
  }, [heroText, heroPhraseIndex, heroDeleting])

  const services = [
    {
      number: '01',
      icon: '✳',
      title: 'Website Development',
      description: 'Distinctive, responsive websites that introduce your business, build trust and make it easier for customers to reach you.',
      detail: 'BUSINESS & E-COMMERCE WEBSITES',
      points: ['Responsive design', 'Clear business information', 'Contact & enquiry options']
    },
    {
      number: '02',
      icon: '▣',
      title: 'Mobile Applications',
      description: 'Useful mobile app experiences planned around the way your customers and team need to work.',
      detail: 'ANDROID APP EXPERIENCES',
      points: ['User-focused screens', 'Practical app features', 'Simple navigation']
    },
    {
      number: '03',
      icon: '⌘',
      title: 'Custom Software',
      description: 'Purpose-built software that helps organise information, reduce repetitive work and support daily operations.',
      detail: 'SOFTWARE BUILT TO FIT',
      points: ['Workflow-based features', 'Organised information', 'Scalable foundations']
    },
    {
      number: '04',
      icon: '↗',
      title: 'Digital Solutions',
      description: 'Thoughtful digital tools and integrations that help your business work smarter and serve customers better.',
      detail: 'PRACTICAL DIGITAL TOOLS',
      points: ['Business process support', 'Digital presence', 'Ongoing improvements']
    }
  ]

  const projects = [
    {
      name: 'Chittu Manager',
      category: 'BUSINESS MANAGEMENT APP',
      description: 'A practical account and payment management application designed to organise member details and monthly collections.',
      type: 'management'
    },
    {
      name: 'Palani Pani Poori',
      category: 'LOCAL BUSINESS WEBSITE',
      description: 'A digital storefront concept that helps a local food business present its menu, offers and contact details online.',
      type: 'website'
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
      <div className="cursor-glow" aria-hidden="true"></div>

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
          <a href="#skills">Skills</a>
          <a href="#education">Education</a>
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
              ✦ INDEPENDENT DIGITAL SOLUTIONS BRAND
            </span>
            <h1 className="hero-title">
              We Create
              <br />
              <span className="hero-typed-line">
                {heroText}
                <span className="typing-cursor" aria-hidden="true"></span>
              </span>
            </h1>
            <p>
              We design and develop modern websites, applications
              and custom software that help businesses build
              their digital presence.
            </p>
            <div className="hero-actions">
              <a href="#contact" className="gold-button">
                Start Your Project ↗
              </a>
              <a href="#projects" className="outline-button">
                Discover Our Work →
              </a>
            </div>
            <div className="hero-trust">
              <span>DESIGN</span>
              <span>DEVELOPMENT</span>
              <span>INNOVATION</span>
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
            <span>CREATIVE THINKING</span>
            <span>SMART SOLUTIONS</span>
            <span>BUSINESS GROWTH</span>
            <span>✦ EST. 2026</span>
          </div>
        </section>

        {/* ABOUT SECTION */}

        <section className="about section" id="about">
          <div className="section-label">01 / ABOUT HP TECHNOLOGIES</div>

          <div className="about-content">
            <span className="about-kicker">THOUGHTFUL TECHNOLOGY. REAL BUSINESS VALUE.</span>
            <h2>
              Built around your ideas.
              <span> Designed for what’s next.</span>
            </h2>
            <p>
              HP TECHNOLOGIES is an independent digital solutions brand focused on helping
              businesses build a stronger presence online. We bring ideas to life through
              carefully designed websites, practical applications and custom software.
            </p>

            <div className="about-signature">
              <div className="about-monogram">HP</div>
              <div>
                <strong>HARISH P</strong>
                <small>Founder · HP TECHNOLOGIES</small>
              </div>
            </div>

            <div className="about-values">
              <div><span>01</span><strong>Purpose-led design</strong><small>Every detail has a reason.</small></div>
              <div><span>02</span><strong>Practical solutions</strong><small>Built around real needs.</small></div>
              <div><span>03</span><strong>Personal attention</strong><small>Clear communication, every step.</small></div>
            </div>

            <div className="about-resume-action">
              <a
                href="/Harish-Resume.pdf"
                download="Harish-P-Resume.pdf"
                className="resume-download-link"
              >
                <span className="resume-download-icon">↓</span>
                <span>
                  <strong>DOWNLOAD RESUME</strong>
                  <small>VIEW MY PROFILE & EXPERIENCE</small>
                </span>
                <span className="resume-download-arrow">↗</span>
              </a>
            </div>
          </div>
        </section>



        {/* SKILLS */}
        <section className="skills section" id="skills">
          <div className="section-label">04 / TECHNICAL SKILLS</div>
          <div className="skills-heading">
            <span className="education-kicker">TOOLS I WORK WITH</span>
            <h2>Skills built through <span>curiosity and practice.</span></h2>
            <p>A growing toolkit for creating responsive websites, useful applications and practical digital solutions.</p>
          </div>

          <div className="skills-grid">
            <article className="skill-card">
              <span className="skill-number">01</span>
              <div className="skill-symbol">⌘</div>
              <h3>Frontend Development</h3>
              <p>HTML · CSS · JavaScript · React</p>
            </article>
            <article className="skill-card">
              <span className="skill-number">02</span>
              <div className="skill-symbol">〈〉</div>
              <h3>Programming</h3>
              <p>Java · Python</p>
            </article>
            <article className="skill-card">
              <span className="skill-number">03</span>
              <div className="skill-symbol">⌁</div>
              <h3>Developer Tools</h3>
              <p>Git · GitHub · VS Code</p>
            </article>
          </div>

          <div className="skill-tags" aria-label="Technical skills">
            <span>HTML5</span><span>CSS3</span><span>JavaScript</span>
            <span>React</span><span>Java</span><span>Python</span>
            <span>Git</span><span>GitHub</span>
          </div>
        </section>

        {/* EDUCATION & CERTIFICATIONS */}
        <section className="education section" id="education">
          <div className="section-label">04 / EDUCATION & CREDENTIALS</div>

          <div className="education-heading">
            <span className="education-kicker">LEARNING. BUILDING. GROWING.</span>
            <h2>Knowledge that <span>moves me forward.</span></h2>
            <p>My academic journey and a certification that strengthened my programming foundations.</p>
          </div>

          <article className="education-card">
            <div className="education-icon">✧</div>
            <div className="education-main">
              <span className="education-tag">UNDERGRADUATE · COMPUTER SCIENCE</span>
              <h3>B.E. Computer Science and Engineering</h3>
              <p className="education-college">MNM Jain Engineering College</p>
              <div className="education-meta">
                <span>Computer Science & Engineering</span>
                <span>Current student</span>
              </div>
              <div className="cgpa-row">
                <div><small>CURRENT CGPA</small><strong>8.9 <em>/ 10</em></strong></div>
                <div className="cgpa-track"><span></span></div>
              </div>
            </div>
          </article>

          <div className="certifications-heading">
            <span className="education-kicker">CERTIFICATIONS</span>
            <span className="certification-count">01 VERIFIED COURSE CERTIFICATE</span>
          </div>

          <article className="certificate-card">
            <div className="certificate-copy">
              <div className="certificate-icon">✦</div>
              <div className="certificate-details">
                <span className="certificate-provider">NPTEL · IIT MADRAS · SWAYAM</span>
                <h3>The Joy of Computing using Python</h3>
                <p>Successfully completed the 12-week online course.</p>
                <div className="certificate-stats">
                  <span><small>GRADE</small><strong>Elite</strong></span>
                  <span><small>CONSOLIDATED SCORE</small><strong>60%</strong></span>
                  <span><small>SESSION</small><strong>Jul – Oct 2026</strong></span>
                </div>
                <a className="certificate-link" href="/nptel-certificate.png" target="_blank" rel="noreferrer">
                  View certificate ↗
                </a>
              </div>
            </div>
            <a className="certificate-image-link" href="/nptel-certificate.png" target="_blank" rel="noreferrer" aria-label="Open NPTEL certificate">
              <img src="/nptel-certificate.png" alt="NPTEL Elite certificate for The Joy of Computing using Python, awarded to Harish Palani" />
            </a>
          </article>
        </section>

        {/* SERVICES SECTION */}
        <section className="services section" id="services">
          <div className="section-label">03 / WHAT WE DO</div>

          <div className="services-intro">
            <div className="section-heading">
              <span className="services-kicker">DIGITAL CRAFT, BUILT AROUND YOU</span>
              <h2>Solutions for your<br /><span>next step forward.</span></h2>
            </div>
            <p className="services-intro-copy">
              From your first online presence to tools that support everyday work,
              we shape each solution around your goals, your customers and your business.
            </p>
          </div>

          <div className="service-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span className="service-number">{service.number} / SERVICE</span>
                  <span className="service-icon" aria-hidden="true">{service.icon}</span>
                </div>
                <div className="service-card-content">
                  <span className="service-detail">{service.detail}</span>
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <ul className="service-points">
                    {service.points.map((point) => (
                      <li key={point}><span>＋</span>{point}</li>
                    ))}
                  </ul>
                </div>
                <a className="service-link" href="#contact">
                  Discuss your project <span>↗</span>
                </a>
              </article>
            ))}
          </div>

          <div className="services-footnote">
            <span>HAVE SOMETHING DIFFERENT IN MIND?</span>
            <a href="#contact">Tell us what you’re looking to build ↗</a>
          </div>
        </section>

        {/* PROJECTS SECTION */}

        <section className="projects section" id="projects">

          <div className="section-label">
            04 / SELECTED WORK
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

                <div className={`project-preview project-preview-${project.type}`}>
                  <div className="project-browser-bar">
                    <span></span><span></span><span></span>
                    <small>HP / PROJECT 0{index + 1}</small>
                  </div>

                  {project.type === 'management' ? (
                    <div className="mini-dashboard">
                      <div className="mini-dashboard-head">
                        <span>CHITTU MANAGER</span>
                        <b>✦</b>
                      </div>
                      <div className="mini-dashboard-title">Payment overview</div>
                      <div className="mini-stats">
                        <div><small>COLLECTED</small><strong>₹ 2.5L</strong></div>
                        <div><small>MEMBERS</small><strong>40</strong></div>
                      </div>
                      <div className="mini-progress"><span></span></div>
                      <div className="mini-dashboard-foot"><span>MONTHLY COLLECTION</span><b>ON TRACK</b></div>
                    </div>
                  ) : (
                    <div className="mini-storefront">
                      <div className="mini-store-kicker">FRESH • HOT • DELICIOUS</div>
                      <strong>PALANI<br /><em>PANI POORI</em></strong>
                      <span>GOOD FOOD. GOOD MOOD.</span>
                      <div className="mini-store-button">EXPLORE MENU ↗</div>
                    </div>
                  )}
                </div>

                <div className="project-info">
                  <div className="project-category">{project.category}</div>
                  <h3>{project.name}</h3>
                  <p>{project.description}</p>
                  <a href="#contact" className="project-link">Build something similar <span>↗</span></a>
                </div>

              </article>

            ))}

          </div>

        </section>

        {/* CONTACT / CLIENT ENQUIRY SECTION */}

        <section className="contact section" id="contact">

          <div className="section-label">
            05 / GET IN TOUCH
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