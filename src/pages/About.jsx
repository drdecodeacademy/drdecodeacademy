import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './About.css'

function About() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="page-tag">About Us</span>
          <h1>Transforming Education, <span className="highlight">One Student at a Time</span></h1>
          <p>At Dr. Decode Academy, we don't just teach subjects—we decode them. Our mission is to make complex concepts simple, accessible, and truly understandable.</p>
        </div>
      </section>

      <section className="section about-mission">
        <div className="mission-grid">
          <div className="mission-content">
            <span className="section-tag">Our Mission</span>
            <h2>Building Strong Foundations for Future Success</h2>
            <p>We believe that every student has the potential to excel. Our approach combines deep subject expertise with innovative teaching methods to create an environment where learning becomes natural and enjoyable.</p>
            <p>Through personalized attention and structured curriculum, we ensure that students don't just memorize—they truly understand.</p>
            <Link to="/director" className="btn btn-primary">Meet Our Director</Link>
          </div>
          <div className="mission-cards">
            <div className="mission-card glass-card">
              <span className="mission-icon">🎯</span>
              <h3>Our Vision</h3>
              <p>To be the most trusted name in conceptual education where every student discovers the joy of learning.</p>
            </div>
            <div className="mission-card glass-card">
              <span className="mission-icon">💡</span>
              <h3>Our Approach</h3>
              <p>Decode complex topics, simplify core concepts, and build confidence through understanding.</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section values-section">
        <div className="section-header">
          <span className="section-tag">Our Values</span>
          <h2 className="section-title">Core <span className="highlight">Principles</span></h2>
        </div>
        <div className="values-grid">
          {[
            { icon: '◆', title: 'Clarity First', desc: 'Every concept explained simply. No jargon, no confusion.' },
            { icon: '◇', title: 'Student-Centric', desc: 'Adapting methods to match individual learning styles.' },
            { icon: '○', title: 'Excellence', desc: 'High standards helping every student reach their potential.' },
            { icon: '□', title: 'Integrity', desc: 'Honest feedback, genuine care, transparent communication.' }
          ].map((v, i) => (
            <div className="value-card glass-card" key={i}>
              <span className="value-icon">{v.icon}</span>
              <h3>{v.title}</h3>
              <p>{v.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Join Our Journey?</h2>
          <p>Become part of a community that values understanding over memorization.</p>
          <Link to="/contact" className="btn btn-white">Get Started Today</Link>
        </div>
      </section>
    </div>
  )
}

export default About
