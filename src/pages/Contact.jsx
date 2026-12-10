import { CONTACT, EMAILS, PHONES, PROCUREMENT_FAQ } from '../data'
import { Icon } from '../icons'
import { Link } from 'react-router-dom'
import QuoteForm from '../components/QuoteForm'
import PageHero from '../components/PageHero'
import laboratoryImg from '../assets/Laboratory.jpg'

export default function Contact() {
  const whatsappHref = `https://wa.me/256705728194?text=${encodeURIComponent('Hello Riscella Enterprises Limited, I would like to request a quote for laboratory products and supplies.')}`

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Talk to our technical desk."
        text="Send your RFQ, product requirements, preferred standards, or technical sourcing request and our team can review the details."
        action={false}
        backgroundImage={laboratoryImg}
      />

      <section className="section contact">
        <div className="wrap">
          <div className="contact-grid">
            <div className="contact-info">
              <p className="section-kicker">Riscella Enterprises Limited</p>
              <h2>Let’s discuss your laboratory supply requirements.</h2>

              <div className="contact-details">
                <div className="contact-item">
                  <Icon name="pin" />
                  <div className="contact-lines">
                    {CONTACT.addressLines.map((line) => (
                      <span key={line}>{line}</span>
                    ))}
                    <span>{CONTACT.poBox}</span>
                  </div>
                </div>

                <div className="contact-item">
                  <Icon name="mail" />
                  <div className="contact-lines">
                    {EMAILS.map((email) => (
                      <a className="contact-email" key={email.address} href={`mailto:${email.address}`}>
                        <span>{email.label}</span>
                        <span>
                          {email.address.split('@')[0]}@<wbr />
                          {email.address.split('@')[1]}
                        </span>
                      </a>
                    ))}
                  </div>
                </div>

                <div className="contact-item">
                  <Icon name="phone" />
                  <div className="contact-lines">
                    {PHONES.map((phone) => (
                      <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`}>
                        {phone}
                      </a>
                    ))}
                  </div>
                </div>
              </div>

              <div className="contact-quick-links">
                <div className="contact-quick-card whatsapp-card">
                  <span className="contact-card-tag">Fastest response</span>
                  <h3><Icon name="whatsapp" size={18} /> Chat on WhatsApp</h3>
                  <p>Reach our team directly on 0705 728194.</p>
                  <a
                    className="btn btn-whatsapp"
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                  >
                    Message on WhatsApp
                  </a>
                </div>
              </div>

              <div className="contact-actions">
                <a className="btn btn-teal" href={`mailto:${CONTACT.email}`}>
                  Email Technical Desk
                </a>
                <Link className="btn btn-ghost-dark" to="/products">
                  Browse Products
                </Link>
              </div>
            </div>

            <div className="contact-form-panel" id="rfq">
              <QuoteForm />
            </div>
          </div>
        </div>
      </section>

      <section className="section paper faq-section">
        <div className="wrap">
          <aside className="faq-panel" aria-label="Procurement and compliance FAQs">
            <p className="section-kicker">Procurement &amp; compliance</p>
            <h2 className="heading-lg">Frequently asked questions</h2>
            <div className="faq-list">
              {PROCUREMENT_FAQ.map((item) => (
                <details className="faq-item" key={item.question}>
                  <summary>{item.question}</summary>
                  <p>{item.answer}</p>
                </details>
              ))}
            </div>
          </aside>
        </div>
      </section>
    </>
  )
}
