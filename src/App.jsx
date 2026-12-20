
import { useState } from 'react'
import emailjs from '@emailjs/browser'
import './App.css'

const services = [
  {
    number: '01',
    icon: '↗',
    title: 'Digital Marketing',
    description: 'Strategic digital campaigns that connect your brand with the right audience and drive meaningful growth.',
    tags: ['Strategy', 'Campaigns'],
  },
  {
    number: '02',
    icon: '◎',
    title: 'Search Engine SEO',
    description: 'Improve your online visibility, reach more customers and rank higher across search engines.',
    tags: ['SEO', 'Analytics'],
  },
  {
    number: '03',
    icon: '◉',
    title: 'Social Media',
    description: 'Build an engaging social presence with creative content and powerful audience strategies.',
    tags: ['Instagram', 'Content'],
  },
  {
    number: '04',
    icon: '✳',
    title: 'Web Development',
    description: 'Beautiful, responsive and high-performing websites designed to turn visitors into customers.',
    tags: ['Web Design', 'Development'],
  },
  {
    number: '05',
    icon: '◇',
    title: 'Brand Identity',
    description: 'Create a memorable brand identity that communicates your vision and makes you stand out.',
    tags: ['Branding', 'Creative'],
  },
  {
    number: '06',
    icon: '◌',
    title: 'Paid Advertising',
    description: 'Reach the right people at the right time with carefully planned advertising campaigns.',
    tags: ['Google Ads', 'Meta Ads'],
  },
]

const projects = [
  {
    category: 'BRANDING & DIGITAL',
    title: 'Building brands that stand out.',
    image: 'photo-1558655146-9f40138edfeb',
    color: 'project-purple',
    number: '01',
  },
  {
    category: 'WEB DESIGN & DEVELOPMENT',
    title: 'Digital experiences that inspire.',
    image: 'photo-1460925895917-afdab827c52f',
    color: 'project-blue',
    number: '02',
  },
  {
    category: 'SOCIAL MEDIA STRATEGY',
    title: 'Creating meaningful connections.',
    image: 'photo-1611162617474-5b21e879e113',
    color: 'project-pink',
    number: '03',
  },
]

const reasons = [
  ['01', 'Creative thinking', 'Fresh ideas and original strategies built around your business goals.'],
  ['02', 'Data-driven approach', 'Every decision is guided by research, insights and meaningful analytics.'],
  ['03', 'Results that matter', 'We focus on building long-term value and sustainable digital growth.'],
  ['04', 'Dedicated support', 'A collaborative approach with clear communication at every step.'],
]

function App() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [isSending, setIsSending] = useState(false);
const [formError, setFormError] = useState('');
  const [menuOpen, setMenuOpen] = useState(false)

  const closeMenu = () => setMenuOpen(false)

  return (
    <div className="website">

      {/* NAVIGATION */}
      <header className="navbar">
        <a href="#home" className="brand" onClick={closeMenu}>
          <span className="brand-symbol">N.</span>
          <span>NOVA<span className="brand-light">DIGITAL</span></span>
        </a>

        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
          aria-expanded={menuOpen}
        >
          {menuOpen ? '✕' : '☰'}
        </button>

        <nav className={menuOpen ? 'nav-links nav-open' : 'nav-links'}>
          <a href="#home" onClick={closeMenu}>Home</a>
          <a href="#about" onClick={closeMenu}>About</a>
          <a href="#services" onClick={closeMenu}>Services</a>
          <a href="#work" onClick={closeMenu}>Our Work</a>
          <a href="#contact" className="nav-contact" onClick={closeMenu}>
            Let's Talk <span>↗</span>
          </a>
        </nav>
      </header>

      <main>

        {/* HERO SECTION */}
        <section className="hero" id="home">
          <div className="hero-glow"></div>

          <div className="hero-content">
            <div className="eyebrow">
              <span className="status-dot"></span>
              YOUR PARTNER IN DIGITAL GROWTH
            </div>

            <h1>
              We turn ideas into
              <br />
              <span className="gradient-text">digital impact.</span>
            </h1>

            <p className="hero-description">
              We help ambitious brands grow, connect and stand out
              through creative thinking and powerful digital strategies.
            </p>

            <div className="hero-actions">
              <a href="#contact" className="primary-btn">
                Start a Project <span>↗</span>
              </a>
              <a href="#work" className="secondary-btn">
                Explore Our Work <span>↓</span>
              </a>
            </div>

            <div className="hero-note">
              <span className="note-line"></span>
              CREATIVE MINDS. DIGITAL RESULTS.
            </div>
          </div>

          <div className="hero-visual">
            <div className="visual-orbit orbit-one"></div>
            <div className="visual-orbit orbit-two"></div>

            <div className="visual-core">
              <span>N</span>
            </div>

            <div className="floating-card card-top">
              <span className="floating-icon">↗</span>
              <div>
                <strong>Think Creative</strong>
                <small>Make an impact</small>
              </div>
            </div>

            <div className="floating-card card-bottom">
              <span className="floating-icon">✳</span>
              <div>
                <strong>Grow Together</strong>
                <small>Build your future</small>
              </div>
            </div>

            <div className="visual-caption">CREATIVITY MEETS TECHNOLOGY</div>
          </div>

          <div className="hero-bottom">
            <span>SCROLL TO DISCOVER</span>
            <span>↓</span>
            <span>01 — 04</span>
          </div>
        </section>

        {/* INTRODUCTION */}
        <section className="intro section-padding" id="about">
          <div className="section-label">
            <span>01 / ABOUT US</span>
          </div>

          <div className="intro-content">
            <h2>
              More than an agency.
              <br />
              <span className="muted-heading">Your digital growth partner.</span>
            </h2>

            <div className="intro-bottom">
              <p>
                We believe every brand has a story worth telling.
                Our mission is to transform those stories into
                meaningful digital experiences that inspire people
                and help businesses move forward.
              </p>

              <a href="#services" className="text-link">
                Discover what we do <span>↗</span>
              </a>
            </div>
          </div>
        </section>

        {/* SERVICES */}
        <section className="services section-padding" id="services">
          <div className="section-heading">
            <div>
              <div className="section-label">
                <span>02 / WHAT WE DO</span>
              </div>
              <h2>Our expertise,<br />your <span className="gradient-text">advantage.</span></h2>
            </div>

            <p>
              Everything your brand needs to build a stronger
              digital presence and create lasting connections.
            </p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service-card" key={service.number}>
                <div className="service-top">
                  <span className="service-number">{service.number}</span>
                  <span className="service-icon">{service.icon}</span>
                </div>

                <h3>{service.title}</h3>
                <p>{service.description}</p>

                <div className="service-bottom">
                  <div className="service-tags">
                    {service.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                  <a href="#contact" aria-label={`Enquire about ${service.title}`}>
                    ↗
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* PORTFOLIO */}
        <section className="work section-padding" id="work">
          <div className="section-heading">
            <div>
              <div className="section-label">
                <span>03 / SELECTED WORK</span>
              </div>
              <h2>Ideas into<br /><span className="gradient-text">experiences.</span></h2>
            </div>

            <p>
              A showcase of creative directions and digital
              experiences. Each concept represents our approach
              to thoughtful design.
            </p>
          </div>

          <div className="projects-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.number}>
                <div className={`project-image ${project.color}`}>
                  <img
                    src={`https://images.unsplash.com/${project.image}?auto=format&fit=crop&w=900&q=85`}
                    alt={project.title}
                    loading="lazy"
                  />
                  <span className="project-count">{project.number}</span>
                  <span className="project-arrow">↗</span>
                </div>

                <span className="project-category">{project.category}</span>
                <h3>{project.title}</h3>
              </article>
            ))}
          </div>

          <p className="portfolio-note">
            * Visual concept showcases created for this agency website.
          </p>
        </section>

        {/* WHY CHOOSE US */}
        <section className="why-us section-padding">
          <div className="why-intro">
            <div className="section-label">
              <span>04 / WHY NOVA</span>
            </div>
            <h2>
              We don't just
              <br />
              follow trends.
              <br />
              <span className="gradient-text">We create value.</span>
            </h2>
            <p>
              Great digital experiences begin with understanding.
              We combine creativity, strategy and technology
              to make every project meaningful.
            </p>
          </div>

          <div className="reasons-list">
            {reasons.map((reason) => (
              <div className="reason-item" key={reason[0]}>
                <span>{reason[0]}</span>
                <div>
                  <h3>{reason[1]}</h3>
                  <p>{reason[2]}</p>
                </div>
                <span className="reason-arrow">↗</span>
              </div>
            ))}
          </div>
        </section>

        {/* TESTIMONIAL */}
        <section className="testimonial section-padding">
          <div className="section-label">
            <span>05 / THE NOVA APPROACH</span>
          </div>
          <div className="testimonial-content">
            <span className="quote-mark">“</span>
            <h2>
              Great things happen when
              <span className="gradient-text"> creativity meets purpose.</span>
            </h2>
            <p>
              We believe in meaningful collaboration, thoughtful
              execution and building digital experiences that
              make a difference.
            </p>
            <span className="quote-author">THE NOVA DIGITAL PHILOSOPHY</span>
          </div>
        </section>

        {/* CONTACT */}
        <section className="contact section-padding" id="contact">
          <div className="contact-box">
            <div className="section-label">
              <span>06 / LET'S CONNECT</span>
            </div>

            <h2>
              Have a vision?
              <br />
              <span className="gradient-text">Let's build it.</span>
            </h2>

            <p>
              Have a project in mind? We'd love to hear about it.
              Let's create something meaningful together.
            </p>

            

<form
    className="contact-form"
  onSubmit={async (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    setIsSending(true);
    setFormError('');
    setFormSubmitted(false);

    try {
      await emailjs.sendForm(
        import.meta.env.VITE_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_EMAILJS_TEMPLATE_ID,
        form,
        import.meta.env.VITE_EMAILJS_PUBLIC_KEY
      );

      setFormSubmitted(true);
      form.reset();
    } catch (error) {
      setFormError('Message could not be sent. Please try again.');
    } finally {
      setIsSending(false);
    }
  }}>
  <div className="form-row">
    <div className="form-group">
      <label htmlFor="fullName">Full Name *</label>
      <input
        id="fullName"
        name="fullName"
        type="text"
        placeholder="Enter your name"
        required
      />
    </div>

    <div className="form-group">
      <label htmlFor="email">Email Address *</label>
      <input
        id="email"
        name="email"
        type="email"
        placeholder="you@example.com"
        required
      />
    </div>
  </div>

  <div className="form-row">
    <div className="form-group">
      <label htmlFor="phone">Phone Number</label>
      <input
        id="phone"
        name="phone"
        type="tel"
        placeholder="Enter your phone number"
      />
    </div>

    <div className="form-group">
      <label htmlFor="service">Select a Service *</label>
      <select id="service" name="service" required defaultValue="">
        <option value="" disabled>Choose a service</option>
        <option>Digital Marketing</option>
        <option>Search Engine SEO</option>
        <option>Social Media Management</option>
        <option>Web Development</option>
        <option>Brand Identity</option>
        <option>Paid Advertising</option>
      </select>
    </div>
  </div>

  <div className="form-group">
    <label htmlFor="budget">Project Budget</label>
    <select id="budget" name="budget" defaultValue="">
      <option value="" disabled>Select your budget</option>
      <option>Below ₹10,000</option>
      <option>₹10,000 – ₹25,000</option>
      <option>₹25,000 – ₹50,000</option>
      <option>₹50,000 – ₹1,00,000</option>
      <option>Above ₹1,00,000</option>
    </select>
  </div>

  <div className="form-group">
    <label htmlFor="projectDetails">
      Tell us about your project *
    </label>
    <textarea
      id="projectDetails"
      name="projectDetails"
      rows="5"
      placeholder="Describe your project and ideas..."
      required
    />
  </div>

  <button type="submit" className="primary-btn">
    Send Project Inquiry <span>↗</span>
  </button>

  {formSubmitted && (
    <p className="form-success">
      Thank you! Your inquiry has been submitted successfully.
    </p>
  )}
</form>


          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <a href="#home" className="brand">
          <span className="brand-symbol">N.</span>
          <span>NOVA<span className="brand-light">DIGITAL</span></span>
        </a>

        <p>Creative thinking. Digital possibilities.</p>

        <div className="footer-links">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#contact">Contact</a>
        </div>

        <div className="footer-bottom">
          <span>© 2026 NOVA DIGITAL. Concept website.</span>
          <a href="#home">BACK TO TOP ↑</a>
        </div>
      </footer>

    </div>
  )
}

export default App
