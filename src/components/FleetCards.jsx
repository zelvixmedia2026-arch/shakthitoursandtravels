
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const vehicles = [
  {
    name: 'Vehicle One',
    type: 'Comfortable Travel',
    image: 'https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=1000'
  },
  {
    name: 'Vehicle Two',
    type: 'Premium Travel',
    image: 'https://images.unsplash.com/photo-1549317661-bd32c8ce0db2?w=1000'
  }
];

export default function FleetCards() {
  return (
    <div className="fleet-grid">
      {vehicles.map((vehicle, index) => (
        <article className="fleet-card" key={vehicle.name}>
          <div className="fleet-image">
            <img src={vehicle.image} alt={vehicle.name} />
            <span className="fleet-number">0{index + 1}</span>
          </div>

          <div className="fleet-info">
            <div>
              <h3>{vehicle.name}</h3>
              <p>{vehicle.type}</p>
            </div>

            <Link
              to="/contact"
              className="round-arrow"
              aria-label="Enquire about vehicle"
            >
              <ArrowUpRight />
            </Link>
          </div>
        </article>
      ))}
    </div>
  );
}
