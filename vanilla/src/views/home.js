export const HomeView = () => `
<!-- HERO SECTION -->
<header class="relative h-screen flex flex-col justify-center items-center text-center px-6 overflow-hidden">
    <div class="absolute inset-0 z-0">
        <img class="w-full h-full object-cover opacity-40" data-alt="Cinematic wide shot of a modern brutalist concrete interior with dramatic shafts of light and dark moody shadows" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAK2WT9vnjIPJ5zGWQ5LJe90TmvvaF76LUoUydtuXowwn5pbJNVlqm4uPSenrpDqffeHNAQz3xaGC06QyVCdaC4ypwCGmmhh-hhA4FQ0Ygk35Nyw32Hbcu-azeigYBpClAC3fkP00x63F8DUrHOk7Z-vzMcadmsTiejOZTHKzD8yrfh0Op7pS4T4ADJGgXaJ-cUgy1ydkTyCO6PZbvRm-OCQOPKmSu46y1y2jUt8XpVuPj2pM51St0Br3JSQ13oV8gbdlcAr-kdF5cQ"/>
        <div class="absolute inset-0 bg-gradient-to-b from-surface/20 via-surface/60 to-surface"></div>
    </div>
    <div class="relative z-10 space-y-8 max-w-5xl">
        <p class="font-label text-xs tracking-[0.4em] text-primary uppercase">CRAFTING DIGITAL EXCELLENCE</p>
        <h1 class="font-headline text-7xl md:text-9xl tracking-tighter text-on-surface">
            ESTATE <span class="italic font-light">DIGITAL</span>
        </h1>
        <div class="w-24 h-[1px] bg-primary mx-auto my-12"></div>
        <button class="px-12 py-4 border border-outline text-primary font-label text-[10px] tracking-[0.2em] hover:bg-primary hover:text-on-primary transition-all duration-500">
            INQUIRE NOW
        </button>
    </div>
    <div class="absolute bottom-12 left-1/2 -translate-x-1/2 flex flex-col items-center gap-4">
        <span class="font-label text-[8px] tracking-widest text-on-surface/40 uppercase">Scroll to explore</span>
        <div class="w-[1px] h-12 bg-outline-variant/30 relative overflow-hidden">
            <div class="absolute top-0 left-0 w-full h-1/2 bg-primary animate-pulse"></div>
        </div>
    </div>
</header>
<!-- ABOUT SECTION -->
<section class="py-[150px] px-12 md:px-24 bg-surface max-w-[1920px] mx-auto" id="about-preview">
    <div class="grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
        <h2 class="font-headline text-4xl md:text-6xl italic leading-tight text-on-surface">
            Building the <span class="not-italic text-primary">Digital Estates</span> of Tomorrow.
        </h2>
        <div class="space-y-8">
            <p class="font-body text-lg leading-relaxed text-on-surface-variant font-light">
                We approach software development not as a service, but as craftsmanship. Our philosophy is rooted in the precision of high-end architecture—where every line of code serves a structural purpose and every pixel contributes to a grander narrative.
            </p>
            <p class="font-body text-lg leading-relaxed text-on-surface-variant font-light">
                At ESTATE DIGITAL, we curate bespoke digital experiences for brands that demand authority and permanence. We don't just build apps; we engineer legacies.
            </p>
            <div class="pt-8">
                <a class="font-label text-xs tracking-[0.2em] text-primary underline underline-offset-8 hover:text-on-surface transition-colors" href="#about">THE MONOGRAPH</a>
            </div>
        </div>
    </div>
</section>
<!-- SERVICES SECTION PREVIEW -->
<section class="py-[150px] px-12 md:px-24 bg-surface-container-lowest">
    <div class="max-w-[1920px] mx-auto">
        <div class="mb-24">
            <p class="font-label text-xs tracking-[0.3em] text-primary mb-4 uppercase">CORE COMPETENCIES</p>
            <div class="editorial-line"></div>
        </div>
        <div class="grid grid-cols-1 gap-0">
            <!-- Service Items... similar to homepage_luxury_editorial/code.html lines 164-198 -->
            <div class="group border-b border-outline-variant/20 py-16 flex flex-col md:flex-row justify-between items-center transition-all duration-500 hover:px-8">
                <div class="flex items-center gap-12">
                    <span class="font-headline text-4xl text-primary/40 italic">01</span>
                    <h3 class="font-headline text-4xl md:text-5xl text-on-surface">Web Dev</h3>
                </div>
                <p class="max-w-md font-body text-on-surface-variant/70 text-right hidden md:block">Architecting high-performance web ecosystems with unmatched stability and aesthetic precision.</p>
                <span class="material-symbols-outlined text-primary-container group-hover:translate-x-4 transition-transform">arrow_forward</span>
            </div>
            <!-- More items here... (Simplified for brevity) -->
        </div>
    </div>
</section>
`;
