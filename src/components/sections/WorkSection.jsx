import React from 'react';
import StaggeredEntry from '../animations/StaggeredEntry';
import ParallaxImage from '../animations/ParallaxImage';
import HeroReveal from '../animations/HeroReveal';

const Projects = [
  {
    id: '01',
    title: 'The Obsidian Manor',
    category: 'Architecture / Branding',
    desc: 'Ultra-modern brutalist concrete villa at dusk with warm interior lighting.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKz7GHYmFmYeYESA--kSW888G6G0D9pz0yTsu15y3auhPbicU64hVe3M52LP9PAk5_DpSqNpqINfRSATpqebUPaxeBjiX7wopczBkOZDGsl_7upcj-_rt5I3Tf66DEKJk8mNymXIM7ydzLxbqKRkGz1AnHtgzinvGaFOBuWgUV6McKd3bVXcrTsmGBt8akhhdkrr_XSSmP_6xLLwwanntcOunr014KXrZYadBawA3szuas0SUjgO-dwqpeGg6PF_BTS-HVfWPNYgFx',
    className: 'md:col-span-2 lg:col-span-2 aspect-[16/9]'
  },
  {
    id: '02',
    title: 'Aurelian Heights',
    category: 'Editorial Design',
    desc: 'Defining the narrative for vertical living in the heart of London.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQEcdxULtDBlGZYFCxBJZpryXu02BbWKbHS_Wwkwhj13cCTxUZX2OheJW9WPXwhqKa6nTPOrxb3n16GvCqtJw8K694AJMc-frXu4On2DIxZtEM2PHqsZra8we05WXSgx7VjwAbqzedbc7lMf0GmWz5WS8helikACxJfi5ztMr1aHmm13h13dQ402H8D8dbKzg-qoJZT2vBr8A7xURrdpegFOjbKGH29zOVpHJqpiiLvuePIXHkSm6djjcC_NMOyYrgG60hm-h8FJ2m',
    className: 'md:col-span-1 aspect-[3/4]'
  },
  {
    id: '03',
    title: 'The Gilded Atrium',
    category: 'Visual Identity',
    desc: 'Sleek modern kitchen with dark marble island and gold accents.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV3aBTi20eZYxxIiMPkdaxHyZyiGL5wOtKEC3wL_caQDQA9Zp1465EdEm-tWa5wRq1wnYfIOggFdo069oYoULA8ktW3tFLeze_NjVOW9l0A8ItquxVbBRXtRRVTvFz1CRq7Mn-HPoPnswKOHPvrlJi-z3l_zrZ5Bzp7ZQWNYMtJ7ErujlwIMSLvQa5PTWieT4tw945D1Z_wkZfh1Rdu-7ZfRSWe7b0yzCqA5eq45lFrM_JWb6u4F9iceppMPGSyL4ic36OrYHG6tdG',
    className: 'aspect-[4/5] md:aspect-square'
  },
  {
    id: '04',
    title: 'Azure Coast',
    category: 'Photography / Direction',
    desc: 'Aerial view of a sprawling coastal estate with white architecture.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6DTUvSs2kYzbVjln6Qu1iBKoXlo-rKwhNx4rFUoKHqRL40lIDDOeS50Snx0nfA2_dp5ENVx9SW7iB1QNP1fGHZyN4zwU3UJwbpZ7boasQIEty7TYzMQ_oN2FGVQejHv3GihZXGJ0X7sGMuDgM_1qP6MjieXCDaZvWBqVxWhUgPds7vVCuwt-yqz_XFvWvQaVpAj1CPhcFDE2iNf_A4EyNOntNiQXxbNBZynaE-nexPNJ0bwLaLfyy0KJgjvb4bWqY1yWWKq2Uoqhi',
    className: 'lg:row-span-2 aspect-[2/3]'
  },
  {
    id: '05',
    title: 'Nordic Sanctuary',
    category: 'Digital Platform',
    desc: 'Modern geometric cabin in a snowy forest with a soft glow.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgQxoRbCKlJxPj4McxmpGd5fTMCo57rRwP3dMlufVPSJKjdyKQ3QQ-_QOcA4273hpAf-YGaq8V3gAdZyF9ewZ7Q0yCLoDlKb5-Va-08b4rhuAY4C1Zd6fS850-oezWt2N86fY3z0kMS1shYX5cREFqNI7wFbXv1gTjSdeYsIaodAnxIzV242jajFBaD7zpxQHVC25IZus77NB2PIDCR1JxPj-zNNOsdHgYbnkfmELJL4IsMEr4yNpnbwDoGfp0Q_9F_Oabc08laRY7',
    className: 'aspect-[16/9]'
  },
  {
    id: '06',
    title: 'The Regency District',
    category: 'Commercial Real Estate',
    desc: 'Exterior of a five-star hotel at night with grand lighting.',
    img: 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEKE7dmhTqthvKuxfWhUD8lBS0Ng5jg2h_KWpDzioT-vq7y4HK5RzemEawnz5yMkH-DGNC4eN7lMFl_J3qUkDrruYjvL5wwG01Egb88rXPxnv9fYFWo6HP_jNPJRS9dPfyTrYSUf_z3gTsUV9DgNCBKWirRigiNqcwU_rmSRpzj3oZ4eBkYvywd1ADw_kN_L3_bngMXvApZvKt_OvktIRne1Qn48LMUoyYS2AZsU1Ibk-p2NIECGyZbQPEOjFxwrElh18ghseMfjIt',
    className: 'md:col-span-2 aspect-[21/9]'
  }
];

const WorkSection = () => {
  return (
    <div id="work" className="bg-background py-32">
       {/* HEADER */}
       <header className="px-6 md:px-12 mb-20 md:mb-32 max-w-[1920px] mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div className="md:col-span-8">
          <span className="text-primary font-label text-sm tracking-[0.4em] uppercase block mb-6">Archive 2024</span>
          <HeroReveal>
            <h1 className="text-6xl md:text-8xl font-headline leading-tight text-on-surface">
              Curated <span className="italic text-primary">Artifacts</span> of Digital Excellence.
            </h1>
          </HeroReveal>
        </div>
        <div className="md:col-span-4 md:text-right">
          <StaggeredEntry delay={0.5}>
            <p className="text-on-surface-variant font-body text-lg leading-relaxed max-w-sm ml-auto font-light">
              A collection of high-end real estate monographs and architectural digital experiences tailored for the global elite.
            </p>
          </StaggeredEntry>
        </div>
      </header>

      {/* PORTFOLIO GRID */}
      <section className="px-6 md:px-12 w-full max-w-[1920px] mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 lg:gap-12">
          {Projects.map((project) => (
            <div 
              key={project.id} 
              className={`group relative overflow-hidden bg-surface-container ${project.className}`}
            >
              <div className="absolute inset-0 z-0">
                <ParallaxImage 
                  src={project.img}
                  className="w-full h-full grayscale opacity-60 group-hover:opacity-80 transition-opacity duration-1000"
                  alt={project.title}
                  scale={1.1}
                />
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80 z-10 pointer-events-none"></div>
              <div className="absolute inset-0 p-8 md:p-12 flex flex-col justify-end z-20">
                <span className="text-primary font-label text-[10px] tracking-[0.3em] uppercase mb-4">{project.category}</span>
                <h2 className="text-3xl md:text-4xl font-headline italic mb-6 text-on-surface">{project.title}</h2>
                <a className="inline-flex items-center text-on-surface font-label text-xs tracking-[0.2em] uppercase hover:text-primary transition-colors cursor-pointer" href="#">
                  View Case Study 
                  <span className="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* QUOTE SECTION */}
      <section className="py-48 px-6 text-center max-w-4xl mx-auto">
        <StaggeredEntry>
          <h3 className="text-3xl md:text-5xl font-headline leading-tight italic text-on-surface">
            "We don't just build websites; we design digital <span className="text-primary">legacies</span>."
          </h3>
          <div className="mt-12 w-24 h-[1px] bg-primary mx-auto opacity-40"></div>
        </StaggeredEntry>
      </section>
    </div>
  );
};

export default WorkSection;
