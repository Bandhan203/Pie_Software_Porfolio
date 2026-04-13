import React from 'react';
import { Link, useLocation } from 'react-router-dom';
import { useSmoothScroll } from '../../context/SmoothScroll';

const Navbar = () => {
  const location = useLocation();
  const { lenis } = useSmoothScroll();

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'Work', path: '/work' },
    { name: 'Services', path: '/services' },
    { name: 'About', path: '/about' },
    { name: 'Contact', path: '/contact' },
  ];

  const isActive = (path) => {
    if (path === '/') return location.pathname === '/';
    return location.pathname.startsWith(path);
  };

  const handleLogoClick = () => {
    if (lenis) lenis.scrollTo(0, { duration: 1.2 });
  };

  return (
    <nav className="fixed top-0 w-full z-[100] bg-surface/80 backdrop-blur-xl flex justify-between items-center px-12 py-6 border-b border-white/5">
      <Link 
        to="/" 
        onClick={handleLogoClick}
        className="text-xl tracking-tighter font-headline italic text-on-surface hover:text-primary transition-colors duration-500"
      >
        ESTATE DIGITAL
      </Link>

      <div className="hidden md:flex items-center gap-12">
        {navLinks.map((link) => (
          <Link
            key={link.name}
            to={link.path}
            className={`text-[10px] tracking-[0.2em] uppercase font-medium transition-colors duration-500 relative pb-1
              ${isActive(link.path)
                ? 'text-primary border-b border-primary'
                : 'text-on-surface/70 hover:text-primary'
              }`}
          >
            {link.name}
          </Link>
        ))}
      </div>

      <Link
        to="/contact"
        className="bg-primary-container text-on-primary px-8 py-2 text-[10px] uppercase tracking-widest font-bold hover:bg-primary transition-all duration-300"
      >
        INQUIRY
      </Link>
    </nav>
  );
};

export default Navbar;
