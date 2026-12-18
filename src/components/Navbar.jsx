
import { useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import { Menu, X, ArrowUpRight } from 'lucide-react';

export default function Navbar() {
  const [open, setOpen] = useState(false);

  const links = [
    ['Home', '/'],
    ['About', '/about'],
    ['Services', '/services'],
    ['Fleet', '/fleet'],
    ['Contact', '/contact']
  ];

  return (
    <header className="navbar">
      <div className="container nav-inner">

        <Link to="/" className="brand" onClick={() => setOpen(false)}>
          <span className="brand-mark">S</span>
          <span>
            <strong>SHAKTHI</strong>
            <small>TOURS & TRAVELS</small>
          </span>
        </Link>

        <nav className={open ? 'nav-links active' : 'nav-links'}>
          {links.map(([name, path]) => (
            <NavLink
              key={path}
              to={path}
              end={path === '/'}
              onClick={() => setOpen(false)}
            >
              {name}
            </NavLink>
          ))}

          <Link
            to="/contact"
            className="nav-cta"
            onClick={() => setOpen(false)}
          >
            Get In Touch <ArrowUpRight size={17} />
          </Link>
        </nav>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
}
