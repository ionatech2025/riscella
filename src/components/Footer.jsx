import { Link } from 'react-router-dom'
import riscellaLogo from '../assets/riscella-logo.webp'
import { CONTACT, EMAILS, PHONES } from '../data'
import { Icon } from '../icons'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap footer-grid">
        <div className="footer-brand-block">
          <img className="footer-logo" src={riscellaLogo} alt="Riscella Enterprises Limited logo" />
          <div>
            <div className="footer-brand">RISCELLA ENTERPRISES LIMITED</div>
            <p>
              Driven by excellence and customer satisfaction, Riscella is your trusted
              partner in laboratory solutions: analytical reagents, lab instruments,
              glassware, plasticware and safety equipment.
            </p>
          </div>
        </div>

        <nav className="footer-col" aria-label="Quick links">
          <h4>Quick links</h4>
          <Link to="/about">About us</Link>
          <Link to="/products">Our products</Link>
          <Link to="/contact">Contact us</Link>
          <Link to="/products#catalogue-downloads">Catalogue downloads</Link>
        </nav>

        <div className="footer-col footer-contacts">
          <h4>Quick contacts</h4>
          <div className="footer-contact-row">
            <span className="footer-contact-icon"><Icon name="phone" size={16} /></span>
            <span className="footer-contact-list">
              {PHONES.map((phone) => (
                <a key={phone} href={`tel:${phone.replace(/\s/g, '')}`}>{phone}</a>
              ))}
            </span>
          </div>
          <a className="footer-contact-row" href="https://wa.me/256705728194" target="_blank" rel="noreferrer">
            <span className="footer-contact-icon"><Icon name="whatsapp" size={16} /></span>
            <span>WhatsApp</span>
          </a>
          <div className="footer-contact-row">
            <span className="footer-contact-icon"><Icon name="mail" size={16} /></span>
            <span className="footer-contact-list">
              {EMAILS.map((email) => (
                <a key={email.address} href={`mailto:${email.address}`}>{email.address}</a>
              ))}
            </span>
          </div>
          <div className="footer-contact-row">
            <span className="footer-contact-icon"><Icon name="pin" size={16} /></span>
            <span>{CONTACT.address}</span>
          </div>
          <div className="footer-contact-row">
            <span className="footer-contact-icon"><Icon name="clock" size={16} /></span>
            <span>Working hours: {CONTACT.hours}</span>
          </div>
        </div>
      </div>

      <div className="wrap footer-bottom">
        <p>© {new Date().getFullYear()} Riscella Enterprises Limited. All Rights Reserved.</p>
      </div>
    </footer>
  )
}