import './style.css';
import { Navbar, updateActiveLink } from './src/components/Navbar.js';
import { Footer } from './src/components/Footer.js';
import { HomeView } from './src/views/home.js';
import { AboutView } from './src/views/about.js';
import { ServicesView } from './src/views/services.js';
import { WorkView } from './src/views/work.js';
import { ContactView } from './src/views/contact.js';

const routes = {
    '#home': HomeView,
    '#about': AboutView,
    '#services': ServicesView,
    '#work': WorkView,
    '#contact': ContactView,
};

const app = document.getElementById('app');

const render = async () => {
    const hash = window.location.hash || '#home';
    const view = routes[hash] || HomeView;

    // Fade out effect
    app.classList.add('fade-out');
    app.classList.remove('fade-in');

    setTimeout(() => {
        app.innerHTML = `
            ${Navbar()}
            <div id="content" class="min-h-screen">
                ${view()}
            </div>
            ${Footer()}
        `;

        // Smooth scroll to top on page change
        window.scrollTo({ top: 0, behavior: 'smooth' });

        // Update active link in navbar
        updateActiveLink();

        // Fade in effect
        app.classList.remove('fade-out');
        app.classList.add('fade-in');
    }, 300);
};

window.addEventListener('hashchange', render);
window.addEventListener('DOMContentLoaded', render);
