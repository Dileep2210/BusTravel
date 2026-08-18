import { useState, type FormEvent } from 'react'
import PageIntro from '../../components/PageIntro'
import Reveal from '../../components/Reveal'
import './Contact.css'

const CHANNELS = [
  { label: 'Support', value: 'help@roadly.example' },
  { label: 'Partnerships', value: 'partners@roadly.example' },
  { label: 'Press', value: 'press@roadly.example' },
]

export default function Contact() {
  const [submitted, setSubmitted] = useState(false)

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <div className="contact-page">
      <PageIntro
        eyebrow="Get In Touch"
        title={
          <>
            Questions before
            <br />
            you <span style={{ color: 'var(--primary)' }}>board?</span>
          </>
        }
        copy="Booking issues, partnership ideas, or feedback on a ride — we read every message."
      />

      <Reveal as="section" className="container contact-grid" y={30}>
        <div className="contact-info">
          <h3>Reach us directly</h3>
          <ul className="channel-list">
            {CHANNELS.map((c) => (
              <li key={c.label}>
                <span className="channel-label">{c.label}</span>
                <span className="channel-value">{c.value}</span>
              </li>
            ))}
          </ul>
          <div className="channel-note">
            <span className="section-eyebrow">Response Time</span>
            <p>Live support 24/7. Email replies typically land within a few hours.</p>
          </div>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          {submitted ? (
            <div className="form-success">
              <h3>Message sent!</h3>
              <p>Thanks for reaching out — we'll get back to you soon.</p>
            </div>
          ) : (
            <>
              <div className="form-row">
                <label>
                  Name
                  <input type="text" name="name" required placeholder="Jane Doe" />
                </label>
                <label>
                  Email
                  <input type="email" name="email" required placeholder="jane@example.com" />
                </label>
              </div>
              <label>
                Booking reference (optional)
                <input type="text" name="reference" placeholder="e.g. RD-48213" />
              </label>
              <label>
                Message
                <textarea name="message" rows={5} required placeholder="Tell us what's going on..." />
              </label>
              <button type="submit" className="btn btn-primary">
                Send Message
              </button>
            </>
          )}
        </form>
      </Reveal>
    </div>
  )
}
