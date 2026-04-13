export const Navbar = () => `
<nav class="fixed top-0 w-full z-50 bg-surface/80 backdrop-blur-xl flex justify-between items-center px-12 py-6">
    <a href="#home" class="text-xl tracking-tighter font-headline italic text-on-surface">ESTATE DIGITAL</a>
    <div class="hidden md:flex gap-12">
        <a class="nav-link text-[10px] tracking-[0.2em] uppercase font-medium text-on-surface hover:text-primary transition-colors duration-500" href="#home" data-link="home">HOME</a>
        <a class="nav-link text-[10px] tracking-[0.2em] uppercase font-medium text-on-surface hover:text-primary transition-colors duration-500" href="#services" data-link="services">SERVICES</a>
        <a class="nav-link text-[10px] tracking-[0.2em] uppercase font-medium text-on-surface hover:text-primary transition-colors duration-500" href="#work" data-link="work">WORK</a>
        <a class="nav-link text-[10px] tracking-[0.2em] uppercase font-medium text-on-surface hover:text-primary transition-colors duration-500" href="#about" data-link="about">ABOUT</a>
        <a class="nav-link text-[10px] tracking-[0.2em] uppercase font-medium text-on-surface hover:text-primary transition-colors duration-500" href="#contact" data-link="contact">CONTACT</a>
    </div>
    <div class="md:hidden">
        <span class="material-symbols-outlined text-primary cursor-pointer">menu</span>
    </div>
    <button class="bg-primary-container text-on-primary px-8 py-2 text-[10px] uppercase tracking-widest font-bold hover:bg-primary transition-all">INQUIRY</button>
</nav>
`;

export const updateActiveLink = () => {
    const hash = window.location.hash || '#home';
    const links = document.querySelectorAll('.nav-link');
    links.forEach(link => {
        const dataLink = link.getAttribute('data-link');
        if (hash === `#${dataLink}`) {
            link.classList.add('text-primary', 'border-b', 'border-primary', 'pb-1');
            link.classList.remove('text-on-surface');
        } else {
            link.classList.remove('text-primary', 'border-b', 'border-primary', 'pb-1');
            link.classList.add('text-on-surface');
        }
    });
};
