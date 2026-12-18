
import PageHero from '../components/PageHero';
import SectionHeading from '../components/SectionHeading';
import ServiceCards from '../components/ServiceCards';
import CTA from '../components/CTA';

export default function Services() {
  return (
    <>
      <PageHero
        eyebrow="OUR SERVICES"
        title={<>Travel made<br /><span>convenient.</span></>}
        description="Explore travel arrangements for different journeys and requirements."
      />

      <section className="section">
        <div className="container">

          <SectionHeading
            eyebrow="OUR OFFERINGS"
            title="One destination for your travel needs."
            description="Get in touch with our team to discuss the arrangements available for your journey."
          />

          <ServiceCards />

        </div>
      </section>

      <CTA />
    </>
  );
}
