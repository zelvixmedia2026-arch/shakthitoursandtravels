
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CTA() {
  return (
    <section className="cta-section">
      <div className="container cta-inner">
        <div>
          <span className="eyebrow">LET'S PLAN YOUR JOURNEY</span>
          <h2>Your next journey<br />starts with us.</h2>
        </div>

        <Link to="/contact" className="button button-light">
          Contact Us <ArrowUpRight />
        </Link>
      </div>
    </section>
  );
}
