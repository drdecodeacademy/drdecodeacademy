import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Director.css'

function Director() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const achievements = [
    { icon: '🎓', value: '8+', label: 'Years Teaching' },
    { icon: '👨‍🎓', value: '500+', label: 'Students' },
    { icon: '📊', value: '95%', label: 'Above 90%' },
    { icon: '📚', value: '5', label: 'Subjects' }
  ]

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="page-tag">Our Director</span>
          <h1>The Vision Behind <span className="highlight">Dr. Decode Academy</span></h1>
          <p>Meet the mentor who has transformed the academic journeys of hundreds of students.</p>
        </div>
      </section>

      <section className="section director-profile">
        <div className="profile-grid">
          <div className="profile-image">
            <img src="/images/director.png" alt="Naveen Kumar B R - Director" className="director-photo" />
            <div className="profile-badge">✦ Founder & Lead Mentor</div>
          </div>
          <div className="profile-content">
            <h2>NAVEEN KUMAR B R</h2>
            <p className="profile-tagline">Decoding Education, One Concept at a Time</p>
            <p>With over 8 years of dedicated teaching experience, Naveen Kumar B R has made it his life's mission to transform how students perceive and understand academic subjects.</p>
            <p>Specializing in Science and Mathematics for Classes 8, 9, and 10, he has developed unique teaching methodologies that break down complex concepts into easily digestible pieces.</p>
            <div className="achievements-grid">
              {achievements.map((a, i) => (
                <div className="achievement-card" key={i}>
                  <span className="achievement-icon">{a.icon}</span>
                  <span className="achievement-value">{a.value}</span>
                  <span className="achievement-label">{a.label}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section philosophy-section">
        <div className="section-header">
          <span className="section-tag">Philosophy</span>
          <h2 className="section-title">Teaching <span className="highlight">Approach</span></h2>
        </div>
        <div className="philosophy-grid">
          {[
            { num: '01', title: 'Understanding Over Memorization', desc: 'True learning happens when students understand the "why" behind every concept.' },
            { num: '02', title: 'Personalized Attention', desc: 'Every student has unique strengths. Tailored guidance brings out the best.' },
            { num: '03', title: 'Building Confidence', desc: 'When concepts are clear, confidence follows naturally.' }
          ].map((p, i) => (
            <div className="philosophy-card glass-card" key={i}>
              <span className="philosophy-num">{p.num}</span>
              <h3>{p.title}</h3>
              <p>{p.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="director-quote">
        <div className="quote-content">
          <span className="quote-mark">"</span>
          <blockquote>Education is not about filling a vessel, but about lighting a fire. When students truly understand a concept, they carry that knowledge forever.</blockquote>
          <span className="quote-author">— Naveen Kumar B R, Founder</span>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Learn From the Best</h2>
          <p>Experience the difference that personalized mentorship makes.</p>
          <Link to="/contact" className="btn btn-white">Book a Demo Session</Link>
        </div>
      </section>
    </div>
  )
}

export default Director
