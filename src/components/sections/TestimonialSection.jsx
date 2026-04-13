import React from 'react';
import StaggeredEntry from '../animations/StaggeredEntry';

const TestimonialSection = () => {
  return (
    <section className="py-[150px] px-12 md:px-24 bg-surface text-center">
      <div className="max-w-4xl mx-auto space-y-12">
        <StaggeredEntry>
          <span className="material-symbols-outlined text-primary text-5xl mb-8">format_quote</span>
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
  );
};

export default TestimonialSection;
