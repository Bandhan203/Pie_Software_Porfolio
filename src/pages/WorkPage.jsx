import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { SmoothScrollProvider } from '../context/SmoothScroll';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import HeroReveal from '../components/animations/HeroReveal';
import ParallaxImage from '../components/animations/ParallaxImage';
import StaggeredEntry from '../components/animations/StaggeredEntry';
import { usePageContent } from '../hooks/usePageContent';
import { getProjects } from '../services/api';

const WorkPage = () => {
  const { sections } = usePageContent('work');
  const [projects, setProjects] = useState([]);

  useEffect(() => {
    getProjects().then(setProjects).catch(() => {});
  }, []);

  const header = sections.header || {};

  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* WORK HERO */}
        <section className="px-12 md:px-24 pt-48 pb-24">
          <div className="max-w-[1920px] mx-auto">
            <div className="flex justify-between items-end mb-4">
              <HeroReveal key={header.title || 'hero'}>
                <h1 className="font-headline text-7xl md:text-9xl italic text-on-surface">
                  {header.title || <>Selected <span className="not-italic">Works</span></>}
                </h1>
              </HeroReveal>
              <StaggeredEntry delay={0.6}>
                <p className="font-label text-[10px] uppercase tracking-[0.3em] text-on-surface/40 pb-4">
                  Archive — MMXXIV
                </p>
              </StaggeredEntry>
            </div>
            <div className="w-full h-[1px] bg-on-surface/10 mt-8"></div>
          </div>
        </section>

        {/* MASONRY GRID */}
        <section className="px-4 pb-32">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            {projects.map((project, idx) => (
              <div
                key={project.id}
                className={`relative group overflow-hidden bg-surface-container-high cursor-pointer ${project.grid_class || ''}`}
              >
                <ParallaxImage
                  src={project.image_src || project.image_url}
                  className="w-full h-full grayscale opacity-70 group-hover:scale-105 group-hover:grayscale-0 transition-all duration-1000"
                  alt={project.title}
                  scale={1.08}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-surface/90 via-surface/0 to-transparent z-10"></div>
                <div className="absolute inset-0 bg-surface/0 group-hover:bg-surface/20 transition-colors duration-700 z-20"></div>

                {/* Project Meta */}
                <div className="absolute bottom-0 left-0 right-0 p-10 z-30">
                  <div className="flex justify-between items-end">
                    <div>
                      <p className="font-label text-[9px] tracking-[0.3em] text-primary uppercase mb-3">{project.category}</p>
                      <h2 className="font-headline text-3xl md:text-4xl text-on-surface">{project.title}</h2>
                      <p className="text-xs text-on-surface/40 mt-2 font-light max-w-xs">{project.description}</p>
                    </div>
                    <div className="opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-12 h-12 border border-primary flex items-center justify-center">
                        <span className="material-symbols-outlined text-primary text-sm">north_east</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Index Number */}
                <div className="absolute top-8 right-8 z-30">
                  <span className="font-headline text-6xl text-on-surface/10 italic">{String(idx + 1).padStart(2, '0')}</span>
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* INQUIRY CTA */}
        <section className="py-32 px-12 md:px-24 bg-surface-container-lowest text-center border-t border-on-surface/5">
          <StaggeredEntry>
            <p className="font-label text-[10px] uppercase tracking-widest text-primary mb-8">Commission a Project</p>
            <h2 className="font-headline text-5xl md:text-7xl italic mb-16 text-on-surface">
              Your estate <span className="not-italic">awaits.</span>
            </h2>
            <Link
              to="/contact"
              className="inline-block bg-primary-container text-on-primary px-16 py-6 font-label text-xs uppercase tracking-[0.3em] font-black hover:bg-primary transition-all duration-500"
            >
              Begin the Inquiry
            </Link>
          </StaggeredEntry>
        </section>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
};

export default WorkPage;
