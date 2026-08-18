import { useState, type CSSProperties } from 'react'
import PageIntro from '../../components/PageIntro'
import Reveal from '../../components/Reveal'
import { OFFERS } from '../../data/mockData'
import './Offers.css'

function OfferCard({ offer }: { offer: (typeof OFFERS)[number] }) {
  const [copied, setCopied] = useState(false)

  const copyCode = async () => {
    try {
      await navigator.clipboard.writeText(offer.code)
    } catch {
      // clipboard API unavailable — still show the confirmation, code is on screen either way
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 1800)
  }

  return (
    <div className="offer-card" style={{ '--offer-color': offer.color } as CSSProperties}>
      <div className="offer-ribbon">{offer.discount}</div>
      <h3>{offer.title}</h3>
      <p>{offer.copy}</p>
      <button type="button" className="offer-code" onClick={copyCode}>
        <span>{copied ? 'Copied!' : offer.code}</span>
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none">
          {copied ? (
            <path d="M20 6L9 17l-5-5" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
          ) : (
            <>
              <rect x="9" y="9" width="12" height="12" rx="2" stroke="currentColor" strokeWidth="1.8" />
              <path d="M5 15V5a2 2 0 012-2h10" stroke="currentColor" strokeWidth="1.8" />
            </>
          )}
        </svg>
      </button>
    </div>
  )
}

export default function Offers() {
  return (
    <div className="offers-page">
      <PageIntro
        eyebrow="Offers & Deals"
        title={
          <>
            Save on the way
            <br />
            <span style={{ color: 'var(--primary)' }}>there.</span>
          </>
        }
        copy="Stackable codes, automatic group pricing, and first-ride discounts — grab one before you book."
      />

      <Reveal as="section" className="container offer-grid" stagger={0.12} y={40}>
        {OFFERS.map((o) => (
          <OfferCard offer={o} key={o.code} />
        ))}
      </Reveal>

      <Reveal as="section" className="container offer-banner" y={30}>
        <div className="offer-banner-copy">
          <span className="section-eyebrow">Loyalty</span>
          <h2 className="section-heading">Earn miles every trip, redeem them on the next one.</h2>
          <p>Every booking earns Roadly Miles automatically — no extra sign-up, no expiration on active accounts.</p>
        </div>
        <div className="offer-banner-stats">
          <div>
            <span>1 mile</span>
            <small>per $1 spent</small>
          </div>
          <div>
            <span>500 miles</span>
            <small>= $10 credit</small>
          </div>
        </div>
      </Reveal>
    </div>
  )
}
