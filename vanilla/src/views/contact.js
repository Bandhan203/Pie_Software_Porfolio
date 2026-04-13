export const ContactView = () => `
<main class="pt-40">
    <!-- Hero Section -->
    <section class="px-12 md:px-24 mb-32">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-2 gap-24 items-end">
            <div>
                <span class="label-caps text-xs text-primary mb-6 block uppercase tracking-[0.2em]">Direct Connection</span>
                <h1 class="text-6xl md:text-8xl font-headline leading-tight tracking-tighter">
                    Start the <br/>
                    <span class="italic text-primary font-serif">Inquiry</span>
                </h1>
            </div>
            <div class="pb-4">
                <p class="text-on-surface-variant font-body text-lg max-w-md leading-relaxed">
                    We transform architectural vision into digital reality. Every project begins with a conversation about space, intent, and precision.
                </p>
            </div>
        </div>
    </section>

    <!-- Main Interaction Section -->
    <section class="bg-surface-container-lowest py-32 px-12 md:px-24">
        <div class="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-20">
            <!-- Office Locations -->
            <div class="lg:col-span-4 space-y-20">
                <div>
                    <span class="label-caps text-[10px] text-primary/60 mb-8 block uppercase tracking-[0.2em]">Regional Studios</span>
                    <div class="space-y-12">
                        <div>
                            <h3 class="font-headline text-3xl mb-4 italic">London</h3>
                            <p class="text-on-surface-variant font-body text-sm leading-loose">
                                Bruton Place, Mayfair<br/>
                                W1J 6NP, United Kingdom
                            </p>
                            <a class="text-primary text-xs label-caps mt-4 inline-block border-b border-primary/20 pb-1 hover:border-primary transition-all uppercase tracking-[0.2em]" href="mailto:london@estatedigital.com">london@estatedigital.com</a>
                        </div>
                        <div>
                            <h3 class="font-headline text-3xl mb-4 italic">NYC</h3>
                            <p class="text-on-surface-variant font-body text-sm leading-loose">
                                Crosby Street, Soho<br/>
                                NY 10012, United States
                            </p>
                            <a class="text-primary text-xs label-caps mt-4 inline-block border-b border-primary/20 pb-1 hover:border-primary transition-all uppercase tracking-[0.2em]" href="mailto:nyc@estatedigital.com">nyc@estatedigital.com</a>
                        </div>
                    </div>
                </div>
            </div>

            <!-- Minimalist Form -->
            <div class="lg:col-span-8 lg:pl-20">
                <form class="space-y-16">
                    <div class="grid grid-cols-1 md:grid-cols-2 gap-16">
                        <div class="relative">
                            <label class="label-caps text-[10px] text-primary mb-2 block uppercase tracking-[0.2em]">Name</label>
                            <input class="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-surface-container-highest transition-all" placeholder="Enter your full name" type="text"/>
                        </div>
                        <div class="relative">
                            <label class="label-caps text-[10px] text-primary mb-2 block uppercase tracking-[0.2em]">Company</label>
                            <input class="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-surface-container-highest transition-all" placeholder="Firm or Agency" type="text"/>
                        </div>
                    </div>
                    <div class="relative">
                        <label class="label-caps text-[10px] text-primary mb-2 block uppercase tracking-[0.2em]">Email Address</label>
                        <input class="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-surface-container-highest transition-all" placeholder="email@domain.com" type="email"/>
                    </div>
                    <div class="relative">
                        <label class="label-caps text-[10px] text-primary mb-2 block uppercase tracking-[0.2em]">Message</label>
                        <textarea class="w-full bg-transparent border-0 border-b border-outline-variant py-4 px-0 focus:ring-0 focus:border-primary text-on-surface placeholder:text-surface-container-highest resize-none transition-all" placeholder="Tell us about your digital estate..." rows="4"></textarea>
                    </div>
                    <div class="pt-8">
                        <button class="group flex items-center justify-between w-full md:w-auto md:min-w-[300px] bg-primary-container text-on-primary py-6 px-10 rounded-none font-label uppercase tracking-[0.3em] text-[12px] font-bold hover:bg-primary transition-all duration-500" type="submit">
                            Send Inquiry
                            <span class="material-symbols-outlined ml-4 group-hover:translate-x-2 transition-transform duration-300">arrow_forward</span>
                        </button>
                    </div>
                </form>
            </div>
        </div>
    </section>
</main>
`;
