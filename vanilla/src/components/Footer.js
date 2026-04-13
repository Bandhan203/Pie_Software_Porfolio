export const Footer = () => `
<footer class="bg-[#0E0E0E] px-20 py-32 border-t border-on-surface/10">
    <div class="grid grid-cols-1 md:grid-cols-3 gap-24 items-start w-full max-w-[1920px] mx-auto">
        <div class="space-y-8">
            <p class="text-lg font-headline italic text-primary">ESTATE DIGITAL</p>
            <p class="text-[10px] tracking-widest text-on-surface/60 uppercase leading-relaxed">
                © 2024 ESTATE DIGITAL. ARCHITECTURAL UTILITY.
            </p>
        </div>
        <div class="flex flex-col gap-6">
            <p class="text-primary-container text-[10px] tracking-widest uppercase mb-4">SOCIAL</p>
            <a class="text-on-surface/60 text-[10px] tracking-widest uppercase hover:text-primary hover:underline underline-offset-8 transition-all" href="#">INSTAGRAM</a>
            <a class="text-on-surface/60 text-[10px] tracking-widest uppercase hover:text-primary hover:underline underline-offset-8 transition-all" href="#">LINKEDIN</a>
            <a class="text-on-surface/60 text-[10px] tracking-widest uppercase hover:text-primary hover:underline underline-offset-8 transition-all" href="#">TWITTER</a>
        </div>
        <div class="flex flex-col gap-6">
            <p class="text-primary-container text-[10px] tracking-widest uppercase mb-4">NAVIGATE</p>
            <a class="text-on-surface/60 text-[10px] tracking-widest uppercase hover:text-primary transition-all" href="#about">ABOUT</a>
            <a class="text-on-surface/60 text-[10px] tracking-widest uppercase hover:text-primary transition-all" href="#services">SERVICES</a>
            <a class="text-on-surface/60 text-[10px] tracking-widest uppercase hover:text-primary transition-all" href="#work">PORTFOLIO</a>
        </div>
    </div>
    <div class="mt-32 editorial-line mx-auto"></div>
</footer>
`;
