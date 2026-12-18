
import { CarFront, ArrowUpRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import FleetCards from '../components/FleetCards';
import CTA from '../components/CTA';

export default function Fleet() {
  return (
    <>
      <PageHero
        eyebrow="OUR FLEET"
        title={<>The road is<br /><span>calling.</span></>}
        description="Explore our travel vehicle collection."
      />

      <section className="section">
        <div className="container">

          <SectionHeading
            eyebrow="OUR VEHICLES"
            title="Find your travel companion."
            description="Contact us for vehicle availability, seating capacity and travel arrangements."
          />

          <FleetCards />

          <div className="fleet-note">
            <CarFront size={28} />

            <div>
              <h3>Need a vehicle for your journey?</h3>
              <p>
                Contact us to discuss your requirements and availability.
              </p>
            </div>

            <Link to="/contact" className="button button-orange">
              Enquire Now <ArrowUpRight />
            </Link>
          </div>

        </div>
      </section>

      <CTA />
    </>
  );
}
