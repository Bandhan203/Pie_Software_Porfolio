export const WorkView = () => `
<main class="pt-32 pb-24">
    <header class="px-6 md:px-12 mb-20 md:mb-32 max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-8 items-end">
        <div class="md:col-span-8">
            <span class="text-primary font-label text-sm tracking-[0.4em] uppercase block mb-6">Archive 2024</span>
            <h1 class="text-6xl md:text-8xl font-headline leading-tight">
                Curated <span class="italic text-primary">Artifacts</span> of Digital Excellence.
            </h1>
        </div>
        <div class="md:col-span-4 md:text-right">
            <p class="text-on-surface-variant font-body text-lg leading-relaxed max-w-sm ml-auto">
                A collection of high-end real estate monographs and architectural digital experiences tailored for the global elite.
            </p>
        </div>
    </header>
    <section class="px-6 md:px-12 w-full max-w-[1600px] mx-auto">
        <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12 md:gap-8 lg:gap-12">
            <!-- Project Card 01 - Large Feature -->
            <div class="group relative md:col-span-2 lg:col-span-2 aspect-[16/9] overflow-hidden bg-surface-container">
                <img class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60" data-alt="Ultra-modern brutalist concrete villa at dusk with warm interior lighting and infinity pool reflection" src="https://lh3.googleusercontent.com/aida-public/AB6AXuAKz7GHYmFmYeYESA--kSW888G6G0D9pz0yTsu15y3auhPbicU64hVe3M52LP9PAk5_DpSqNpqINfRSATpqebUPaxeBjiX7wopczBkOZDGsl_7upcj-_rt5I3Tf66DEKJk8mNymXIM7ydzLxbqKRkGz1AnHtgzinvGaFOBuWgUV6McKd3bVXcrTsmGBt8akhhdkrr_XSSmP_6xLLwwanntcOunr014KXrZYadBawA3szuas0SUjgO-dwqpeGg6PF_BTS-HVfWPNYgFx"/>
                <div class="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80"></div>
                <div class="absolute inset-0 p-8 md:p-12 flex flex-col justify-end">
                    <span class="text-primary font-label text-[10px] tracking-[0.3em] uppercase mb-4">Architecture / Branding</span>
                    <h2 class="text-4xl md:text-6xl font-headline italic mb-6">The Obsidian Manor</h2>
                    <a class="inline-flex items-center text-on-surface font-label text-xs tracking-[0.2em] uppercase group-hover:text-primary transition-colors" href="#">
                        View Case Study 
                        <span class="material-symbols-outlined ml-2 text-sm">arrow_forward</span>
                    </a>
                </div>
            </div>
            <!-- Project Card 02 -->
            <div class="group relative aspect-[3/4] overflow-hidden bg-surface-container">
                <img class="absolute inset-0 w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105 opacity-60" data-alt="Minimalist interior of a luxury penthouse overlooking a city skyline at golden hour" src="https://lh3.googleusercontent.com/aida-public/AB6AXuBQEcdxULtDBlGZYFCxBJZpryXu02BbWKbHS_Wwkwhj13cCTxUZX2OheJW9WPXwhqKa6nTPOrxb3n16GvCqtJw8K694AJMc-frXu4On2DIxZtEM2PHqsZra8we05WXSgx7VjwAbqzedbc7lMf0GmWz5WS8helikACxJfi5ztMr1aHmm13h13dQ402H8D8dbKzg-qoJZT2vBr8A7xURrdpegFOjbKGH29zOVpHJqpiiLvuePIXHkSm6djjcC_NMOyYrgG60hm-h8FJ2m"/>
                <div class="absolute inset-0 bg-gradient-to-t from-surface via-transparent to-transparent opacity-80"></div>
                <div class="absolute inset-0 p-8 flex flex-col justify-end">
                    <span class="text-primary font-label text-[10px] tracking-[0.3em] uppercase mb-4">Editorial Design</span>
                    <h2 class="text-3xl font-headline italic mb-4">Aurelian Heights</h2>
                    <a class="inline-flex items-center text-on-surface font-label text-xs tracking-[0.2em] uppercase group-hover:text-primary transition-colors" href="#">
                        Explore
                    </a>
                </div>
            </div>
            <!-- More cards... -->
        </div>
    </section>
</main>
`;
