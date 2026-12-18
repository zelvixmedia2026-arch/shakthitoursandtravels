
import {
  CarFront,
  Plane,
  Navigation,
  Users,
  ArrowUpRight
} from 'lucide-react';
import { Link } from 'react-router-dom';

const services = [
  {
    icon: CarFront,
    title: 'Local Travel',
    text: 'Convenient transportation for journeys around Mangalore.'
  },
  {
    icon: Plane,
    title: 'Airport Transfers',
    text: 'Plan convenient airport pickup and drop-off journeys.'
  },
  {
    icon: Navigation,
    title: 'Outstation Trips',
    text: 'Explore destinations beyond the city with planned journeys.'
  },
  {
    icon: Users,
    title: 'Group Travel',
    text: 'Travel arrangements for families and groups.'
  }
];

export default function ServiceCards() {
  return (
    <div className="service-grid">
      {services.map((service, index) => {
        const Icon = service.icon;

        return (
          <article className="service-card" key={service.title}>
            <div className="service-icon">
              <Icon />
            </div>

            <span className="card-number">
              0{index + 1}
            </span>

            <h3>{service.title}</h3>
            <p>{service.text}</p>

            <Link to="/contact" className="text-link">
              Enquire Now <ArrowUpRight size={17} />
            </Link>
          </article>
        );
      })}
    </div>
  );
}
