import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SmoothScrollProvider } from '../context/SmoothScroll';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import HeroReveal from '../components/animations/HeroReveal';
import ParallaxImage from '../components/animations/ParallaxImage';
import StaggeredEntry from '../components/animations/StaggeredEntry';
import { useSiteData } from '../context/SiteContext';
import { usePageContent } from '../hooks/usePageContent';
import { getServices, getProjects, getProcessSteps, getTestimonials } from '../services/api';

const HomePage = () => {
  const { settings } = useSiteData();
  const { sections } = usePageContent('home');
  const [services, setServices] = useState([]);
  const [projects, setProjects] = useState([]);
  const [processSteps, setProcessSteps] = useState([]);
  const [testimonial, setTestimonial] = useState(null);

  useEffect(() => {
    getServices().then(setServices).catch(() => {});
    getProjects(true).then(setProjects).catch(() => {});
    getProcessSteps().then(setProcessSteps).catch(() => {});
    getTestimonials(true).then((data) => setTestimonial(data[0] || null)).catch(() => {});
  }, []);

  const hero = sections.hero || {};
  const aboutTeaser = sections.about_teaser || {};
  const servicesTeaser = sections.services_teaser || {};
  const portfolioTeaser = sections.portfolio_teaser || {};
  const process = sections.process || {};
  const contactTeaser = sections.contact_teaser || {};

  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* HERO SECTION */}
        <header className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-surface-container-lowest">
          <div className="absolute inset-0 z-0">
            <ParallaxImage
              src={hero.image_src || hero.image_url || ''}
              className="w-full h-full opacity-40 grayscale"
              alt="Cinematic brutalist interior"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-surface/60 to-surface"></div>
          </div>

          <div className="relative z-10 space-y-8 max-w-5xl">
            <p className="font-label text-[10px] tracking-[0.4em] text-primary uppercase">{hero.label || 'Crafting Digital Excellence'}</p>
            <HeroReveal key={hero.title || 'hero'}>
              <h1 className="font-headline text-7xl md:text-9xl tracking-tighter text-on-surface">
                {hero.title ? hero.title.split(' ').slice(0, 1) : 'ESTATE'} <span className="italic font-light">{hero.title ? hero.title.split(' ').slice(1).join(' ') : 'DIGITAL'}</span>
              </h1>
            </HeroReveal>
            <div className="w-24 h-[1px] bg-primary mx-auto opacity-50"></div>
            <Link
              to={hero.cta_link || '/contact'}
              className="inline-block px-12 py-4 border border-outline text-primary font-label text-[10px] tracking-[0.2em] hover:bg-primary hover:text-on-primary transition-all duration-500"
            >
              {hero.cta_text || 'INQUIRE NOW'}
            </Link>
          </div>

          <div className="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
            <span className="font-label text-[8px] tracking-widest text-on-surface/40 uppercase">Scroll to explore</span>
            <div className="w-[1px] h-12 bg-outline-variant/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-primary animate-bounce"></div>
            </div>
          </div>
        </header>

        {/* ABOUT TEASER */}
        <section className="py-[150px] px-12 md:px-24 bg-surface">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-24 items-start max-w-[1920px] mx-auto">
            <h2 className="font-headline text-4xl md:text-6xl italic leading-tight text-on-surface">
              {aboutTeaser.title || <>Building the <span className="not-italic text-primary">Digital Estates</span> of Tomorrow.</>}
            </h2>
            <div className="space-y-8">
              <p className="font-body text-lg leading-relaxed text-on-surface-variant font-light">
                {aboutTeaser.description || 'We approach software development not as a service, but as craftsmanship.'}
              </p>
              {aboutTeaser.content_text && (
                <p className="font-body text-lg leading-relaxed text-on-surface-variant font-light">
                  {aboutTeaser.content_text}
                </p>
              )}
              <Link to={aboutTeaser.cta_link || '/about'} className="font-label text-xs tracking-[0.2em] text-primary underline underline-offset-8 hover:text-on-surface transition-colors uppercase inline-block">
                {aboutTeaser.cta_text || 'The Monograph'}
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICES TEASER */}
        <section className="py-[150px] px-12 md:px-24 bg-surface-container-lowest">
          <div className="max-w-[1920px] mx-auto">
            <div className="mb-24">
              <p className="font-label text-xs tracking-[0.3em] text-primary mb-4 uppercase">{servicesTeaser.label || 'Core Competencies'}</p>
              <div className="w-4/5 h-[1px] bg-on-surface/20"></div>
            </div>
            <div className="grid grid-cols-1 gap-0">
              {services.map((svc) => (
                <Link
                  key={svc.id}
                  to="/services"
                  className="group border-b border-outline-variant/20 py-16 flex flex-col md:flex-row justify-between items-center transition-all duration-500 hover:px-8"
                >
                  <div className="flex items-center gap-12">
                    <span className="font-headline text-4xl text-primary/40 italic">{svc.number}</span>
                    <h3 className="font-headline text-4xl md:text-5xl text-on-surface">{svc.title}</h3>
                  </div>
                  <p className="max-w-md font-body text-on-surface-variant/70 text-right hidden md:block">{svc.description}</p>
                  <span className="material-symbols-outlined text-primary-container group-hover:translate-x-4 transition-transform">arrow_forward</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO TEASER */}
        <section className="py-[150px] bg-surface">
          <div className="px-12 md:px-24 mb-16">
            <h2 className="font-headline text-6xl text-on-surface">{portfolioTeaser.title ? <>Selected <span className="italic font-light">Works</span></> : <>Selected <span className="italic font-light">Works</span></>}</h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 px-4">
            {projects.map((p) => (
              <Link key={p.id} to="/work" className="relative group h-[700px] overflow-hidden bg-surface-container-high block">
                <img
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000 grayscale"
                  src={p.image_src || p.image_url}
                  alt={p.title}
                />
                <div className="absolute inset-0 bg-surface/40 group-hover:bg-transparent transition-colors duration-700"></div>
                <div className="absolute bottom-12 left-12 space-y-4">
                  <p className="font-label text-[10px] tracking-[0.3em] text-primary uppercase">{p.category}</p>
                  <h3 className="font-headline text-4xl text-on-surface">{p.title}</h3>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-20">
            <Link to={portfolioTeaser.cta_link || '/work'} className="font-label text-xs tracking-[0.3em] text-primary uppercase border-b border-primary/40 hover:border-primary pb-1 transition-all">
              {portfolioTeaser.cta_text || 'View Full Archive'}
            </Link>
          </div>
        </section>

        {/* PROCESS / BLUEPRINT */}
        <section className="py-[150px] px-12 md:px-24 bg-surface-container-low">
          <div className="max-w-[1920px] mx-auto">
            <div className="text-center mb-32">
              <p className="font-label text-xs tracking-[0.3em] text-primary mb-4 uppercase">{process.label || 'Our Methodology'}</p>
              <h2 className="font-headline text-5xl text-on-surface">{process.title || 'The Blueprint'}</h2>
            </div>
            <div className="relative">
              <div className="absolute top-4 left-0 w-full h-[1px] bg-outline-variant/30"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                {processSteps.map((step, idx) => (
                  <div key={step.id} className="relative pt-12">
                    <div className="absolute top-3.5 left-0 w-2 h-2 rounded-full bg-primary ring-4 ring-surface"></div>
                    <span className="font-headline text-xl italic text-primary block mb-4">{String(idx + 1).padStart(2, '0')}. {step.title}</span>
                    <p className="font-body text-sm text-on-surface-variant leading-relaxed">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIAL */}
        {testimonial && (
          <section className="py-[150px] px-12 md:px-24 bg-surface text-center">
            <div className="max-w-4xl mx-auto space-y-12">
              <StaggeredEntry>
                <span className="material-symbols-outlined text-primary text-5xl">format_quote</span>
                <blockquote className="font-headline text-4xl md:text-5xl italic leading-tight text-on-surface">
                  "{testimonial.quote}"
                </blockquote>
                <div className="mt-12">
                  <p className="font-label text-xs tracking-[0.2em] text-primary uppercase">{testimonial.author_name}</p>
                  <p className="font-body text-[10px] text-on-surface-variant/60 uppercase mt-2">{testimonial.author_role}, {testimonial.author_company}</p>
                </div>
              </StaggeredEntry>
            </div>
          </section>
        )}

        {/* CONTACT TEASER */}
        <section className="py-[150px] px-12 md:px-24 bg-surface" id="contact">
          <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-32">
            <div className="space-y-12">
              <h2 className="font-headline text-6xl text-on-surface">{contactTeaser.title || <>Start the <span className="italic font-light text-primary">Inquiry</span>.</>}</h2>
              <p className="font-body text-xl text-on-surface-variant leading-relaxed">
                {contactTeaser.description || 'For those seeking to establish a lasting digital presence, our studio is ready to translate your vision into architectural reality.'}
              </p>
              <div className="space-y-8 pt-12">
                <div>
                  <p className="font-label text-[10px] tracking-[0.2em] text-primary uppercase mb-2">Office</p>
                  <p className="font-headline text-lg text-on-surface">12 Bruton St, London W1J 6QA</p>
                </div>
                <div>
                  <p className="font-label text-[10px] tracking-[0.2em] text-primary uppercase mb-2">Correspondence</p>
                  <p className="font-headline text-lg text-on-surface">{settings?.email || 'studio@estatedigital.com'}</p>
                </div>
              </div>
            </div>
            <form className="space-y-12">
              {[
                { label: 'Full Name', type: 'text' },
                { label: 'Email Address', type: 'email' },
              ].map(({ label, type }) => (
                <div key={label} className="space-y-2">
                  <label className="font-label text-[10px] tracking-[0.2em] text-on-surface-variant uppercase">{label}</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none" type={type} />
                </div>
              ))}
              <div className="space-y-2">
                <label className="font-label text-[10px] tracking-[0.2em] text-on-surface-variant uppercase">Project Inquiry</label>
                <textarea className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none" rows="4"></textarea>
              </div>
              <button className="w-full py-6 bg-primary-container text-on-primary font-label text-xs tracking-[0.3em] uppercase hover:bg-primary transition-all duration-500" type="submit">
                SEND INQUIRY
              </button>
            </form>
          </div>
        </section>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
};

export default HomePage;
