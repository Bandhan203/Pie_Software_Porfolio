import React from 'react';
import { Link } from 'react-router-dom';
import { SmoothScrollProvider } from '../context/SmoothScroll';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import HeroReveal from '../components/animations/HeroReveal';
import ParallaxImage from '../components/animations/ParallaxImage';
import StaggeredEntry from '../components/animations/StaggeredEntry';

const ServicesPage = () => {
  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* SERVICES HERO */}
        <section className="relative min-h-[819px] flex items-end px-12 pb-24 pt-48 bg-surface-container-lowest overflow-hidden">
          <div className="absolute inset-0 opacity-20 z-0">
            <ParallaxImage
              src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop"
              className="w-full h-full grayscale"
              alt="Architectural skyscraper twilight"
            />
          </div>
          <div className="relative z-10 max-w-5xl">
            <p className="font-label uppercase tracking-[0.2em] text-primary mb-6 font-bold text-xs">The Digital Estate</p>
            <HeroReveal>
              <h1 className="font-headline text-7xl md:text-9xl leading-[1.1] mb-12 text-on-surface">
                Architectural <br /><i className="font-serif italic">Excellence</i> in Code.
              </h1>
            </HeroReveal>
            <p className="font-body text-on-surface/60 max-w-2xl leading-relaxed font-light text-lg">
              We don't build websites. We curate digital environments that command attention and preserve prestige. Every pixel is a foundation stone; every line of code is a structural beam.
            </p>
          </div>
        </section>

        {/* SERVICE 01 — WEB DEVELOPMENT */}
        <section className="py-[160px] px-12 md:px-24">
          <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-1">
              <span className="font-headline text-6xl text-primary font-bold opacity-40">01</span>
            </div>
            <div className="md:col-span-5">
              <h2 className="font-headline text-5xl mb-8 text-on-surface">Web <i className="italic">Development</i></h2>
              <p className="font-body text-on-surface/70 leading-loose mb-12 font-light text-lg">
                High-performance digital facades engineered for speed and sensory impact. We utilize bleeding-edge frameworks to deliver seamless, immersive experiences that scale alongside your ambition.
              </p>
              <StaggeredEntry className="space-y-6" stagger={0.1}>
                <div className="flex items-center space-x-4 border-b border-outline-variant/30 pb-4">
                  <span className="material-symbols-outlined text-primary">terminal</span>
                  <span className="font-label uppercase tracking-widest text-xs">Next.js & React Architectures</span>
                </div>
                <div className="flex items-center space-x-4 border-b border-outline-variant/30 pb-4">
                  <span className="material-symbols-outlined text-primary">speed</span>
                  <span className="font-label uppercase tracking-widest text-xs">Core Web Vital Optimization</span>
                </div>
                <div className="flex items-center space-x-4 border-b border-outline-variant/30 pb-4">
                  <span className="material-symbols-outlined text-primary">lock</span>
                  <span className="font-label uppercase tracking-widest text-xs">Enterprise Security Standards</span>
                </div>
              </StaggeredEntry>
            </div>
            <div className="md:col-span-6 h-[500px] overflow-hidden relative">
              <ParallaxImage
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlZ1Z-M4KO2IgFNVDgO4VOdgUrn0sH0WQhkK00U2hqPXE9l_U8bBqz52VNv0ImyfQS9WJZ8GJQe7Z5D1g67wDolL40b8o6tR7fIhCZQO2dZSomqbGgevhGvoKtiRkOD-XKce1kwK39u9lZ0-qAozARdVVnBQKXzlHprvYobv5lUt-v8QwV9FrhDCjA46KABqt98T3buEl_hSwNMUIsx7lUAQ5F17GbMgpduSOHvcEZ0hD2TJBIc6Gy7qAWuTHUM_2W31N6Hl4K1TYg"
                className="w-full h-full grayscale opacity-60"
                alt="Data center server detail"
              />
            </div>
          </div>
        </section>

        {/* SERVICE 02 — MOBILE APPS */}
        <section className="bg-surface-container-lowest py-[160px] px-12 md:px-24">
          <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-6 h-[500px] order-2 md:order-1 overflow-hidden relative">
              <ParallaxImage
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBew5sh-NMbWSOAocHgVQrlrm2C_vAm6QDnybc9Y-iDKTXIVE82UsnosKlEJIRBGyvJnfgjv913iglEg7-7fl_lBEzffo40YWTIkLR8N9dVIb5P2ApJVDU-siLoPEqUqumNo-bCKEsIrHCqga-qlozagfo8ACnwFW5XAxrnenpb3gBsmHg4yMUsjfL-xVrKjYV6MZPzmsMUpc9tKykFxobNxEJEIgYDLeCYis13w_FUABQJP7Sxk13g9JUg1-OuO3SmYq8U8EY1Qxhh"
                className="w-full h-full grayscale opacity-60"
                alt="Luxury mobile interface"
              />
            </div>
            <div className="md:col-span-1 order-1 md:order-2">
              <span className="font-headline text-6xl text-primary font-bold opacity-40">02</span>
            </div>
            <div className="md:col-span-5 order-3">
              <h2 className="font-headline text-5xl mb-8 text-on-surface">Mobile <i className="italic">Apps</i></h2>
              <p className="font-body text-on-surface/70 leading-loose mb-12 font-light text-lg">
                Native and cross-platform applications designed for the palm of the hand. We focus on tactile responsiveness and intuitive gestures to create an extension of the user's lifestyle.
              </p>
              <div className="bg-surface-container p-8 border border-white/5">
                <h4 className="font-label uppercase tracking-widest text-primary mb-2 text-xs">iOS & Android</h4>
                <p className="text-sm text-on-surface/50 italic">Unified luxury across all ecosystems.</p>
              </div>
              <div className="mt-8 bg-surface-container p-8 border border-white/5">
                <h4 className="font-label uppercase tracking-widest text-primary mb-2 text-xs">React Native & Flutter</h4>
                <p className="text-sm text-on-surface/50 italic">One codebase, infinite reach.</p>
              </div>
            </div>
          </div>
        </section>

        {/* SERVICE 03 — UI/UX DESIGN */}
        <section className="py-[160px] px-12 md:px-24">
          <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div className="md:col-span-1">
              <span className="font-headline text-6xl text-primary font-bold opacity-40">03</span>
            </div>
            <div className="md:col-span-11 grid md:grid-cols-2 gap-24">
              <div>
                <h2 className="font-headline text-5xl mb-8 text-on-surface">UI/UX <i className="italic">Design</i></h2>
                <p className="font-body text-on-surface/70 leading-loose font-light text-lg">
                  We design with the precision of an architect. Every interaction is mapped, every shadow is calculated, and every font is chosen to convey a specific emotional resonance.
                </p>
              </div>
              <div className="grid grid-cols-2 gap-8">
                {[
                  { icon: 'grid_view', label: 'Bento Grid Systems' },
                  { icon: 'auto_awesome', label: 'Micro-Interactions' },
                  { icon: 'palette', label: 'Design Systems' },
                  { icon: 'devices', label: 'Responsive Design' },
                ].map((item) => (
                  <div key={item.label} className="aspect-square border border-outline-variant/20 flex flex-col items-center justify-center p-8 hover:bg-surface-bright transition-all group">
                    <span className="material-symbols-outlined text-4xl mb-4 text-primary group-hover:scale-110 transition-transform">{item.icon}</span>
                    <span className="font-label uppercase tracking-widest text-[10px] text-center">{item.label}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* SERVICE 04 — SAAS */}
        <section className="bg-surface-container-lowest py-[160px] px-12 md:px-24">
          <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 items-center">
            <div className="md:col-span-1">
              <span className="font-headline text-6xl text-primary font-bold opacity-40">04</span>
            </div>
            <div className="md:col-span-5">
              <h2 className="font-headline text-5xl mb-8 text-on-surface">SaaS <i className="italic">Products</i></h2>
              <p className="font-body text-on-surface/70 leading-loose font-light text-lg">
                Scalable software-as-a-service solutions designed for global utility and architectural longevity. We build your revenue engine with the elegance of a bespoke instrument.
              </p>
            </div>
            <div className="md:col-span-6 h-[400px] overflow-hidden relative">
              <ParallaxImage
                src="https://images.unsplash.com/photo-1551434678-e076c223a692?q=80&w=2070&auto=format&fit=crop"
                className="w-full h-full grayscale opacity-40"
                alt="SaaS dashboard concept"
              />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="font-label uppercase tracking-widest text-primary text-xs mb-4">Subscription Architecture</p>
                  <p className="font-headline text-4xl italic text-on-surface">Scale. Retain. Grow.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* THE METHOD */}
        <section className="py-[160px] px-12 md:px-24">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-32">
              <span className="font-label uppercase tracking-[0.2em] text-primary font-bold text-xs">The Process</span>
              <h2 className="font-headline text-6xl mt-4 italic text-on-surface">The <span className="not-italic">Method</span></h2>
            </div>
            <div className="relative">
              <div className="absolute top-1/2 left-0 w-full h-[1px] bg-outline-variant/30 -translate-y-1/2 hidden md:block z-0"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12 relative z-10">
                {[
                  { icon: 'search', title: 'Discovery', desc: 'Excavating the core vision and market positioning of your brand.' },
                  { icon: 'architecture', title: 'Blueprint', desc: 'Structural mapping and interaction design of the digital space.' },
                  { icon: 'precision_manufacturing', title: 'Construction', desc: 'High-fidelity development with architectural precision.' },
                  { icon: 'verified', title: 'Delivery', desc: 'Handover and continuous stewardship of the digital asset.' },
                ].map((step) => (
                  <div key={step.title} className="bg-surface p-8 border border-outline-variant/20 md:border-none flex flex-col items-center text-center group">
                    <div className="w-12 h-12 bg-surface border border-primary flex items-center justify-center mb-8 group-hover:scale-110 transition-transform z-10">
                      <span className="material-symbols-outlined text-primary">{step.icon}</span>
                    </div>
                    <h3 className="font-label uppercase tracking-widest font-bold mb-4 text-xs">{step.title}</h3>
                    <p className="text-xs text-on-surface/50 leading-relaxed font-light">{step.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-48 bg-surface-container-lowest text-center px-12">
          <h2 className="font-headline text-5xl md:text-7xl mb-12 text-on-surface">Build your <i className="italic">Legacy</i></h2>
          <p className="font-body text-on-surface/60 max-w-xl mx-auto mb-16 font-light text-lg">
            Connect with our architects to begin the curation of your digital presence.
          </p>
          <Link
            to="/contact"
            className="inline-block bg-primary text-on-primary px-16 py-6 font-label uppercase tracking-[0.3em] font-black hover:bg-primary-container transition-colors text-xs"
          >
            Start a Project
          </Link>
        </section>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
};

export default ServicesPage;
