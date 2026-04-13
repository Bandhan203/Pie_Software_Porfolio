import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SmoothScrollProvider } from '../context/SmoothScroll';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import HeroReveal from '../components/animations/HeroReveal';
import ParallaxImage from '../components/animations/ParallaxImage';
import StaggeredEntry from '../components/animations/StaggeredEntry';
import { usePageContent } from '../hooks/usePageContent';
import { getTeamMembers, getEstatePrinciples } from '../services/api';

const AboutPage = () => {
  const { sections } = usePageContent('about');
  const [architects, setArchitects] = useState([]);
  const [principles, setPrinciples] = useState([]);

  useEffect(() => {
    getTeamMembers().then(setArchitects).catch(() => {});
    getEstatePrinciples().then(setPrinciples).catch(() => {});
  }, []);

  const hero = sections.hero || {};
  const cinematicImage = sections.cinematic_image || {};
  const vision = sections.vision || {};
  const estate = sections.estate || {};
  const architectsSection = sections.architects || {};
  const cta = sections.cta || {};

  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* PHILOSOPHY HERO */}
        <section className="px-12 md:px-24 pt-48 pb-[200px]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
              <div className="md:col-span-8">
                <span className="font-label uppercase tracking-[0.4em] text-primary mb-8 block text-[12px]">{hero.label || 'Philosophy'}</span>
                <HeroReveal key={hero.title || 'hero'}>
                  <h1 className="text-6xl md:text-9xl font-headline italic leading-[0.9] text-on-surface">
                    {hero.title || <>The Digital <br /><span className="not-italic">Estate.</span></>}
                  </h1>
                </HeroReveal>
              </div>
              <div className="md:col-span-4 pb-4">
                <StaggeredEntry delay={0.8}>
                  <p className="text-lg text-on-surface-variant font-light leading-relaxed">
                    {hero.description || "Crafting virtual environments that command the same reverence as physical architecture. We don't build websites; we design legacies."}
                  </p>
                </StaggeredEntry>
              </div>
            </div>
          </div>
        </section>

        {/* CINEMATIC IMAGE */}
        <section className="w-full h-[819px] relative mb-[200px] overflow-hidden">
          <ParallaxImage
            src={cinematicImage.image_src || cinematicImage.image_url || ''}
            className="w-full h-full"
            alt="Brutalist architectural detail"
          />
          <div className="absolute inset-0 bg-surface/20 z-10"></div>
        </section>

        {/* THE VISION */}
        <section className="px-12 md:px-24 mb-[200px]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
            <div className="md:sticky md:top-40">
              <h2 className="text-5xl font-headline italic leading-tight mb-8 text-on-surface">
                The <span className="not-italic text-primary">Vision</span>
              </h2>
              <p className="font-label uppercase tracking-[0.2em] text-on-surface/50 text-[10px]">{vision.label || 'Founded MMXXIV — Estate Digital'}</p>
            </div>
            <div className="space-y-12">
              <StaggeredEntry stagger={0.3}>
                <p className="text-2xl font-light leading-relaxed text-on-surface-variant">
                  {vision.description || 'Our approach is rooted in the belief that digital space is the new prime real estate. Every pixel is a brick, every interaction a hallway.'}
                </p>
                <p className="text-lg text-on-surface/70 leading-[1.8] font-light">
                  {vision.content_text || 'We reject the ephemeral nature of the modern web. Instead, we look to the masters of stone and light—Scarpa, Zumthor, and Mies—to inform our digital constructs. Our work is characterized by quiet confidence, intentional asymmetry, and a rigorous adherence to the grid.'}
                </p>
                <div className="pt-8">
                  <a className="text-primary uppercase tracking-[0.2em] text-[12px] font-bold border-b border-primary/30 hover:border-primary transition-all inline-block pb-1" href={vision.cta_link || '#'}>
                    {vision.cta_text || 'Read our manifesto'}
                  </a>
                </div>
              </StaggeredEntry>
            </div>
          </div>
        </section>

        {/* THE ESTATE — TONAL SHIFT */}
        <section className="bg-surface-container-lowest py-32 px-12 md:px-24 mb-[200px]">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12">
            <div className="md:col-span-5 order-2 md:order-1">
              <ParallaxImage
                src={estate.image_src || estate.image_url || ''}
                className="w-full aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Studio interior"
              />
            </div>
            <div className="md:col-span-7 flex flex-col justify-center md:pl-24 order-1 md:order-2">
              <h2 className="text-5xl font-headline mb-12 italic text-on-surface">{estate.title || <>The <span className="not-italic">Estate</span></>}</h2>
              <StaggeredEntry className="space-y-8" stagger={0.2}>
                {principles.map((item) => (
                  <div key={item.id} className="border-l border-primary/30 pl-8">
                    <h4 className="font-label uppercase tracking-[0.2em] text-primary mb-2 text-[10px]">{item.label}</h4>
                    <p className="text-on-surface-variant leading-relaxed text-sm font-light">{item.description}</p>
                  </div>
                ))}
              </StaggeredEntry>
            </div>
          </div>
        </section>

        {/* THE ARCHITECTS */}
        <section className="px-12 md:px-24 mb-[200px]">
          <div className="max-w-7xl mx-auto">
            <div className="flex justify-between items-baseline mb-24">
              <h2 className="text-6xl font-headline italic text-on-surface">{architectsSection.title || <>The <span className="not-italic">Architects</span></>}</h2>
              <span className="font-label uppercase tracking-[0.2em] text-on-surface/40 text-[10px]">{architectsSection.label || 'The Collective'}</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {architects.map((member) => (
                <div key={member.id} className="group">
                  <div className="mb-8 overflow-hidden aspect-[4/5] bg-surface-container-low">
                    <ParallaxImage
                      src={member.image_src || member.image_url}
                      className="w-full h-full grayscale brightness-90 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000"
                      alt={member.name}
                      scale={1.1}
                    />
                  </div>
                  <h3 className="text-xl font-headline mb-2 italic text-on-surface">{member.name}</h3>
                  <p className="font-label uppercase tracking-[0.2em] text-primary mb-4 text-[9px]">{member.role}</p>
                  <p className="text-on-surface-variant leading-relaxed text-xs font-light">{member.description}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-32 bg-surface-container-high border-t border-on-surface/5">
          <div className="max-w-4xl mx-auto text-center px-12">
            <h2 className="text-4xl md:text-6xl font-headline italic mb-12 text-on-surface">
              {cta.title || <>Ready to commission <br /><span className="not-italic">your estate?</span></>}
            </h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
              <Link
                to={cta.cta_link || '/contact'}
                className="bg-primary-container text-on-primary px-12 py-5 text-[12px] uppercase tracking-[0.3em] font-black hover:bg-primary transition-all duration-500 w-full md:w-auto text-center"
              >
                {cta.cta_text || 'Start a Project'}
              </Link>
              <Link to="/work" className="text-on-surface/50 hover:text-primary transition-colors text-[10px] uppercase tracking-[0.3em] font-label">
                View Archive
              </Link>
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
};

export default AboutPage;
