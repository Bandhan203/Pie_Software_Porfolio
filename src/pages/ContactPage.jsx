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
import { getOfficeLocations, getProjectNatureOptions, submitContact } from '../services/api';

const ContactPage = () => {
  const { settings, socialLinks } = useSiteData();
  const { sections } = usePageContent('contact');
  const [offices, setOffices] = useState([]);
  const [projectNatures, setProjectNatures] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({
    full_name: '', company: '', email: '', phone: '', budget: '', project_type: '', message: '',
  });

  useEffect(() => {
    getOfficeLocations().then(setOffices).catch(() => {});
    getProjectNatureOptions().then(setProjectNatures).catch(() => {});
  }, []);

  const hero = sections.hero || {};

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    try {
      await submitContact(form);
      setSubmitted(true);
      setForm({ full_name: '', company: '', email: '', phone: '', budget: '', project_type: '', message: '' });
    } catch {
      // silently handle
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* HERO — ASYMMETRIC LAYOUT */}
        <section className="px-12 md:px-24 pt-48 mb-32">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-end">
            <div>
              <span className="font-label text-xs text-primary mb-6 block uppercase tracking-[0.3em]">{hero.label || 'Direct Connection'}</span>
              <HeroReveal key={hero.title || 'hero'}>
                <h1 className="text-6xl md:text-8xl font-headline leading-tight tracking-tighter text-on-surface">
                  {hero.title || <>Start the <br /><span className="italic font-light">Inquiry</span></>}
                </h1>
              </HeroReveal>
            </div>
            <div className="pb-4">
              <StaggeredEntry delay={0.6}>
                <p className="text-on-surface-variant font-body text-lg max-w-md leading-relaxed">
                  {hero.description || 'We transform architectural vision into digital reality. Every project begins with a conversation about space, intent, and precision.'}
                </p>
              </StaggeredEntry>
            </div>
          </div>
        </section>

        {/* MAIN INTERACTION — FORM + OFFICE LOCATIONS */}
        <section className="bg-surface-container-lowest py-32 px-12 md:px-24">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">

            {/* LEFT — OFFICE LOCATIONS */}
            <div className="lg:col-span-4 space-y-20">
              <div>
                <span className="font-label text-[10px] text-primary/60 mb-8 block uppercase tracking-widest">Regional Studios</span>
                <div className="space-y-12">
                  {offices.map((office) => (
                    <div key={office.id}>
                      <h3 className="font-headline text-3xl mb-4 italic text-on-surface">{office.city}</h3>
                      <p className="text-on-surface-variant font-body text-sm leading-loose whitespace-pre-line">
                        {office.address_line1}{office.address_line2 ? `\n${office.address_line2}` : ''}
                      </p>
                      {office.phone && <p className="text-primary text-[10px] tracking-widest uppercase mt-4">{office.phone}</p>}
                      {office.email && <a className="text-primary text-[10px] tracking-widest uppercase mt-2 inline-block" href={`mailto:${office.email}`}>{office.email}</a>}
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
                {submitted ? (
                  <div className="text-center py-32">
                    <span className="material-symbols-outlined text-primary text-5xl mb-8">check_circle</span>
                    <h3 className="font-headline text-4xl italic text-on-surface mb-4">Inquiry Received</h3>
                    <p className="text-on-surface-variant font-light">We will respond within 24 hours.</p>
                  </div>
                ) : (
                  <form className="space-y-16" onSubmit={handleSubmit}>
                    {/* Name + Company row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-3">
                        <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Full Name</label>
                        <input name="full_name" value={form.full_name} onChange={handleChange} type="text" required
                          className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none text-lg"
                          placeholder="Julian Vane" />
                      </div>
                      <div className="space-y-3">
                        <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Company</label>
                        <input name="company" value={form.company} onChange={handleChange} type="text"
                          className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none text-lg"
                          placeholder="Meridian Group" />
                      </div>
                    </div>

                    {/* Email + Phone row */}
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
                      <div className="space-y-3">
                        <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Email Address</label>
                        <input name="email" value={form.email} onChange={handleChange} type="email" required
                          className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none text-lg"
                          placeholder="studio@domain.com" />
                      </div>
                      <div className="space-y-3">
                        <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Phone Number</label>
                        <input name="phone" value={form.phone} onChange={handleChange} type="tel"
                          className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none text-lg"
                          placeholder="+44 20 XXXX XXXX" />
                      </div>
                    </div>

                    {/* Budget */}
                    <div className="space-y-3">
                      <label className="font-label text-[10px] tracking-[0.25em] text-on-surface-variant uppercase">Estimated Budget</label>
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 pt-2">
                        {['£10k–£30k', '£30k–£75k', '£75k–£150k', '£150k+'].map((budget) => (
                          <label key={budget} className="group cursor-pointer">
                            <input type="radio" name="budget" value={budget} checked={form.budget === budget} onChange={handleChange} className="sr-only peer" />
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
                        {(projectNatures.length > 0
                          ? projectNatures.map((pn) => pn.label)
                          : ['Web Application', 'Mobile App', 'UI/UX Design', 'SaaS Product', 'Branding', 'Strategy']
                        ).map((type) => (
                          <label key={type} className="group cursor-pointer">
                            <input type="radio" name="project_type" value={type} checked={form.project_type === type} onChange={handleChange} className="sr-only peer" />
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
                      <textarea name="message" value={form.message} onChange={handleChange}
                        className="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary transition-colors text-on-surface outline-none resize-none text-lg"
                        rows="5" placeholder="Describe the digital estate you wish to commission..."></textarea>
                    </div>

                    <div className="flex flex-col md:flex-row items-start gap-8 pt-4">
                      <button type="submit" disabled={submitting}
                        className="bg-primary text-on-primary px-16 py-6 font-label text-xs tracking-[0.3em] uppercase font-black hover:bg-primary-container transition-all duration-500 w-full md:w-auto disabled:opacity-50">
                        {submitting ? 'SENDING...' : 'SEND INQUIRY'}
                      </button>
                      <p className="text-[10px] text-on-surface/30 font-light leading-relaxed self-center">
                        We respond to all inquiries within 24 hours.<br />All communications are strictly confidential.
                      </p>
                    </div>
                  </form>
                )}
              </StaggeredEntry>
            </div>
          </div>
        </section>

        {/* CORRESPONDENCE STRIP */}
        <section className="py-24 px-12 md:px-24 border-y border-on-surface/5">
          <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div>
              <p className="font-label text-[10px] uppercase tracking-widest text-primary mb-2">Correspondence</p>
              <a href={`mailto:${settings?.email || 'studio@estatedigital.com'}`} className="font-headline text-2xl md:text-3xl hover:text-primary transition-colors duration-500">
                {settings?.email || 'studio@estatedigital.com'}
              </a>
            </div>
            <div className="flex gap-8">
              {(socialLinks.length > 0
                ? socialLinks.map((s) => ({ name: s.name, url: s.url }))
                : [{ name: 'Instagram', url: '#' }, { name: 'LinkedIn', url: '#' }, { name: 'Twitter', url: '#' }]
              ).map((s) => (
                <a key={s.name} href={s.url} className="text-[10px] uppercase tracking-widest text-on-surface/40 hover:text-primary transition-colors">{s.name}</a>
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
