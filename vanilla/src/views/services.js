export const ServicesView = () => `
<main class="pt-32">
    <!-- Hero Section -->
    <section class="relative min-h-[819px] flex items-end px-12 pb-24 pt-48 bg-surface_container_lowest">
        <div class="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop')] bg-cover bg-center grayscale" data-alt="architectural low angle shot of a modern glass skyscraper reflecting deep dramatic sky at twilight"></div>
        <div class="relative z-10 max-w-5xl">
            <p class="label-sm uppercase tracking-widest text-primary mb-6 font-bold">The Digital Estate</p>
            <h1 class="font-headline text-7xl md:text-9xl leading-[1.1] mb-12">Architectural <br/><i class="font-serif">Excellence</i> in Code.</h1>
            <p class="body-lg text-on-surface/60 max-w-2xl leading-relaxed">We don't build websites. We curate digital environments that command attention and preserve prestige. Every pixel is a foundation stone; every line of code is a structural beam.</p>
        </div>
    </section>
    <!-- Services Section 01 -->
    <section class="estate-spacing px-12">
        <div class="grid grid-cols-1 md:grid-cols-12 gap-12 items-start">
            <div class="md:col-span-1">
                <span class="font-headline text-6xl text-primary font-bold opacity-40">01</span>
            </div>
            <div class="md:col-span-5">
                <h2 class="font-headline text-5xl mb-8">Web <i class="italic">Development</i></h2>
                <p class="body-lg text-on-surface/70 leading-loose mb-12">High-performance digital facades engineered for speed and sensory impact. We utilize bleeding-edge frameworks to deliver seamless, immersive experiences that scale alongside your ambition.</p>
                <ul class="space-y-6">
                    <li class="flex items-center space-x-4 border-b border-outline-variant/30 pb-4">
                        <span class="material-symbols-outlined text-primary" data-icon="terminal">terminal</span>
                        <span class="label-sm uppercase tracking-widest">Next.js & React Architectures</span>
                    </li>
                    <li class="flex items-center space-x-4 border-b border-outline-variant/30 pb-4">
                        <span class="material-symbols-outlined text-primary" data-icon="speed">speed</span>
                        <span class="label-sm uppercase tracking-widest">Core Web Vital Optimization</span>
                    </li>
                </ul>
            </div>
            <div class="md:col-span-6 h-[500px] bg-surface-container-low overflow-hidden relative">
                <img class="w-full h-full object-cover grayscale opacity-60 hover:scale-105 transition-transform duration-700" data-alt="extreme close up of server circuit board with blue and amber glowing led lights in a dark data center" src="https://lh3.googleusercontent.com/aida-public/AB6AXuDlZ1Z-M4KO2IgFNVDgO4VOdgUrn0sH0WQhkK00U2hqPXE9l_U8bBqz52VNv0ImyfQS9WJZ8GJQe7Z5D1g67wDolL40b8o6tR7fIhCZQO2dZSomqbGgevhGvoKtiRkOD-XKce1kwK39u9lZ0-qAozARdVVnBQKXzlHprvYobv5lUt-v8QwV9FrhDCjA46KABqt98T3buEl_hSwNMUIsx7lUAQ5F17GbMgpduSOHvcEZ0hD2TJBIc6Gy7qAWuTHUM_2W31N6Hl4K1TYg"/>
            </div>
        </div>
    </section>
</main>
`;
