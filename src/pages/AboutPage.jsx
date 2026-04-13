import React from 'react';
import { Link } from 'react-router-dom';
import { SmoothScrollProvider } from '../context/SmoothScroll';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import HeroReveal from '../components/animations/HeroReveal';
import ParallaxImage from '../components/animations/ParallaxImage';
import StaggeredEntry from '../components/animations/StaggeredEntry';

const architects = [
  {
    name: 'Adrian Thorne', role: 'Principal Architect',
    desc: 'With over 15 years in high-end structural design, Adrian leads the firm\'s architectural direction.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4t9tbzL2iHznAoreS2vWUukELLm22UZgSOO9TxBLy1fOZM-KJ0LvEAP43D9etLWkdVqCk9XBeiRwlBPcy5N3lWZ0BnZ55KKS_77w_njLtTa2e1ryfRwlAplZfAW0ooMcAS2iDpqKm_Bwy_tIrAjtTatM7LgLsI4HNf3Mmuj2Yar5pdEJXLtt6Aj-pC_XMAxApsOba5yFoNF2n0SRgV1KMDcQYQi5OZJor_wsGfiI_fykImbAsD9zkn5tpFUYunV3VsbK0m0KX8vBM'
  },
  {
    name: 'Elena Voss', role: 'Director of Design',
    desc: 'Elena specializes in the intersection of minimalism and emotional UI, crafting cohesive visual languages.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxx1dVEa3EpJYFgGQ8r0gUtFDfBLVhgLLvrlh729QJbFmckN-R9TqJLH9Wswx45NdiJnl76BtcJdaqA51eFuICFXXifzkcGd4M1hJ69bz3foR5i2AwEMrfVcK3gyNd7ekPSlAhCLnR4yagBzGV9yjhnU3_2lKaVp6KhQttkXu8wJwz7r4BjK2KN0nR_NLZmW9afvEHJ9BzL0o6vVQarWeSSxgWjErliI-HdtsB95aQAdtLc30LgMiK5lDYuo0AB_2IDH73Buo7aJs5'
  },
  {
    name: 'Marcus Grey', role: 'Technical Lead',
    desc: 'Marcus bridges the gap between sculptural design and robust engineering, ensuring structural longevity.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsz3OSd-3UT-WwGDX_8mH_7ggdksUxtdZOrBmhv3iqAyxftbWZmjYLXVcVd44gfJTvfQIT2NSMTkeW6KFuSWFv9GY5ijOnxVE6vmfN28VVNLpSMnpuGPZgOb6Zfxk-Se30WUdLQEbpuxjeQWPq5CyysWyYp-OhrjUFVvgKe2PAozNvm5ArgUFr2FAEJOEOJr3LbjUIXhiMxqmAT1i_7mBpQEMkEDi6TMaDS31aNKSRRCQyECh2KQlDxTuENyT--NLECLp_QxoiuXtG'
  },
  {
    name: 'Sia Cheng', role: 'Strategy Partner',
    desc: 'Sia curates the firm\'s market positioning and ensures every digital estate serves a strategic brand purpose.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtoXXx1I66RcIXQzofTFKRXK8e9e3x8WjLrs1vO7qZZe5iwBdXFWco5KNYkMtrjBrqeWXHzpZFP3keQldLcQx7CwvAbRKupitonSK0JIoXY6bhEdHuHbtEll8zLrSUqX5YMIQnQcjomTMm91c0GyyNDwz0GpXh1skDLsNyBWHVlr9BrmUmc0FllDuMBZVoqDAbbpShzLlnFi4Nej5RR8FM-TscuhZG3X-N98MyO9GcgEbmW-9fmHlgWipYpDzI_IDJRidT_3Zp3zQ3'
  },
];

const AboutPage = () => {
  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* PHILOSOPHY HERO */}
        <section className="px-12 md:px-24 pt-48 pb-[200px]">
          <div className="max-w-7xl mx-auto">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
              <div className="md:col-span-8">
                <span className="font-label uppercase tracking-[0.4em] text-primary mb-8 block text-[12px]">Philosophy</span>
                <HeroReveal>
                  <h1 className="text-6xl md:text-9xl font-headline italic leading-[0.9] text-on-surface">
                    The Digital <br /><span className="not-italic">Estate.</span>
                  </h1>
                </HeroReveal>
              </div>
              <div className="md:col-span-4 pb-4">
                <StaggeredEntry delay={0.8}>
                  <p className="text-lg text-on-surface-variant font-light leading-relaxed">
                    Crafting virtual environments that command the same reverence as physical architecture. We don't build websites; we design legacies.
                  </p>
                </StaggeredEntry>
              </div>
            </div>
          </div>
        </section>

        {/* CINEMATIC IMAGE */}
        <section className="w-full h-[819px] relative mb-[200px] overflow-hidden">
          <ParallaxImage
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj6ffRAmuFvtIRre20WLrx997-hqR0CgbJq7nLeBnolEltaW79fyYjpc0yRBlNzfsmP5bCD7YKve6KEjKvwYPdal170nqXhft5TscTx7vBsGNu5jfUtCau-gBdbDwOFD-5OM5FewVA_jozgiTtvvDo0rdAVxYbsfnJHBcQijFfu2X8r98JYtvQj2gHjgLdpeympgW77zJOQY3gCNcdnzAng8tS1wrfJXkSqCPJbfqdU2DRjKN3mnzSA7d1hc0J_x8MK7UtG6Zbgoda"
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
              <p className="font-label uppercase tracking-[0.2em] text-on-surface/50 text-[10px]">Founded MMXXIV — Estate Digital</p>
            </div>
            <div className="space-y-12">
              <StaggeredEntry stagger={0.3}>
                <p className="text-2xl font-light leading-relaxed text-on-surface-variant">
                  Our approach is rooted in the belief that digital space is the new prime real estate. Every pixel is a brick, every interaction a hallway.
                </p>
                <p className="text-lg text-on-surface/70 leading-[1.8] font-light">
                  We reject the ephemeral nature of the modern web. Instead, we look to the masters of stone and light—Scarpa, Zumthor, and Mies—to inform our digital constructs. Our work is characterized by quiet confidence, intentional asymmetry, and a rigorous adherence to the grid.
                </p>
                <div className="pt-8">
                  <a className="text-primary uppercase tracking-[0.2em] text-[12px] font-bold border-b border-primary/30 hover:border-primary transition-all inline-block pb-1" href="#">
                    Read our manifesto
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
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuBfLrWfqOw9lIid7P8Pact9xfhipcdXSfH8VNhgjT-Ue5-6gcfU741tX2FmjmF-GiWrIKKWxMffPhDHd2Tng3wa2FmaykFQKUMeCA3VKQ_u4o40zBF8D3P5urdTOjeYeynKoVQ6x0PGcVrnk6Hu0WKhcIL5zJ8pGd7FBX0p4avAsdeIz5BCX98KTVGrhbs2ii-3QartjSktwxB-JVKXi0z-j_hVxQCuKCViLAd0tPczpWemEunSXk30qkSRYvTSJeBengFzNnzyGkjF"
                className="w-full aspect-[4/5] grayscale hover:grayscale-0 transition-all duration-1000"
                alt="Studio interior"
              />
            </div>
            <div className="md:col-span-7 flex flex-col justify-center md:pl-24 order-1 md:order-2">
              <h2 className="text-5xl font-headline mb-12 italic text-on-surface">The <span className="not-italic">Estate</span></h2>
              <StaggeredEntry className="space-y-8" stagger={0.2}>
                {[
                  { label: 'Structural Integrity', desc: 'Code as foundation. We architect systems that endure technological shifts with grace.' },
                  { label: 'Materiality', desc: 'We focus on digital texture—the way a hover state feels like velvet, or a scroll feels like moving through a gallery.' },
                  { label: 'Atmosphere', desc: 'A digital experience should have its own climate. We curate light, shadow, and silence to define the brand\'s aura.' },
                ].map((item) => (
                  <div key={item.label} className="border-l border-primary/30 pl-8">
                    <h4 className="font-label uppercase tracking-[0.2em] text-primary mb-2 text-[10px]">{item.label}</h4>
                    <p className="text-on-surface-variant leading-relaxed text-sm font-light">{item.desc}</p>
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
              <h2 className="text-6xl font-headline italic text-on-surface">The <span className="not-italic">Architects</span></h2>
              <span className="font-label uppercase tracking-[0.2em] text-on-surface/40 text-[10px]">The Collective</span>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12">
              {architects.map((member) => (
                <div key={member.name} className="group">
                  <div className="mb-8 overflow-hidden aspect-[4/5] bg-surface-container-low">
                    <ParallaxImage
                      src={member.img}
                      className="w-full h-full grayscale brightness-90 group-hover:brightness-100 group-hover:scale-105 transition-all duration-1000"
                      alt={member.name}
                      scale={1.1}
                    />
                  </div>
                  <h3 className="text-xl font-headline mb-2 italic text-on-surface">{member.name}</h3>
                  <p className="font-label uppercase tracking-[0.2em] text-primary mb-4 text-[9px]">{member.role}</p>
                  <p className="text-on-surface-variant leading-relaxed text-xs font-light">{member.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* FINAL CTA */}
        <section className="py-32 bg-surface-container-high border-t border-on-surface/5">
          <div className="max-w-4xl mx-auto text-center px-12">
            <h2 className="text-4xl md:text-6xl font-headline italic mb-12 text-on-surface">
              Ready to commission <br /><span className="not-italic">your estate?</span>
            </h2>
            <div className="flex flex-col md:flex-row justify-center items-center gap-8">
              <Link
                to="/contact"
                className="bg-primary-container text-on-primary px-12 py-5 text-[12px] uppercase tracking-[0.3em] font-black hover:bg-primary transition-all duration-500 w-full md:w-auto text-center"
              >
                Start a Project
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
