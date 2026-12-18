
import { ShieldCheck, CarFront, Navigation } from 'lucide-react';
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import CTA from '../components/CTA';

export default function About() {
  return (
    <>
      <PageHero
        eyebrow="ABOUT US"
        title={<>Travel with<br /><span>purpose.</span></>}
        description="Get to know Shakthi Tours and Travels, Mangalore."
      />

      <section className="section">
        <div className="container about-grid">

          <div className="about-image">
            <img
              src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1000"
              alt="Scenic travel destination"
            />
            <div className="image-label">
              EXPLORE MORE. TRAVEL BETTER.
            </div>
          </div>

          <div className="about-content">
            <SectionHeading
              eyebrow="OUR STORY"
              title="A journey begins with the right travel partner."
            />

            <p>
              Shakthi Tours and Travels is based in Mangalore,
              Karnataka. We aim to make travel arrangements
              straightforward and convenient for our customers.
            </p>

            <p>
              Our focus is on understanding your travel needs
              and helping you plan journeys that suit your
              requirements.
            </p>

            <div className="value-list">
              <div>
                <ShieldCheck />
                Customer-focused approach
              </div>
              <div>
                <CarFront />
                Travel convenience
              </div>
              <div>
                <Navigation />
                Thoughtful journey planning
              </div>
            </div>
          </div>

        </div>
      </section>

      <CTA />
    </>
  );
}
