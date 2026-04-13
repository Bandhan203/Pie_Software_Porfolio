import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SmoothScrollProvider } from '../context/SmoothScroll';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import HeroReveal from '../components/animations/HeroReveal';
import ParallaxImage from '../components/animations/ParallaxImage';
import StaggeredEntry from '../components/animations/StaggeredEntry';
import { usePageContent } from '../hooks/usePageContent';
import { getServices, getProcessSteps } from '../services/api';

const ServicesPage = () => {
  const { sections } = usePageContent('services');
  const [services, setServices] = useState([]);
  const [processSteps, setProcessSteps] = useState([]);

  useEffect(() => {
    getServices().then(setServices).catch(() => {});
    getProcessSteps().then(setProcessSteps).catch(() => {});
  }, []);

  const hero = sections.hero || {};
  const method = sections.method || {};
  const cta = sections.cta || {};

  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* SERVICES HERO */}
        <section className="relative min-h-[819px] flex items-end px-12 pb-24 pt-48 bg-surface-container-lowest overflow-hidden">
          <div className="absolute inset-0 opacity-20 z-0">
            <ParallaxImage
              src={hero.image_src || hero.image_url || 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop'}
              className="w-full h-full grayscale"
              alt="Architectural skyscraper twilight"
            />
          </div>
          <div className="relative z-10 max-w-5xl">
            <p className="font-label uppercase tracking-[0.2em] text-primary mb-6 font-bold text-xs">{hero.label || 'The Digital Estate'}</p>
            <HeroReveal key={hero.title || 'hero'}>
              <h1 className="font-headline text-7xl md:text-9xl leading-[1.1] mb-12 text-on-surface">
                {hero.title || <>Architectural <br /><i className="font-serif italic">Excellence</i> in Code.</>}
              </h1>
            </HeroReveal>
            <p className="font-body text-on-surface/60 max-w-2xl leading-relaxed font-light text-lg">
              {hero.description || "We don't build websites. We curate digital environments that command attention and preserve prestige."}
            </p>
          </div>
        </section>

        {/* DYNAMIC SERVICE SECTIONS */}
        {services.map((svc, idx) => {
          const isEven = idx % 2 === 0;
          const hasImage = svc.image_src || svc.image_url;
          const hasFeatures = svc.features && svc.features.length > 0;

          return (
            <section key={svc.id} className={`py-[160px] px-12 md:px-24 ${!isEven ? 'bg-surface-container-lowest' : ''}`}>
              <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
                {/* Image on left for odd */}
                {!isEven && hasImage && (
                  <div className="md:col-span-6 h-[500px] order-2 md:order-1 overflow-hidden relative">
                    <ParallaxImage
                      src={svc.image_src || svc.image_url}
                      className="w-full h-full grayscale opacity-60"
                      alt={svc.title}
                    />
                  </div>
                )}
                <div className={`${!isEven && hasImage ? 'md:col-span-1 order-1 md:order-2' : 'md:col-span-1'}`}>
                  <span className="font-headline text-6xl text-primary font-bold opacity-40">{svc.number}</span>
                </div>
                <div className={`${hasImage ? 'md:col-span-5' : 'md:col-span-5'} ${!isEven && hasImage ? 'order-3' : ''}`}>
                  <h2 className="font-headline text-5xl mb-8 text-on-surface">{svc.title}</h2>
                  <p className="font-body text-on-surface/70 leading-loose mb-12 font-light text-lg">
                    {svc.description}
                  </p>
                  {hasFeatures && (
                    <StaggeredEntry className="space-y-6" stagger={0.1}>
                      {svc.features.map((feat) => (
                        <div key={feat.id} className="flex items-center space-x-4 border-b border-outline-variant/30 pb-4">
                          <span className="material-symbols-outlined text-primary">{feat.icon_name}</span>
                          <span className="font-label uppercase tracking-widest text-xs">{feat.label}</span>
                        </div>
                      ))}
                    </StaggeredEntry>
                  )}
                </div>
                {/* Image on right for even */}
                {isEven && hasImage && (
                  <div className="md:col-span-6 h-[500px] overflow-hidden relative">
                    <ParallaxImage
                      src={svc.image_src || svc.image_url}
                      className="w-full h-full grayscale opacity-60"
                      alt={svc.title}
                    />
                  </div>
                )}
              </div>
            </section>
          );
        })}

        {/* THE METHOD */}
        <section className="py-[160px] px-12 md:px-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-32">
              <span className="font-label uppercase tracking-[0.2em] text-primary font-bold text-xs">{method.label || 'The Process'}</span>
              <h2 className="font-headline text-6xl mt-4 italic text-on-surface">{method.title || <>The <span className="not-italic">Method</span></>}</h2>
            </div>
            <div className="relative">
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-outline-variant/30 -translate-y-1/2 hidden md:block z-0"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                {processSteps.map((step) => (
                  <div key={step.id} className="bg-surface p-8 border border-outline-variant/20 md:border-none flex flex-col items-center text-center group">
                    <div className="w-12 h-12 bg-surface border border-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform z-10">
                      <span className="material-symbols-outlined text-primary">{step.icon_name}</span>
                    </div>
                    <h3 className="font-label uppercase tracking-widest font-bold mb-4 text-xs">{step.title}</h3>
                    <p className="text-xs text-on-surface/50 leading-relaxed font-light">{step.description}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-48 bg-surface-container-lowest text-center px-12">
          <h2 className="font-headline text-5xl md:text-7xl mb-12 text-on-surface">{cta.title || <>Build your <i className="italic">Legacy</i></>}</h2>
          <p className="font-body text-on-surface/60 max-w-xl mx-auto mb-16 font-light text-lg">
            {cta.description || 'Connect with our architects to begin the curation of your digital presence.'}
          </p>
          <Link
            to={cta.cta_link || '/contact'}
            className="inline-block bg-primary text-on-primary px-16 py-6 font-label uppercase tracking-[0.3em] font-black hover:bg-primary-container transition-colors text-xs"
          >
            {cta.cta_text || 'Start a Project'}
          </Link>
        </section>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
};

export default ServicesPage;
