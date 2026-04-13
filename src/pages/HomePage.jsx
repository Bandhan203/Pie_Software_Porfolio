import React from 'react';
import { Link } from 'react-router-dom';
import { SmoothScrollProvider } from '../context/SmoothScroll';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import HeroReveal from '../components/animations/HeroReveal';
import ParallaxImage from '../components/animations/ParallaxImage';
import StaggeredEntry from '../components/animations/StaggeredEntry';

const services = [
  { num: '01', title: 'Web Development', desc: 'Architecting high-performance web ecosystems with unmatched stability and aesthetic precision.' },
  { num: '02', title: 'Mobile Apps', desc: 'Fluid mobile experiences that extend your brand\'s digital estate into the palms of your users.' },
  { num: '03', title: 'UI/UX Design', desc: 'Minimalist design systems that prioritize cognitive ease and emotional resonance.' },
  { num: '04', title: 'SaaS Products', desc: 'Scalable software solutions designed for global utility and architectural longevity.' },
];

const projects = [
  {
    id: '01', title: 'The Meridian Vault', category: 'Fintech Ecosystem',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBg8Lu747UsxGzAPc8xV2_Rqn0xbTsjMpSf3y7TVDbbSgzkBEImKoVIR3jWqGqMehJwuI0t8xvKM6sBCTlsetCYbygA1jOrmuknF1EcZx54m5jOJpX0c8UdZZhCi3-gsAjasR9Ge5dF9A5d5EhcHQNaHAWJmOpcniLrOqGBqTWijd8dLxjpglFGjldwbu-9W3cmna6c6NqPvoRzVHgzPqz23Icb7VggMk4vVpML1z87kwqZWZrCyv8c5yflZRlJEiC9k9iM3pnfBjmd'
  },
  {
    id: '02', title: 'Aether Concierge', category: 'Luxury Hospitality',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvhNESPTvKdRgJpNfaHQGEohmNzQNoKK75AFmNbPbdyZA-9T0NU9AHDvcP2LcXkjdKWiXbLc6HSmRIpueqjM6pxTATbjBCazNBWli1f2fbYFfY3OT__HyCN49TiBERPoveBAV6IEJAO5WfipMOEDaqX_X_VuE5mlMyfPctl-taVjpKLdJvRzYkhKZbgLYT1LsKzudlUir5Xd12QDbBea34LiHWmcGtFXuQG0FISDBJZBwSqiQRDuz61bt0AVlYffxhBq6XZ0nOGNm5'
  },
];

const HomePage = () => {
  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* HERO SECTION */}
        <header className="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden bg-surface-container-lowest">
          <div className="absolute inset-0 z-0">
            <ParallaxImage
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK2WT9vnjIPJ5zGWQ5LJe90TmvvaF76LUoUydtuXowwn5pbJNVlqm4uPSenrpDqffeHNAQz3xaGC06QyVCdaC4ypwCGmmhh-hhA4FQ0Ygk35Nyw32Hbcu-azeigYBpClAC3fkP00x63F8DUrHOk7Z-vzMcadmsTiejOZTHKzD8yrfh0Op7pS4T4ADJGgXaJ-cUgy1ydkTyCO6PZbvRm-OCQOPKmSu46y1y2jUt8XpVuPj2pM51St0Br3JSQ13oV8gbdlcAr-kdF5cQ"
              className="w-full h-full opacity-40 grayscale"
              alt="Cinematic brutalist interior"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-surface/20 via-surface/60 to-surface"></div>
          </div>

          <div className="relative z-10 space-y-8 max-w-5xl">
            <p className="font-label text-[10px] tracking-[0.4em] text-primary uppercase">Crafting Digital Excellence</p>
            <HeroReveal>
              <h1 className="font-headline text-7xl md:text-9xl tracking-tighter text-on-surface">
                ESTATE <span className="italic font-light">DIGITAL</span>
              </h1>
            </HeroReveal>
            <div className="w-24 h-[1px] bg-primary mx-auto opacity-50"></div>
            <Link
              to="/contact"
              className="inline-block px-12 py-4 border border-outline text-primary font-label text-[10px] tracking-[0.2em] hover:bg-primary hover:text-on-primary transition-all duration-500"
            >
              INQUIRE NOW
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
              Building the <span className="not-italic text-primary">Digital Estates</span> of Tomorrow.
            </h2>
            <div className="space-y-8">
              <p className="font-body text-lg leading-relaxed text-on-surface-variant font-light">
                We approach software development not as a service, but as craftsmanship. Our philosophy is rooted in the precision of high-end architecture—where every line of code serves a structural purpose and every pixel contributes to a grander narrative.
              </p>
              <p className="font-body text-lg leading-relaxed text-on-surface-variant font-light">
                At ESTATE DIGITAL, we curate bespoke digital experiences for brands that demand authority and permanence. We don't just build apps; we engineer legacies.
              </p>
              <Link to="/about" className="font-label text-xs tracking-[0.2em] text-primary underline underline-offset-8 hover:text-on-surface transition-colors uppercase inline-block">
                The Monograph
              </Link>
            </div>
          </div>
        </section>

        {/* SERVICES TEASER */}
        <section className="py-[150px] px-12 md:px-24 bg-surface-container-lowest">
          <div className="max-w-[1920px] mx-auto">
            <div className="mb-24">
              <p className="font-label text-xs tracking-[0.3em] text-primary mb-4 uppercase">Core Competencies</p>
              <div className="w-4/5 h-[1px] bg-on-surface/20"></div>
            </div>
            <div className="grid grid-cols-1 gap-0">
              {services.map((svc) => (
                <Link
                  key={svc.num}
                  to="/services"
                  className="group border-b border-outline-variant/20 py-16 flex flex-col md:flex-row justify-between items-center transition-all duration-500 hover:px-8"
                >
                  <div className="flex items-center gap-12">
                    <span className="font-headline text-4xl text-primary/40 italic">{svc.num}</span>
                    <h3 className="font-headline text-4xl md:text-5xl text-on-surface">{svc.title}</h3>
                  </div>
                  <p className="max-w-md font-body text-on-surface-variant/70 text-right hidden md:block">{svc.desc}</p>
                  <span className="material-symbols-outlined text-primary-container group-hover:translate-x-4 transition-transform">arrow_forward</span>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* PORTFOLIO TEASER */}
        <section className="py-[150px] bg-surface">
          <div className="px-12 md:px-24 mb-16">
            <h2 className="font-headline text-6xl text-on-surface">Selected <span className="italic font-light">Works</span></h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-1 px-4">
            {projects.map((p) => (
              <Link key={p.id} to="/work" className="relative group h-[700px] overflow-hidden bg-surface-container-high block">
                <img
                  className="w-full h-full object-cover opacity-60 group-hover:scale-110 transition-transform duration-1000 grayscale"
                  src={p.img}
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
            <Link to="/work" className="font-label text-xs tracking-[0.3em] text-primary uppercase border-b border-primary/40 hover:border-primary pb-1 transition-all">
              View Full Archive
            </Link>
          </div>
        </section>

        {/* PROCESS / BLUEPRINT */}
        <section className="py-[150px] px-12 md:px-24 bg-surface-container-low">
          <div className="max-w-[1920px] mx-auto">
            <div className="text-center mb-32">
              <p className="font-label text-xs tracking-[0.3em] text-primary mb-4 uppercase">Our Methodology</p>
              <h2 className="font-headline text-5xl text-on-surface">The Blueprint</h2>
            </div>
            <div className="relative">
              <div className="absolute top-4 left-0 w-full h-[1px] bg-outline-variant/30"></div>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-12">
                {[
                  { step: '01. Discovery', desc: 'Defining the digital landscape and aligning architectural goals with brand vision.' },
                  { step: '02. Design', desc: 'Crafting the visual language and structural framework of the digital experience.' },
                  { step: '03. Build', desc: 'Meticulous software engineering using premium modern technologies.' },
                  { step: '04. Launch', desc: 'The final revealing of your digital estate to the global audience.' },
                ].map(({ step, desc }) => (
                  <div key={step} className="relative pt-12">
                    <div className="absolute top-3.5 left-0 w-2 h-2 rounded-full bg-primary ring-4 ring-surface"></div>
                    <span className="font-headline text-xl italic text-primary block mb-4">{step}</span>
                    <p className="font-body text-sm text-on-surface-variant leading-relaxed">{desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* TESTIMONIAL */}
        <section className="py-[150px] px-12 md:px-24 bg-surface text-center">
          <div className="max-w-4xl mx-auto space-y-12">
            <StaggeredEntry>
              <span className="material-symbols-outlined text-primary text-5xl">format_quote</span>
              <blockquote className="font-headline text-4xl md:text-5xl italic leading-tight text-on-surface">
                "ESTATE DIGITAL transformed our vision into a functional masterpiece. Their attention to detail is more akin to luxury tailoring than software development."
              </blockquote>
              <div className="mt-12">
                <p className="font-label text-xs tracking-[0.2em] text-primary uppercase">Julian Vane</p>
                <p className="font-body text-[10px] text-on-surface-variant/60 uppercase mt-2">Founder, Meridian Group</p>
              </div>
            </StaggeredEntry>
          </div>
        </section>

        {/* CONTACT TEASER */}
        <section className="py-[150px] px-12 md:px-24 bg-surface" id="contact">
          <div className="max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-2 gap-32">
            <div className="space-y-12">
              <h2 className="font-headline text-6xl text-on-surface">Start the <span className="italic font-light text-primary">Inquiry</span>.</h2>
              <p className="font-body text-xl text-on-surface-variant leading-relaxed">
                For those seeking to establish a lasting digital presence, our studio is ready to translate your vision into architectural reality.
              </p>
              <div className="space-y-8 pt-12">
                <div>
                  <p className="font-label text-[10px] tracking-[0.2em] text-primary uppercase mb-2">Office</p>
                  <p className="font-headline text-lg text-on-surface">12 Bruton St, London W1J 6QA</p>
                </div>
                <div>
                  <p className="font-label text-[10px] tracking-[0.2em] text-primary uppercase mb-2">Correspondence</p>
                  <p className="font-headline text-lg text-on-surface">studio@estatedigital.com</p>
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
