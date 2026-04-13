import React from 'react';
import { Link } from 'react-router-dom';
import { SmoothScrollProvider } from '../context/SmoothScroll';
import Navbar from '../components/shared/Navbar';
import Footer from '../components/shared/Footer';
import HeroReveal from '../components/animations/HeroReveal';
import ParallaxImage from '../components/animations/ParallaxImage';
import StaggeredEntry from '../components/animations/StaggeredEntry';

const projects = [
  {
    id: '01', title: 'The Meridian Vault', category: 'Fintech Ecosystem',
    desc: 'A monolithic digital fortress for high-net-worth asset management.',
    className: 'md:col-span-2 aspect-[16/9]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBg8Lu747UsxGzAPc8xV2_Rqn0xbTsjMpSf3y7TVDbbSgzkBEImKoVIR3jWqGqMehJwuI0t8xvKM6sBCTlsetCYbygA1jOrmuknF1EcZx54m5jOJpX0c8UdZZhCi3-gsAjasR9Ge5dF9A5d5EhcHQNaHAWJmOpcniLrOqGBqTWijd8dLxjpglFGjldwbu-9W3cmna6c6NqPvoRzVHgzPqz23Icb7VggMk4vVpML1z87kwqZWZrCyv8c5yflZRlJEiC9k9iM3pnfBjmd'
  },
  {
    id: '02', title: 'Aether Concierge', category: 'Luxury Hospitality',
    desc: 'An ultra-premium mobile experience for a global concierge service.',
    className: 'aspect-[4/5]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvhNESPTvKdRgJpNfaHQGEohmNzQNoKK75AFmNbPbdyZA-9T0NU9AHDvcP2LcXkjdKWiXbLc6HSmRIpueqjM6pxTATbjBCazNBWli1f2fbYFfY3OT__HyCN49TiBERPoveBAV6IEJAO5WfipMOEDaqX_X_VuE5mlMyfPctl-taVjpKLdJvRzYkhKZbgLYT1LsKzudlUir5Xd12QDbBea34LiHWmcGtFXuQG0FISDBJZBwSqiQRDuz61bt0AVlYffxhBq6XZ0nOGNm5'
  },
  {
    id: '03', title: 'Strata Residences', category: 'Luxury Real Estate',
    desc: 'An editorial digital platform for a premier real estate development.',
    className: 'aspect-[4/5]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBK_OjWJEbMWMxvp63g6x5tMxmm4Tqnaf6e8r3Ts-_ufHv8iZUxEj0nYvh-piL6hB7DRe6cDpBL0yf7b7sJ1-Vg0Ylo0j9nj34VCBi_XfU7UtHXN3JrFD4cNEVERLhM4HKqXJdpF9Khn4r4iclbpEAa0g32zcAUn2VeUxHZ0aIXGzn4Gg3cepEVNHn5XW3fMX7m9RFT3H9u5j6NPXX79NXGbvJD1djM1RoFNj-JjimKIQi09LWXF4vLp87rIUFwLDvx5scM7m'
  },
  {
    id: '04', title: 'Nocturne Label', category: 'Luxury Fashion',
    desc: 'A cinematic e-commerce platform for an avant-garde fashion house.',
    className: 'md:col-span-2 aspect-[21/9]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuC8kvTMq_JUd2LLQ-o8fblETEdoUMw75F1OxhSAYM9SBHkwHu9lmaSqyRxYJflVIMUjWKFKD6AruWEMwZOJ1kl4N4_axBcoBVnFnE30MxWCUo0Pln9YmVb8C93M_BbnH0cCWbV_NHZN9xVv08c1xEeI7Y4I8u4X2Rj5KRHlqSWOmw62RNb5K0UrC0IJ0B8URVL5tOBdZU-6jPipSo4sUHCE-JxJYqHSX6APJGkXOt59M6QNPOhXXEVwB6X4_gBSU96Ie-P3oc4s'
  },
  {
    id: '05', title: 'Archeus Institute', category: 'Luxury Education',
    desc: 'A prestigious digital campus for a global executive education platform.',
    className: 'aspect-[4/5]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBjf8E3FNF5m5EpHv2GfmBnq6QLCUqFDYFjyHxT6mXVTxv5_FQyiqRdBFqBJ8HMujqZ8GgaJI0UT5CkGU9gnkIJXn3K55-NKhRd1nJM39hoxwbWZdRgJKJnKi2DaM5LYXZ7Ql5RWo7dQ-Ip9MJVt7YEGcCGRULkjD63O91BXw1e7VDy3G_rA8eo_bV9nFuzgqoJnE24dI2a0CDdO7wFnKMxaGjcD6QWoT-wWBg4MtqVVBvTST8b3gQJU8scB47JKLa4K4qMXyFz'
  },
  {
    id: '06', title: 'The Regency District', category: 'Commercial Real Estate',
    desc: 'A grand digital presence for a five-star landmark development.',
    className: 'aspect-[4/5]',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEKE7dmhTqthvKuxfWhUD8lBS0Ng5jg2h_KWpDzioT-vq7y4HK5RzemEawnz5yMkH-DGNC4eN7lMFl_J3qUkDrruYjvL5wwG01Egb88rXPxnv9fYFWo6HP_jNPJRS9dPfyTrYSUf_z3gTsUV9DgNCBKWirRigiNqcwU_rmSRpzj3oZ4eBkYvywd1ADw_kN_L3_bngMXvApZvKt_OvktIRne1Qn48LMUoyYS2AZsU1Ibk-p2NIECGyZbQPEOjFxwrElh18ghseMfjIt'
  },
];

const WorkPage = () => {
  return (
    <SmoothScrollProvider>
      <div className="bg-surface text-on-surface selection:bg-primary-container selection:text-on-primary-container">
        <Navbar />

        {/* WORK HERO */}
        <section className="px-12 md:px-24 pt-48 pb-24">
          <div className="max-w-[1920px] mx-auto">
            <div className="flex justify-between items-end mb-4">
              <HeroReveal>
                <h1 className="font-headline text-7xl md:text-9xl italic text-on-surface">
                  Selected <span className="not-italic">Works</span>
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
            {projects.map((project) => (
              <div
                key={project.id}
                className={`relative group overflow-hidden bg-surface-container-high cursor-pointer ${project.className}`}
              >
                <ParallaxImage
                  src={project.img}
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
                      <p className="text-xs text-on-surface/40 mt-2 font-light max-w-xs">{project.desc}</p>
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
                  <span className="font-headline text-6xl text-on-surface/10 italic">{project.id}</span>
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
