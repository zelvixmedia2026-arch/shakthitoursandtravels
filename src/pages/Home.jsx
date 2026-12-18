
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, MapPin } from 'lucide-react';
import SectionHeading from '../components/SectionHeading';
import ServiceCards from '../components/ServiceCards';
import FleetCards from '../components/FleetCards';
import CTA from '../components/CTA';

export default function Home() {
  return (
    <>
      <section className="hero">
        <div className="hero-overlay" />

        <div className="container hero-content">
          <span className="eyebrow">
            SHAKTHI TOURS & TRAVELS · MANGALORE
          </span>

          <h1>
            Every journey.<br />
            A better <span>experience.</span>
          </h1>

          <p>
            Discover convenient travel solutions for your journeys.
            Let's make every mile count.
          </p>

          <div className="hero-actions">
            <Link to="/contact" className="button button-orange">
              Plan Your Journey <ArrowUpRight />
            </Link>

            <Link to="/services" className="button button-outline">
              Explore Services <ArrowRight />
            </Link>
          </div>

          <div className="hero-bottom">
            <span><MapPin size={16} /> Mangalore, Karnataka</span>
            <span>TRAVEL WITH CONFIDENCE</span>
          </div>
        </div>
      </section>

      <section className="intro-section">
        <div className="container intro-grid">
          <div>
            <span className="eyebrow">WELCOME TO SHAKTHI</span>
            <h2>
              Moving people.<br />
              <span>Connecting journeys.</span>
            </h2>
          </div>

          <div className="intro-copy">
            <p>
              At Shakthi Tours and Travels, we believe every journey
              deserves thoughtful planning and a comfortable
              travel experience.
            </p>

            <p>
              Whether you are planning a city journey or travelling
              beyond Mangalore, get in touch with us to discuss
              your travel requirements.
            </p>

            <Link to="/about" className="text-link">
              Discover Our Story <ArrowUpRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section dark-section">
        <div className="container">
          <SectionHeading
            eyebrow="WHAT WE OFFER"
            title="Travel solutions for every journey."
            description="Explore our travel services and find the right arrangement for your next trip."
          />

          <ServiceCards />

          <div className="section-link">
            <Link to="/services" className="button button-outline">
              View All Services <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionHeading
            eyebrow="OUR FLEET"
            title="Ready for the road."
            description="Explore our available travel vehicles."
          />

          <FleetCards />

          <div className="section-link">
            <Link to="/fleet" className="button button-dark">
              Explore Fleet <ArrowRight />
            </Link>
          </div>
        </div>
      </section>

      <CTA />
    </>
  );
}
