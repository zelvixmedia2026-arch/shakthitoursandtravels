
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-top">
          <div>
            <Link to="/" className="brand footer-brand">
              <span className="brand-mark">S</span>
              <span>
                <strong>SHAKTHI</strong>
                <small>TOURS & TRAVELS</small>
              </span>
            </Link>

            <p>Every journey deserves a better experience.</p>
          </div>

          <div className="footer-links">
            <h4>EXPLORE</h4>
            <Link to="/">Home</Link>
            <Link to="/about">About Us</Link>
            <Link to="/services">Services</Link>
            <Link to="/fleet">Our Fleet</Link>
            <Link to="/contact">Contact</Link>
          </div>

          <div className="footer-links">
            <h4>CONTACT</h4>
            <span>+91 XXXXXXXXXX</span>
            <span>Business email</span>
            <span>Mangalore, Karnataka</span>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Shakthi Tours and Travels.
            All rights reserved.
          </span>

          <span>
            Designed by{' '}
            <a href="https://zelvixmedia.online"
               target="_blank"
               rel="noreferrer">
              ZELVIX MEDIA
            </a>
          </span>
        </div>

      </div>
    </footer>
  );
}
