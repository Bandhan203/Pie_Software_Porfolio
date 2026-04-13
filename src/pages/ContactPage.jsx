import React from 'react';
import { Link } from 'react-router-dom';
import { SmoothScrollProvider } from '../context/SmoothScroll';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import HeroReveal from '../components/animations/HeroReveal';
import ParallaxImage from '../components/animations/ParallaxImage';
import StaggeredEntry from '../components/animations/StaggeredEntry';

const offices = [
  {
    city: 'London',
    address: 'Bruton Place, Mayfair\nW1J 6BY, United Kingdom',
    phone: '+44 20 7946 0391',
  },
  {
    city: 'New York',
    address: '432 Park Avenue, Suite 4100\nNew York, NY 10022',
    phone: '+1 (212) 555 0182',
  },
  {
    city: 'Singapore',
    address: '1 Raffles Place, #20-61\nOne Raffles Place, 048616',
    phone: '+65 6212 1000',
  },
];

const ContactPage = () => {
  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* HERO — ASYMMETRIC LAYOUT */}
        <section className="px-12 md:px-24 pt-48 mb-32">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-end">
            <div>
              <span className="font-label text-xs text-primary mb-6 block uppercase tracking-[0.3em]">Direct Connection</span>
              <HeroReveal>
                <h1 className="text-6xl md:text-8xl font-headline leading-tight tracking-tighter text-on-surface">
                  Start the <br />
                  <span className="italic font-light">Inquiry</span>
                </h1>
              </HeroReveal>
            </div>
            <div className="pb-4">
              <StaggeredEntry delay={0.6}>
                <p className="text-on-surface-variant font-body text-lg max-w-md leading-relaxed">
                  We transform architectural vision into digital reality. Every project begins with a conversation about space, intent, and precision.
                </p>
              </StaggeredEntry>
            </div>
          </div>
        </section>

        {/* MAIN INTERACTION — FORM + OFFICE LOCATIONS */}
        <section className="bg-surface-container-lowest py-32 px-12 md:px-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">

            {/* LEFT — OFFICE LOCATIONS (Asymmetric) */}
            <div className="lg:col-span-4 space-y-20">
              <div>
                <span className="font-label text-[10px] text-primary/60 mb-8 block uppercase tracking-widest">Regional Studios</span>
                <div className="space-y-12">
                  {offices.map((office) => (
                    <div key={office.city}>
                      <h3 className="font-headline text-3xl mb-4 italic text-on-surface">{office.city}</h3>
                      <p className="text-on-surface-variant font-body text-sm leading-loose whitespace-pre-line">
                        {office.address}
                      </p>
                      <p className="text-primary text-[10px] tracking-widest uppercase mt-4">{office.phone}</p>
                    </div>
                  ))}
                </div>
              </div>

              {/* Cinematic Image */}
              <div className="h-[400px] overflow-hidden relative">
                <ParallaxImage
                  src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj6ffRAmuFvtIRre20WLrx997-hqR0CgbJq7nLeBnolEltaW79fyYjpc0yRBlNzfsmP5bCD7YKve6KEjKvwYPdal170nqXhft5TscTx7vBsGNu5jfUtCau-gBdbDwOFD-5OM5FewVA_jozgiTtvvDo0rdAVxYbsfnJHBcQijFfu2X8r98JYtvQj2gHjgLdpeympgW77zJOQY3gCNcdnzAng8tS1wrfJXkSqCPJbfqdU2DRjKN3mnzSA7d1hc0J_x8MK7UtG6Zbgoda"
                  className="w-full h-full grayscale opacity-50"
                  alt="Architectural luxury space"
                />
              </div>
            </div>

            {/* RIGHT — FULL INQUIRY FORM */}
            <div className="lg:col-span-8">
              <StaggeredEntry>
                <form className="space-y-16">
                  {/* Name + Company row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-3">
                      <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Full Name</label>
                      <input
                        type="text"
                        className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none text-lg"
                        placeholder="Julian Vane"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Company</label>
                      <input
                        type="text"
                        className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none text-lg"
                        placeholder="Meridian Group"
                      />
                    </div>
                  </div>

                  {/* Email + Phone row */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                    <div className="space-y-3">
                      <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Email Address</label>
                      <input
                        type="email"
                        className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none text-lg"
                        placeholder="studio@domain.com"
                      />
                    </div>
                    <div className="space-y-3">
                      <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Phone Number</label>
                      <input
                        type="tel"
                        className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none text-lg"
                        placeholder="+44 20 XXXX XXXX"
                      />
                    </div>
                  </div>

                  {/* Budget */}
                  <div className="space-y-3">
                    <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Estimated Budget</label>
                    <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                      {['£10k–£30k', '£30k–£75k', '£75k–£150k', '£150k+'].map((budget) => (
                        <label key={budget} className="group cursor-pointer">
                          <input type="radio" name="budget" value={budget} className="sr-only peer" />
                          <div className="border border-outline-variant/40 peer-checked:border-primary peer-checked:bg-primary/10 py-3 px-4 text-center transition-all duration-300 hover:border-primary/50">
                            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface/50 peer-checked:text-primary group-hover:text-on-surface/80 transition-colors">{budget}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Project Type */}
                  <div className="space-y-3">
                    <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Project Type</label>
                    <div className="grid grid-cols-2 md:grid-cols-3 gap-4 pt-2">
                      {['Web Application', 'Mobile App', 'UI/UX Design', 'SaaS Product', 'Branding', 'Strategy'].map((type) => (
                        <label key={type} className="group cursor-pointer">
                          <input type="checkbox" name="type" value={type} className="sr-only peer" />
                          <div className="border border-outline-variant/40 peer-checked:border-primary peer-checked:bg-primary/10 py-3 px-4 text-center transition-all duration-300 hover:border-primary/50">
                            <span className="font-label text-[10px] uppercase tracking-widest text-on-surface/50 transition-colors">{type}</span>
                          </div>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div className="space-y-3">
                    <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Project Brief</label>
                    <textarea
                      className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none resize-none text-lg"
                      rows="5"
                      placeholder="Describe the digital estate you wish to commission..."
                    ></textarea>
                  </div>

                  <div className="flex flex-col md:flex-row items-start gap-8 pt-4">
                    <button
                      type="submit"
                      className="bg-primary text-on-primary px-16 py-6 font-label text-xs tracking-[0.3em] uppercase font-black hover:bg-primary-container transition-all duration-500 w-full md:w-auto"
                    >
                      SEND INQUIRY
                    </button>
                    <p className="text-[10px] text-on-surface/30 font-light leading-relaxed self-center">
                      We respond to all inquiries within 24 hours.<br />All communications are strictly confidential.
                    </p>
                  </div>
                </form>
              </StaggeredEntry>
            </div>
          </div>
        </section>

        {/* CORRESPONDENCE STRIP */}
        <section className="py-24 px-12 md:px-24 border-y border-on-surface/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <p className="font-label text-[10px] uppercase tracking-widest text-primary mb-2">Correspondence</p>
              <a href="mailto:studio@estatedigital.com" className="font-headline text-2xl md:text-3xl hover:text-primary transition-colors duration-500">
                studio@estatedigital.com
              </a>
            </div>
            <div className="flex gap-8">
              {['Instagram', 'LinkedIn', 'Twitter'].map((s) => (
                <a key={s} href="#" className="text-[10px] uppercase tracking-widest text-on-surface/40 hover:text-primary transition-colors">{s}</a>
              ))}
            </div>
          </div>
        </section>

        <Footer />
      </div>
    </SmoothScrollProvider>
  );
};

export default ContactPage;
