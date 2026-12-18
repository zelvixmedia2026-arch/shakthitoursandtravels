
import { Link } from 'react-router-dom';
import { ChevronRight } from 'lucide-react';

export default function PageHero({ eyebrow, title, description }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-content">

        <span className="eyebrow">{eyebrow}</span>

        <h1>{title}</h1>

        <p>{description}</p>

        <div className="breadcrumbs">
          <Link to="/">Home</Link>
          <ChevronRight size={15} />
          <span>{eyebrow}</span>
        </div>

      </div>
    </section>
  );
}
