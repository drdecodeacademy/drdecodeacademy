import React, { useEffect } from 'react'
import { Link } from 'react-router-dom'
import './Reviews.css'

function Reviews() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const reviews = [
    { name: 'Ananya Sharma', class: 'Class 10, CBSE', score: '98%', text: 'Dr. Decode Academy transformed my understanding of Physics. The concepts are now crystal clear!', init: 'A' },
    { name: 'Rahul Krishnan', class: 'Class 9, State', score: '95%', text: 'The structured approach helped me build a strong foundation. Best decision for my education.', init: 'R' },
    { name: 'Priya Nair', class: 'Class 10, CBSE', score: '96%', text: 'Mathematics became my favorite subject after joining here. Amazing teaching methods!', init: 'P' },
    { name: 'Aditya Sharma', class: 'Class 10, ICSE', score: '94%', text: 'Instead of memorizing, I learned to understand. The mock tests prepared me perfectly.', init: 'A' },
    { name: 'Meera Patel', class: 'Parent', score: '92%', text: 'My daughter now looks forward to her classes. The teachers make every topic interesting!', init: 'M' },
    { name: 'Karthik Menon', class: 'Class 10, State', score: '97%', text: 'From 75% in Class 9 to 97% in boards - this transformation was only possible here.', init: 'K' }
  ]

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="page-tag">Testimonials</span>
          <h1>Student <span className="highlight">Success Stories</span></h1>
          <p>Hear from students and parents who experienced the Dr. Decode difference.</p>
        </div>
      </section>

      <section className="section reviews-section">
        <div className="reviews-stats">
          {[{ n: '500+', l: 'Students' }, { n: '95%', l: 'Above 90%' }, { n: '100+', l: 'Toppers' }, { n: '4.9★', l: 'Rating' }].map((s, i) => (
            <div className="stat-item" key={i}><span className="stat-num">{s.n}</span><span className="stat-label">{s.l}</span></div>
          ))}
        </div>
        <div className="reviews-grid">
          {reviews.map((r, i) => (
            <div className="review-card white-card" key={i}>
              <div className="review-header">
                <div className="review-avatar">{r.init}</div>
                <div><h4>{r.name}</h4><span>{r.class}</span></div>
                <div className="review-score">{r.score}</div>
              </div>
              <p>"{r.text}"</p>
              <div className="review-stars">★★★★★</div>
            </div>
          ))}
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Ready to Write Your Success Story?</h2>
          <p>Join the community of achievers at Dr. Decode Academy.</p>
          <Link to="/contact" className="btn btn-white">Get Started Today</Link>
        </div>
      </section>
    </div>
  )
}

export default Reviews
