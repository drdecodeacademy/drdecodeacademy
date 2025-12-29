import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Home.css'

function Home() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const stats = [
    { number: '500+', label: 'Students Mentored', icon: '👨‍🎓' },
    { number: '95%', label: 'Score Above 90%', icon: '📊' },
    { number: '8+', label: 'Years Experience', icon: '🏆' },
    { number: '100%', label: 'Concept Clarity', icon: '💡' }
  ]

  const features = [
    { icon: '🎯', title: 'Concept-First Learning', desc: 'Decode complex topics into simple concepts.' },
    { icon: '👨‍🏫', title: 'Personal Mentorship', desc: 'One-on-one attention for every doubt.' },
    { icon: '📈', title: 'Structured Progress', desc: 'Clear milestones and systematic curriculum.' },
    { icon: '⭐', title: 'Proven Results', desc: 'Track record of top scores.' }
  ]

  const boards = [
    { id: 'cbse', name: 'CBSE', desc: 'Central Board', color: '#5A0090' },
    { id: 'state', name: 'STATE', desc: 'Karnataka SSLC', color: '#7B0099' },
    { id: 'icse', name: 'ICSE', desc: 'CISCE Board', color: '#C0007F' }
  ]

  const classes = [
    { id: 'class-8', name: 'Class 8', level: 'Foundation' },
    { id: 'class-9', name: 'Class 9', level: 'Intermediate' },
    { id: 'class-10', name: 'Class 10', level: 'Board Prep' }
  ]

  return (
    <div className="page-wrapper">
      {/* HERO - Extra Large */}
      <section className="hero">
        <div className="hero-bg">
          <div className="hero-gradient"></div>
          <div className="hero-orb hero-orb-1"></div>
          <div className="hero-orb hero-orb-2"></div>
          <div className="hero-orb hero-orb-3"></div>
        </div>
        <div className="hero-container">
          <div className="hero-content">
            <div className="hero-badge"><span className="badge-dot"></span><span>Admissions Open 2025-26</span></div>
            <h1 className="hero-title">
              <span className="title-line"><span className="highlight">DECODE.</span></span>
              <span className="title-line">SIMPLIFY.</span>
              <span className="title-line">SUCCEED.</span>
            </h1>
            <p className="hero-description">Transform the way you learn Science & Mathematics. Clear concepts. Strong foundation. Confident results.</p>
            <div className="hero-buttons">
              <Link to="/contact" className="btn btn-primary">Start Your Journey →</Link>
              <Link to="/courses" className="btn btn-secondary">Explore Programs</Link>
            </div>
          </div>
          <div className="hero-visual">
            <img src="/images/hero-banner.jpg" alt="Dr. Decode Academy Students" className="hero-image" />
          </div>
        </div>
        {/* Tagline Strip - Inside Hero */}
        <div className="tagline-strip">
          <span className="tagline-pre">Dr. Decode Academy</span>
          <span className="tagline-divider">•</span>
          <h2 className="tagline-main">Where <span className="tagline-highlight">CLARITY</span> Builds Toppers.</h2>
        </div>
      </section>

      {/* Stats */}
      <section className="stats-section">
        <div className="stats-container">
          {stats.map((stat, i) => (
            <div className="stat-card" key={i}>
              <span className="stat-icon">{stat.icon}</span>
              <span className="stat-number">{stat.number}</span>
              <span className="stat-label">{stat.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Board Selector */}
      <section className="section boards-section">
        <div className="section-header">
          <span className="section-tag">Choose Your Board</span>
          <h2 className="section-title">We Teach All <span className="highlight">Boards</span></h2>
          <p className="section-subtitle">Comprehensive coaching for CBSE, Karnataka State Board & ICSE</p>
        </div>
        <div className="boards-grid">
          {boards.map((board) => (
            <Link to={`/courses?board=${board.id}`} className="board-card" key={board.id} style={{'--board-color': board.color}}>
              <div className="board-icon">📚</div>
              <h3>{board.name}</h3>
              <p>{board.desc}</p>
              <div className="board-classes">
                {classes.map(c => <span key={c.id}>{c.name}</span>)}
              </div>
              <span className="board-action">View Courses →</span>
            </Link>
          ))}
        </div>
      </section>

      {/* Features with Vector */}
      <section className="section features-section">
        <div className="features-wrapper">
          <div className="features-content">
            <span className="section-tag">Why Choose Us</span>
            <h2 className="section-title left-title">The <span className="highlight">Dr. Decode</span> Difference</h2>
            <div className="features-list">
              {features.map((f, i) => (
                <div className="feature-item" key={i}>
                  <span className="feature-icon">{f.icon}</span>
                  <div>
                    <h3>{f.title}</h3>
                    <p>{f.desc}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="features-vector">
            <svg viewBox="0 0 400 400" className="student-vector">
              <defs>
                <linearGradient id="grad1" x1="0%" y1="0%" x2="100%" y2="100%">
                  <stop offset="0%" stopColor="#FF6A26" stopOpacity="0.3"/>
                  <stop offset="100%" stopColor="#C0007F" stopOpacity="0.3"/>
                </linearGradient>
              </defs>
              <circle cx="200" cy="200" r="180" fill="url(#grad1)" opacity="0.3"/>
              <circle cx="200" cy="200" r="140" fill="url(#grad1)" opacity="0.4"/>
              <circle cx="200" cy="200" r="100" fill="url(#grad1)" opacity="0.5"/>
              <text x="200" y="180" textAnchor="middle" fill="white" fontSize="60">📖</text>
              <text x="200" y="250" textAnchor="middle" fill="white" fontSize="18" fontWeight="600">LEARN</text>
            </svg>
          </div>
        </div>
      </section>

      {/* Success Banner */}
      <section className="success-banner">
        <div className="success-bg">
          <div className="success-orb success-orb-1"></div>
          <div className="success-orb success-orb-2"></div>
        </div>
        <div className="success-content">
          <h2>Join <span>500+</span> Successful Students</h2>
          <p>Who transformed their academic journey with personalized mentorship</p>
          <div className="success-buttons">
            <Link to="/reviews" className="btn btn-white">Read Success Stories</Link>
            <Link to="/notes" className="btn btn-secondary">📚 Free Notes</Link>
          </div>
        </div>
      </section>

      {/* Location with Map */}
      <section className="section location-section">
        <div className="section-header">
          <span className="section-tag">Visit Us</span>
          <h2 className="section-title">Our <span className="highlight">Location</span></h2>
        </div>
        <div className="location-grid">
          <div className="location-info glass-card">
            <div className="location-item">
              <span className="loc-icon">📍</span>
              <div>
                <h4>Address</h4>
                <p>Opp. RTO Office, Ullal, SMV Railway Layout, Bengaluru 560110</p>
              </div>
            </div>
            <div className="location-item">
              <span className="loc-icon">📞</span>
              <div>
                <h4>Phone</h4>
                <a href="tel:+917349381455">+91 73493 81455</a>
              </div>
            </div>
            <div className="location-item">
              <span className="loc-icon">✉️</span>
              <div>
                <h4>Email</h4>
                <a href="mailto:drdecodeacademy@gmail.com">drdecodeacademy@gmail.com</a>
              </div>
            </div>
            <div className="location-item">
              <span className="loc-icon">🕐</span>
              <div>
                <h4>Timings</h4>
                <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
              </div>
            </div>
            <a href="https://maps.google.com/?q=Ullal+RTO+Office+Bengaluru" target="_blank" rel="noopener noreferrer" className="btn btn-primary loc-btn">Get Directions →</a>
          </div>
          <div className="location-map">
            <iframe 
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.8!2d77.538!3d12.896!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bae3f3e8e8e8e8e%3A0x8e8e8e8e8e8e8e8e!2sUllal%20RTO%20Office!5e0!3m2!1sen!2sin!4v1"
              width="100%" height="100%" style={{border: 0, borderRadius: '20px'}} 
              allowFullScreen="" loading="lazy" title="Location"
            ></iframe>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Decode Your Success?</h2>
          <p>Book a free demo class and experience the difference.</p>
          <div className="cta-buttons">
            <Link to="/contact" className="btn btn-white">Book Free Demo</Link>
            <a href="https://wa.me/917349381455?text=Hi! I want to know more about Dr. Decode Academy." target="_blank" rel="noopener noreferrer" className="btn btn-secondary">💬 WhatsApp</a>
          </div>
        </div>
      </section>
    </div>
  )
}

export default Home
