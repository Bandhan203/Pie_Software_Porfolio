import React from 'react';
import StaggeredEntry from '../animations/StaggeredEntry';
import ParallaxImage from '../animations/ParallaxImage';
import HeroReveal from '../animations/HeroReveal';

const ContactSection = () => {
  return (
    <div id="contact" className="bg-surface">
      {/* CONTACT HERO */}
      <section className="px-12 md:px-24 pt-48 mb-32">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-end">
          <div>
            <span className="font-label text-xs text-primary mb-6 block uppercase tracking-widest">Direct Connection</span>
            <HeroReveal>
              <h1 className="text-6xl md:text-8xl font-headline leading-tight tracking-tighter text-on-surface">
                Start the <br/>
                <span className="italic">Inquiry</span>
              </h1>
            </HeroReveal>
          </div>
          <div className="pb-4">
            <StaggeredEntry delay={0.5}>
              <p className="text-on-surface-variant font-body text-lg max-w-md leading-relaxed font-light">
                We transform architectural vision into digital reality. Every project begins with a conversation about space, intent, and precision.
              </p>
            </StaggeredEntry>
          </div>
        </div>
      </section>

      {/* INTERACTION SECTION */}
      <section className="bg-surface-container-lowest py-32 px-12 md:px-24">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
          
          {/* LOCATIONS */}
          <div className="lg:col-span-4 space-y-20">
            <div>
              <span className="font-label text-xs text-primary/60 mb-8 block uppercase tracking-widest">Regional Studios</span>
              <div className="space-y-12">
                <div>
                  <h3 className="font-headline text-3xl mb-4 italic text-on-surface">London</h3>
                  <p className="text-on-surface-variant font-body text-sm leading-loose font-light">
                    Bruton Place, Mayfair<br/>
                    W1J 6NP, United Kingdom
                  </p>
                  <a className="text-primary text-xs font-label mt-4 inline-block border-b border-primary/20 pb-1 hover:border-primary transition-all uppercase tracking-widest" href="mailto:london@estatedigital.com">london@estatedigital.com</a>
                </div>
                <div>
                  <h3 className="font-headline text-3xl mb-4 italic text-on-surface">NYC</h3>
                  <p className="text-on-surface-variant font-body text-sm leading-loose font-light">
                    Crosby Street, Soho<br/>
                    NY 10012, United States
                  </p>
                  <a className="text-primary text-xs font-label mt-4 inline-block border-b border-primary/20 pb-1 hover:border-primary transition-all uppercase tracking-widest" href="mailto:nyc@estatedigital.com">nyc@estatedigital.com</a>
                </div>
              </div>
            </div>
            
            <div className="relative aspect-[4/5] w-full overflow-hidden">
              <ParallaxImage 
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBgY6QDGsyk8FS0NlMWucASDcAp3KaGPszsd2eQMqi2xntY6PwgHu1DwiY4q8CWEBtTIey5ogFU0xQfMfSfUrlRu76RzmLwxnNmkcgZuQeUT87VXqiWcjQy07afaDz83f0GlSYE3ggwojRpAo4v3dqbsh9MTHF4ar2F_RvvvhGBdMmeXOX7CgOAqHmdURbgC_RsPO4kCTSFCyoqFvDr8zYlRdkJ3tbtA2y50_D5pUI8d4Qsn8_86NHq8-aaS8Z7q4gTY5A-laMWSmYC"
                className="w-full h-full grayscale brightness-50"
                alt="Architectural studio vibe"
              />
              <div className="absolute inset-0 bg-surface/30"></div>
            </div>
          </div>

          {/* FORM */}
          <div className="lg:col-span-8 lg:pl-20">
            <form className="space-y-16" onSubmit={(e) => e.preventDefault()}>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-16">
                <div className="relative">
                  <label className="font-label text-[10px] text-primary mb-2 block uppercase tracking-widest">Name</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-surface-container-highest transition-all outline-none" placeholder="Enter your full name" type="text"/>
                </div>
                <div className="relative">
                  <label className="font-label text-[10px] text-primary mb-2 block uppercase tracking-widest">Company</label>
                  <input className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-surface-container-highest transition-all outline-none" placeholder="Firm or Agency" type="text"/>
                </div>
              </div>
              <div className="relative">
                <label className="font-label text-[10px] text-primary mb-2 block uppercase tracking-widest">Email Address</label>
                <input className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-surface-container-highest transition-all outline-none" placeholder="email@domain.com" type="email"/>
              </div>
              <div className="relative">
                <label className="font-label text-[10px] text-primary mb-2 block uppercase tracking-widest">Project Nature</label>
                <select className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface appearance-none transition-all outline-none">
                  <option className="bg-surface">Architectural Visualization</option>
                  <option className="bg-surface">Digital Experience</option>
                  <option className="bg-surface">Brand Strategy</option>
                  <option className="bg-surface">Full Service</option>
                </select>
              </div>
              <div className="relative">
                <label className="font-label text-[10px] text-primary mb-2 block uppercase tracking-widest">Message</label>
                <textarea className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-surface-container-highest resize-none transition-all outline-none" placeholder="Tell us about your digital estate..." rows={4}></textarea>
              </div>
              <div className="pt-8">
                <button className="group flex items-center justify-between w-full md:w-auto md:min-w-[300px] bg-primary-container text-on-primary py-6 px-10 rounded-none font-label uppercase tracking-[0.3em] text-[12px] font-bold hover:bg-primary transition-all duration-500">
                  Send Inquiry
                  <span className="material-symbols-outlined ml-4 group-hover:translate-x-2 transition-transform duration-300">arrow_forward</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </section>

      {/* SOCIALS */}
      <section className="bg-surface py-40 px-12 md:px-24">
        <div className="max-w-7xl mx-auto">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center border-t border-outline-variant pt-20">
            <h2 className="font-headline text-2xl italic text-on-surface/50 mb-12 md:mb-0 font-light">Find us in the <span className="text-primary not-italic">details.</span></h2>
            <div className="flex flex-wrap gap-12">
              {['Instagram', 'LinkedIn', 'Journal', 'Behance'].map(social => (
                <a key={social} className="font-label text-xs hover:text-primary transition-colors uppercase tracking-widest" href="#">{social}</a>
              ))}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default ContactSection;
