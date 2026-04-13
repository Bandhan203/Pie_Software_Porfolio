export const AboutView = () => `
<main class="pt-32">
    <!-- Hero Section -->
    <section class="px-12 md:px-24 mb-[200px]">
        <div class="max-w-7xl mx-auto">
            <div class="grid grid-cols-1 md:grid-cols-12 gap-12 items-end">
                <div class="md:col-span-8">
                    <span class="label-sm uppercase tracking-[0.2em] text-primary mb-8 block text-[12px]">Philosophy</span>
                    <h1 class="text-6xl md:text-9xl font-headline italic leading-[0.9] text-on-surface">
                        The Digital <br/> <span class="not-italic">Estate.</span>
                    </h1>
                </div>
                <div class="md:col-span-4 pb-4">
                    <p class="text-lg text-on-surface-variant font-light leading-relaxed">
                        Crafting virtual environments that command the same reverence as physical architecture. We don't build websites; we design legacies.
                    </p>
                </div>
            </div>
        </div>
    </section>
    <!-- Cinematic Imagery -->
    <section class="w-full h-[819px] relative mb-[200px] overflow-hidden">
        <div class="absolute inset-0 bg-surface/30 z-10"></div>
        <img alt="Architectural detail" class="w-full h-full object-cover" data-alt="Monochromatic low-angle shot of a brutalist concrete building with sharp shadows and dramatic sunlight highlighting geometric patterns" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBj6ffRAmuFvtIRre20WLrx997-hqR0CgbJq7nLeBnolEltaW79fyYjpc0yRBlNzfsmP5bCD7YKve6KEjKvwYPdal170nqXhft5TscTx7vBsGNu5jfUtCau-gBdbDwOFD-5OM5FewVA_jozgiTtvvDo0rdAVxYbsfnJHBcQijFfu2X8r98JYtvQj2gHjgLdpeympgW77zJOQY3gCNcdnzAng8tS1wrfJXkSqCPJbfqdU2DRjKN3mnzSA7d1hc0J_x8MK7UtG6Zbgoda"/>
    </section>
    <!-- The Vision Section -->
    <section class="px-12 md:px-24 mb-[200px]">
        <div class="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-24 items-start">
            <div class="sticky top-40">
                <h2 class="text-5xl font-headline italic leading-tight mb-8">
                    The <span class="not-italic text-primary">Vision</span>
                </h2>
                <p class="label-sm uppercase tracking-[0.2em] text-on-surface/50 text-[10px]">Founded MMXXIV — London</p>
            </div>
            <div class="space-y-12">
                <p class="text-2xl font-light leading-relaxed text-on-surface-variant">
                    Our approach is rooted in the belief that digital space is the new prime real estate. Every pixel is a brick, every interaction a hallway.
                </p>
                <p class="text-lg text-on-surface/70 leading-[1.8]">
                    We reject the ephemeral nature of the modern web. Instead, we look to the masters of stone and light—Scarpa, Zumthor, and Mies—to inform our digital constructs. Our work is characterized by quiet confidence, intentional asymmetry, and a rigorous adherence to the grid.
                </p>
                <div class="pt-8">
                    <a class="text-primary uppercase tracking-[0.2em] text-[12px] font-bold editorial-underline inline-block pb-1" href="#">Read our manifesto</a>
                </div>
            </div>
        </div>
    </section>
</main>
`;
