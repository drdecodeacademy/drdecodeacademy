import React, { useState, useEffect } from 'react'
import './Contact.css'

function Contact() {
  useEffect(() => { window.scrollTo(0, 0) }, [])

  const [formData, setFormData] = useState({
    name: '', phone: '', class: '', board: '', message: ''
  })

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const text = `Hi! I'm interested in Dr. Decode Academy.%0A%0AName: ${formData.name}%0APhone: ${formData.phone}%0AClass: ${formData.class}%0ABoard: ${formData.board}%0AMessage: ${formData.message}`
    window.open(`https://wa.me/917349381455?text=${text}`, '_blank')
  }

  return (
    <div className="page-wrapper">
      <section className="page-hero">
        <div className="page-hero-content">
          <span className="page-tag">Get In Touch</span>
          <h1>Start Your <span className="highlight">Journey</span></h1>
          <p>Ready to transform your academic future? Reach out to us today!</p>
        </div>
      </section>

      <section className="section contact-section">
        <div className="contact-grid">
          <div className="contact-info">
            <h2>Let's Connect</h2>
            <div className="info-items">
              <div className="info-item">
                <span>📍</span>
                <p>Opp. RTO Office, Ullal, SMV Railway Layout, Bengaluru 560110</p>
              </div>
              <div className="info-item">
                <span>📞</span>
                <a href="tel:+917349381455">+91 73493 81455</a>
              </div>
              <div className="info-item">
                <span>✉️</span>
                <a href="mailto:drdecodeacademy@gmail.com">drdecodeacademy@gmail.com</a>
              </div>
              <div className="info-item">
                <span>🕐</span>
                <p>Mon - Sat: 9:00 AM - 8:00 PM</p>
              </div>
            </div>
            <a href="https://wa.me/917349381455?text=Hi! I want to know more about Dr. Decode Academy." target="_blank" rel="noopener noreferrer" className="whatsapp-link">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
              Chat on WhatsApp
            </a>
          </div>

          <form className="contact-form white-card" onSubmit={handleSubmit}>
            <h3>Send us a Message</h3>
            <div className="form-row">
              <input type="text" name="name" placeholder="Your Name" value={formData.name} onChange={handleChange} required />
              <input type="tel" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required />
            </div>
            <div className="form-row">
              <select name="class" value={formData.class} onChange={handleChange} required>
                <option value="">Select Class</option>
                <option value="Class 8">Class 8</option>
                <option value="Class 9">Class 9</option>
                <option value="Class 10">Class 10</option>
              </select>
              <select name="board" value={formData.board} onChange={handleChange} required>
                <option value="">Select Board</option>
                <option value="CBSE">CBSE</option>
                <option value="State Board">State Board</option>
                <option value="ICSE">ICSE</option>
              </select>
            </div>
            <textarea name="message" placeholder="Your Message" rows="4" value={formData.message} onChange={handleChange}></textarea>
            <button type="submit" className="submit-btn">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347z"/></svg>
              Send via WhatsApp
            </button>
          </form>
        </div>
      </section>

      {/* Map Section */}
      <section className="section map-section">
        <div className="section-header">
          <span className="section-tag">Find Us</span>
          <h2 className="section-title">Our <span className="highlight">Location</span></h2>
        </div>
        <div className="map-container">
          <iframe 
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3888.9!2d77.54!3d12.89!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTLCsDUzJzI0LjAiTiA3N8KwMzInMjQuMCJF!5e0!3m2!1sen!2sin!4v1"
            width="100%" 
            height="400" 
            style={{border: 0, borderRadius: '20px'}} 
            allowFullScreen="" 
            loading="lazy" 
            referrerPolicy="no-referrer-when-downgrade"
            title="Dr. Decode Academy Location"
          ></iframe>
        </div>
        <div className="map-cta">
          <a href="https://maps.google.com/?q=Dr+Decode+Academy+Opp+RTO+Office+Ullal+Bengaluru+560110" target="_blank" rel="noopener noreferrer" className="btn btn-primary">
            Open in Google Maps →
          </a>
        </div>
      </section>

      <section className="cta-section">
        <div className="cta-content">
          <h2>Visit Our Academy</h2>
          <p>Come see our learning environment in person!</p>
          <a href="https://wa.me/917349381455?text=Hi! I want to visit Dr. Decode Academy." target="_blank" rel="noopener noreferrer" className="btn btn-white">Schedule a Visit</a>
        </div>
      </section>
    </div>
  )
}

export default Contact
