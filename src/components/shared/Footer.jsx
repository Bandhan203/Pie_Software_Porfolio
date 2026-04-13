import React from 'react';
import { Link } from 'react-router-dom';

const Footer = () => {
  const footerLinks = {
    Navigate: [
      { label: 'Home', path: '/' },
      { label: 'About', path: '/about' },
      { label: 'Services', path: '/services' },
      { label: 'Work', path: '/work' },
      { label: 'Contact', path: '/contact' },
    ],
    Connect: [
      { label: 'Instagram', path: '#' },
      { label: 'LinkedIn', path: '#' },
      { label: 'Twitter / X', path: '#' },
    ],
    Legal: [
      { label: 'Privacy Policy', path: '#' },
      { label: 'Terms of Service', path: '#' },
      { label: 'Careers', path: '#' },
    ],
  };

  return (
    <footer className="bg-surface-container-lowest border-t border-on-surface/10">
      <div className="max-w-[1920px] mx-auto px-12 md:px-24 py-32">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-24 items-start mb-24">
          {/* Brand */}
          <div className="md:col-span-4 space-y-8">
            <p className="text-2xl font-headline italic text-primary tracking-tighter">ESTATE DIGITAL</p>
            <p className="text-sm font-light text-on-surface-variant leading-relaxed max-w-xs">
              Building the structural integrity of the web for world-class brands and visionaries.
            </p>
            <a
              href="mailto:studio@estatedigital.com"
              className="text-lg font-headline hover:text-primary transition-colors duration-500 block"
            >
              studio@estatedigital.com
            </a>
          </div>

          {/* Links */}
          {Object.entries(footerLinks).map(([category, links]) => (
            <div key={category} className="md:col-span-2 flex flex-col space-y-5">
              <h5 className="text-[10px] uppercase tracking-widest text-primary mb-2">{category}</h5>
              {links.map((link) =>
                link.path.startsWith('/') && !link.path.startsWith('/#') ? (
                  <Link
                    key={link.label}
                    to={link.path}
                    className="text-on-surface/50 text-sm hover:text-primary hover:underline underline-offset-4 decoration-primary transition-all"
                  >
                    {link.label}
                  </Link>
                ) : (
                  <a
                    key={link.label}
                    href={link.path}
                    className="text-on-surface/50 text-sm hover:text-primary hover:underline underline-offset-4 decoration-primary transition-all"
                  >
                    {link.label}
                  </a>
                )
              )}
            </div>
          ))}

          {/* Geometric Icons */}
          <div className="md:col-span-2 flex flex-col justify-end items-end h-full space-y-4 pt-8">
            <span className="material-symbols-outlined text-on-surface/20 text-3xl">circle</span>
            <span className="material-symbols-outlined text-on-surface/20 text-3xl">square</span>
            <span className="material-symbols-outlined text-on-surface/20 text-3xl">change_history</span>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="w-full h-[1px] bg-on-surface/10 mb-12"></div>
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-[10px] tracking-widest text-on-surface/30 uppercase">
            © 2024 Estate Digital. Architectural Precision.
          </p>
          <p className="text-[10px] tracking-widest text-on-surface/30 uppercase">
            All Rights Reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
