from django.core.management.base import BaseCommand

from core.models import (
    SiteSettings, SocialLink, NavLink,
    FooterLinkCategory, FooterLink, PageContent,
)
from portfolio.models import (
    Service, ServiceFeature, Project, ProcessStep,
    TeamMember, Testimonial, EstatePrinciple,
)
from contact.models import OfficeLocation, ProjectNatureOption


class Command(BaseCommand):
    help = 'Seed database with initial content from the existing React site'

    def handle(self, *args, **options):
        self.stdout.write('Seeding database...')
        self._seed_site_settings()
        self._seed_social_links()
        self._seed_nav_links()
        self._seed_footer_links()
        self._seed_services()
        self._seed_projects()
        self._seed_process_steps()
        self._seed_team_members()
        self._seed_testimonials()
        self._seed_estate_principles()
        self._seed_office_locations()
        self._seed_project_nature_options()
        self._seed_page_content()
        self.stdout.write(self.style.SUCCESS('Database seeded successfully!'))

    def _seed_site_settings(self):
        SiteSettings.objects.get_or_create(
            pk=1,
            defaults={
                'brand_name': 'ESTATE DIGITAL',
                'tagline': 'Crafting Digital Excellence',
                'email': 'studio@estatedigital.com',
                'description': 'Building the structural integrity of the web for world-class brands and visionaries.',
                'copyright_text': '© 2024 Estate Digital. Architectural Precision.',
                'meta_title': 'ESTATE DIGITAL | Architectural Utility',
                'meta_description': 'We curate bespoke digital experiences for brands that demand authority and permanence.',
            },
        )
        self.stdout.write('  Site settings seeded')

    def _seed_social_links(self):
        socials = [
            {'name': 'Instagram', 'url': '#', 'icon': 'instagram', 'order': 1},
            {'name': 'LinkedIn', 'url': '#', 'icon': 'linkedin', 'order': 2},
            {'name': 'Twitter / X', 'url': '#', 'icon': 'twitter', 'order': 3},
            {'name': 'Journal', 'url': '#', 'icon': 'journal', 'order': 4},
            {'name': 'Behance', 'url': '#', 'icon': 'behance', 'order': 5},
        ]
        for s in socials:
            SocialLink.objects.get_or_create(name=s['name'], defaults=s)
        self.stdout.write('  Social links seeded')

    def _seed_nav_links(self):
        links = [
            {'label': 'Home', 'path': '/', 'order': 1},
            {'label': 'Work', 'path': '/work', 'order': 2},
            {'label': 'Services', 'path': '/services', 'order': 3},
            {'label': 'About', 'path': '/about', 'order': 4},
            {'label': 'Contact', 'path': '/contact', 'order': 5},
        ]
        for l in links:
            NavLink.objects.get_or_create(label=l['label'], defaults=l)
        self.stdout.write('  Nav links seeded')

    def _seed_footer_links(self):
        categories = {
            'Navigate': [
                {'label': 'Home', 'path': '/'},
                {'label': 'About', 'path': '/about'},
                {'label': 'Services', 'path': '/services'},
                {'label': 'Work', 'path': '/work'},
                {'label': 'Contact', 'path': '/contact'},
            ],
            'Connect': [
                {'label': 'Instagram', 'path': '#'},
                {'label': 'LinkedIn', 'path': '#'},
                {'label': 'Twitter / X', 'path': '#'},
            ],
            'Legal': [
                {'label': 'Privacy Policy', 'path': '#'},
                {'label': 'Terms of Service', 'path': '#'},
                {'label': 'Careers', 'path': '#'},
            ],
        }
        for idx, (cat_name, links) in enumerate(categories.items()):
            cat, _ = FooterLinkCategory.objects.get_or_create(
                name=cat_name, defaults={'order': idx}
            )
            for i, link in enumerate(links):
                FooterLink.objects.get_or_create(
                    category=cat, label=link['label'],
                    defaults={'path': link['path'], 'order': i},
                )
        self.stdout.write('  Footer links seeded')

    def _seed_services(self):
        services_data = [
            {
                'number': '01', 'title': 'Web Development', 'order': 1,
                'description': 'High-performance digital facades engineered for speed and sensory impact. We utilize bleeding-edge frameworks to deliver seamless, immersive experiences that scale alongside your ambition.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDlZ1Z-M4KO2IgFNVDgO4VOdgUrn0sH0WQhkK00U2hqPXE9l_U8bBqz52VNv0ImyfQS9WJZ8GJQe7Z5D1g67wDolL40b8o6tR7fIhCZQO2dZSomqbGgevhGvoKtiRkOD-XKce1kwK39u9lZ0-qAozARdVVnBQKXzlHprvYobv5lUt-v8QwV9FrhDCjA46KABqt98T3buEl_hSwNMUIsx7lUAQ5F17GbMgpduSOHvcEZ0hD2TJBIc6Gy7qAWuTHUM_2W31N6Hl4K1TYg',
                'features': [
                    {'icon_name': 'terminal', 'label': 'Next.js & React Architectures', 'order': 1},
                    {'icon_name': 'speed', 'label': 'Core Web Vital Optimization', 'order': 2},
                ],
            },
            {
                'number': '02', 'title': 'Mobile Apps', 'order': 2,
                'description': 'Native and cross-platform applications designed for the palm of the hand. We focus on tactile responsiveness and intuitive gestures to create an extension of the user\'s lifestyle.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBew5sh-NMbWSOAocHgVQrlrm2C_vAm6QDnybc9Y-iDKTXIVE82UsnosKlEJIRBGyvJnfgjv913iglEg7-7fl_lBEzffo40YWTIkLR8N9dVIb5P2ApJVDU-siLoPEqUqumNo-bCKEsIrHCqga-qlozagfo8ACnwFW5XAxrnenpb3gBsmHg4yMUsjfL-xVrKjYV6MZPzmsMUpc9tKykFxobNxEJEIgYDLeCYis13w_FUABQJP7Sxk13g9JUg1-OuO3SmYq8U8EY1Qxhh',
                'features': [
                    {'icon_name': 'phone_iphone', 'label': 'iOS & Android', 'order': 1},
                ],
            },
            {
                'number': '03', 'title': 'UI/UX Design', 'order': 3,
                'description': 'We design with the precision of an architect. Every interaction is mapped, every shadow is calculated, and every font is chosen to convey a specific emotional resonance.',
                'image_url': '',
                'features': [
                    {'icon_name': 'grid_view', 'label': 'Bento Grid Systems', 'order': 1},
                    {'icon_name': 'auto_awesome', 'label': 'Micro-Interactions', 'order': 2},
                ],
            },
            {
                'number': '04', 'title': 'SaaS Products', 'order': 4,
                'description': 'Scalable software solutions designed for global utility and architectural longevity.',
                'image_url': '',
                'features': [],
            },
        ]
        for svc_data in services_data:
            features = svc_data.pop('features')
            svc, created = Service.objects.get_or_create(
                number=svc_data['number'],
                defaults=svc_data,
            )
            if created:
                for feat in features:
                    ServiceFeature.objects.create(service=svc, **feat)
        self.stdout.write('  Services seeded')

    def _seed_projects(self):
        projects = [
            {
                'title': 'The Obsidian Manor', 'category': 'Architecture / Branding', 'order': 1,
                'description': 'Ultra-modern brutalist concrete villa at dusk with warm interior lighting.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAKz7GHYmFmYeYESA--kSW888G6G0D9pz0yTsu15y3auhPbicU64hVe3M52LP9PAk5_DpSqNpqINfRSATpqebUPaxeBjiX7wopczBkOZDGsl_7upcj-_rt5I3Tf66DEKJk8mNymXIM7ydzLxbqKRkGz1AnHtgzinvGaFOBuWgUV6McKd3bVXcrTsmGBt8akhhdkrr_XSSmP_6xLLwwanntcOunr014KXrZYadBawA3szuas0SUjgO-dwqpeGg6PF_BTS-HVfWPNYgFx',
                'grid_class': 'md:col-span-2 lg:col-span-2 aspect-[16/9]',
                'is_featured': True,
            },
            {
                'title': 'Aurelian Heights', 'category': 'Editorial Design', 'order': 2,
                'description': 'Defining the narrative for vertical living in the heart of London.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBQEcdxULtDBlGZYFCxBJZpryXu02BbWKbHS_Wwkwhj13cCTxUZX2OheJW9WPXwhqKa6nTPOrxb3n16GvCqtJw8K694AJMc-frXu4On2DIxZtEM2PHqsZra8we05WXSgx7VjwAbqzedbc7lMf0GmWz5WS8helikACxJfi5ztMr1aHmm13h13dQ402H8D8dbKzg-qoJZT2vBr8A7xURrdpegFOjbKGH29zOVpHJqpiiLvuePIXHkSm6djjcC_NMOyYrgG60hm-h8FJ2m',
                'grid_class': 'md:col-span-1 aspect-[3/4]',
                'is_featured': False,
            },
            {
                'title': 'The Gilded Atrium', 'category': 'Visual Identity', 'order': 3,
                'description': 'Sleek modern kitchen with dark marble island and gold accents.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCV3aBTi20eZYxxIiMPkdaxHyZyiGL5wOtKEC3wL_caQDQA9Zp1465EdEm-tWa5wRq1wnYfIOggFdo069oYoULA8ktW3tFLeze_NjVOW9l0A8ItquxVbBRXtRRVTvFz1CRq7Mn-HPoPnswKOHPvrlJi-z3l_zrZ5Bzp7ZQWNYMtJ7ErujlwIMSLvQa5PTWieT4tw945D1Z_wkZfh1Rdu-7ZfRSWe7b0yzCqA5eq45lFrM_JWb6u4F9iceppMPGSyL4ic36OrYHG6tdG',
                'grid_class': 'aspect-[4/5] md:aspect-square',
                'is_featured': False,
            },
            {
                'title': 'Azure Coast', 'category': 'Photography / Direction', 'order': 4,
                'description': 'Aerial view of a sprawling coastal estate with white architecture.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuA6DTUvSs2kYzbVjln6Qu1iBKoXlo-rKwhNx4rFUoKHqRL40lIDDOeS50Snx0nfA2_dp5ENVx9SW7iB1QNP1fGHZyN4zwU3UJwbpZ7boasQIEty7TYzMQ_oN2FGVQejHv3GihZXGJ0X7sGMuDgM_1qP6MjieXCDaZvWBqVxWhUgPds7vVCuwt-yqz_XFvWvQaVpAj1CPhcFDE2iNf_A4EyNOntNiQXxbNBZynaE-nexPNJ0bwLaLfyy0KJgjvb4bWqY1yWWKq2Uoqhi',
                'grid_class': 'lg:row-span-2 aspect-[2/3]',
                'is_featured': False,
            },
            {
                'title': 'Nordic Sanctuary', 'category': 'Digital Platform', 'order': 5,
                'description': 'Modern geometric cabin in a snowy forest with a soft glow.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDgQxoRbCKlJxPj4McxmpGd5fTMCo57rRwP3dMlufVPSJKjdyKQ3QQ-_QOcA4273hpAf-YGaq8V3gAdZyF9ewZ7Q0yCLoDlKb5-Va-08b4rhuAY4C1Zd6fS850-oezWt2N86fY3z0kMS1shYX5cREFqNI7wFbXv1gTjSdeYsIaodAnxIzV242jajFBaD7zpxQHVC25IZus77NB2PIDCR1JxPj-zNNOsdHgYbnkfmELJL4IsMEr4yNpnbwDoGfp0Q_9F_Oabc08laRY7',
                'grid_class': 'aspect-[16/9]',
                'is_featured': False,
            },
            {
                'title': 'The Regency District', 'category': 'Commercial Real Estate', 'order': 6,
                'description': 'Exterior of a five-star hotel at night with grand lighting.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAEKE7dmhTqthvKuxfWhUD8lBS0Ng5jg2h_KWpDzioT-vq7y4HK5RzemEawnz5yMkH-DGNC4eN7lMFl_J3qUkDrruYjvL5wwG01Egb88rXPxnv9fYFWo6HP_jNPJRS9dPfyTrYSUf_z3gTsUV9DgNCBKWirRigiNqcwU_rmSRpzj3oZ4eBkYvywd1ADw_kN_L3_bngMXvApZvKt_OvktIRne1Qn48LMUoyYS2AZsU1Ibk-p2NIECGyZbQPEOjFxwrElh18ghseMfjIt',
                'grid_class': 'md:col-span-2 aspect-[21/9]',
                'is_featured': False,
            },
            # Homepage featured projects
            {
                'title': 'The Meridian Vault', 'category': 'Fintech Ecosystem', 'order': 7,
                'description': '',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBg8Lu747UsxGzAPc8xV2_Rqn0xbTsjMpSf3y7TVDbbSgzkBEImKoVIR3jWqGqMehJwuI0t8xvKM6sBCTlsetCYbygA1jOrmuknF1EcZx54m5jOJpX0c8UdZZhCi3-gsAjasR9Ge5dF9A5d5EhcHQNaHAWJmOpcniLrOqGBqTWijd8dLxjpglFGjldwbu-9W3cmna6c6NqPvoRzVHgzPqz23Icb7VggMk4vVpML1z87kwqZWZrCyv8c5yflZRlJEiC9k9iM3pnfBjmd',
                'grid_class': '',
                'is_featured': True,
            },
            {
                'title': 'Aether Concierge', 'category': 'Luxury Hospitality', 'order': 8,
                'description': '',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCvhNESPTvKdRgJpNfaHQGEohmNzQNoKK75AFmNbPbdyZA-9T0NU9AHDvcP2LcXkjdKWiXbLc6HSmRIpueqjM6pxTATbjBCazNBWli1f2fbYFfY3OT__HyCN49TiBERPoveBAV6IEJAO5WfipMOEDaqX_X_VuE5mlMyfPctl-taVjpKLdJvRzYkhKZbgLYT1LsKzudlUir5Xd12QDbBea34LiHWmcGtFXuQG0FISDBJZBwSqiQRDuz61bt0AVlYffxhBq6XZ0nOGNm5',
                'grid_class': '',
                'is_featured': True,
            },
        ]
        for p in projects:
            Project.objects.get_or_create(title=p['title'], defaults=p)
        self.stdout.write('  Projects seeded')

    def _seed_process_steps(self):
        steps = [
            {'icon_name': 'search', 'title': 'Discovery', 'description': 'Excavating the core vision and market positioning of your brand.', 'order': 1},
            {'icon_name': 'architecture', 'title': 'Blueprint', 'description': 'Structural mapping and interaction design of the digital space.', 'order': 2},
            {'icon_name': 'precision_manufacturing', 'title': 'Construction', 'description': 'High-fidelity development with architectural precision.', 'order': 3},
            {'icon_name': 'verified', 'title': 'Delivery', 'description': 'Handover and continuous stewardship of the digital asset.', 'order': 4},
        ]
        for step in steps:
            ProcessStep.objects.get_or_create(title=step['title'], defaults=step)
        self.stdout.write('  Process steps seeded')

    def _seed_team_members(self):
        members = [
            {
                'name': 'Adrian Thorne', 'role': 'Principal Architect', 'order': 1,
                'description': "With over 15 years in high-end structural design, Adrian leads the firm's architectural direction.",
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuA4t9tbzL2iHznAoreS2vWUukELLm22UZgSOO9TxBLy1fOZM-KJ0LvEAP43D9etLWkdVqCk9XBeiRwlBPcy5N3lWZ0BnZ55KKS_77w_njLtTa2e1ryfRwlAplZfAW0ooMcAS2iDpqKm_Bwy_tIrAjtTatM7LgLsI4HNf3Mmuj2Yar5pdEJXLtt6Aj-pC_XMAxApsOba5yFoNF2n0SRgV1KMDcQYQi5OZJor_wsGfiI_fykImbAsD9zkn5tpFUYunV3VsbK0m0KX8vBM',
            },
            {
                'name': 'Elena Voss', 'role': 'Director of Design', 'order': 2,
                'description': 'Elena specializes in the intersection of minimalism and emotional UI, crafting cohesive visual languages.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuDxx1dVEa3EpJYFgGQ8r0gUtFDfBLVhgLLvrlh729QJbFmckN-R9TqJLH9Wswx45NdiJnl76BtcJdaqA51eFuICFXXifzkcGd4M1hJ69bz3foR5i2AwEMrfVcK3gyNd7ekPSlAhCLnR4yagBzGV9yjhnU3_2lKaVp6KhQttkXu8wJwz7r4BjK2KN0nR_NLZmW9afvEHJ9BzL0o6vVQarWeSSxgWjErliI-HdtsB95aQAdtLc30LgMiK5lDYuo0AB_2IDH73Buo7aJs5',
            },
            {
                'name': 'Marcus Grey', 'role': 'Technical Lead', 'order': 3,
                'description': 'Marcus bridges the gap between sculptural design and robust engineering, ensuring structural longevity.',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuCsz3OSd-3UT-WwGDX_8mH_7ggdksUxtdZOrBmhv3iqAyxftbWZmjYLXVcVd44gfJTvfQIT2NSMTkeW6KFuSWFv9GY5ijOnxVE6vmfN28VVNLpSMnpuGPZgOb6Zfxk-Se30WUdLQEbpuxjeQWPq5CyysWyYp-OhrjUFVvgKe2PAozNvm5ArgUFr2FAEJOEOJr3LbjUIXhiMxqmAT1i_7mBpQEMkEDi6TMaDS31aNKSRRCQyECh2KQlDxTuENyT--NLECLp_QxoiuXtG',
            },
            {
                'name': 'Sia Cheng', 'role': 'Strategy Partner', 'order': 4,
                'description': "Sia curates the firm's market positioning and ensures every digital estate serves a strategic brand purpose.",
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAtoXXx1I66RcIXQzofTFKRXK8e9e3x8WjLrs1vO7qZZe5iwBdXFWco5KNYkMtrjBrqeWXHzpZFP3keQldLcQx7CwvAbRKupitonSK0JIoXY6bhEdHuHbtEll8zLrSUqX5YMIQnQcjomTMm91c0GyyNDwz0GpXh1skDLsNyBWHVlr9BrmUmc0FllDuMBZVoqDAbbpShzLlnFi4Nej5RR8FM-TscuhZG3X-N98MyO9GcgEbmW-9fmHlgWipYpDzI_IDJRidT_3Zp3zQ3',
            },
        ]
        for m in members:
            TeamMember.objects.get_or_create(name=m['name'], defaults=m)
        self.stdout.write('  Team members seeded')

    def _seed_testimonials(self):
        Testimonial.objects.get_or_create(
            author_name='Julian Vane',
            defaults={
                'quote': 'ESTATE DIGITAL transformed our vision into a functional masterpiece. Their attention to detail is more akin to luxury tailoring than software development.',
                'author_role': 'Founder',
                'author_company': 'Meridian Group',
                'is_featured': True,
                'order': 1,
            },
        )
        self.stdout.write('  Testimonials seeded')

    def _seed_estate_principles(self):
        principles = [
            {'label': 'Structural Integrity', 'description': 'Code as foundation. We architect systems that endure technological shifts with grace.', 'order': 1},
            {'label': 'Materiality', 'description': 'We focus on digital texture\u2014the way a hover state feels like velvet, or a scroll feels like moving through a gallery.', 'order': 2},
            {'label': 'Atmosphere', 'description': "A digital experience should have its own climate. We curate light, shadow, and silence to define the brand's aura.", 'order': 3},
        ]
        for p in principles:
            EstatePrinciple.objects.get_or_create(label=p['label'], defaults=p)
        self.stdout.write('  Estate principles seeded')

    def _seed_office_locations(self):
        locations = [
            {
                'city': 'London',
                'address_line1': 'Bruton Place, Mayfair',
                'address_line2': 'W1J 6NP, United Kingdom',
                'email': 'london@estatedigital.com',
                'phone': '',
                'order': 1,
            },
            {
                'city': 'NYC',
                'address_line1': 'Crosby Street, Soho',
                'address_line2': 'NY 10012, United States',
                'email': 'nyc@estatedigital.com',
                'phone': '',
                'order': 2,
            },
        ]
        for loc in locations:
            OfficeLocation.objects.get_or_create(city=loc['city'], defaults=loc)
        self.stdout.write('  Office locations seeded')

    def _seed_project_nature_options(self):
        options = [
            {'label': 'Architectural Visualization', 'order': 1},
            {'label': 'Digital Experience', 'order': 2},
            {'label': 'Brand Strategy', 'order': 3},
            {'label': 'Full Service', 'order': 4},
        ]
        for o in options:
            ProjectNatureOption.objects.get_or_create(label=o['label'], defaults=o)
        self.stdout.write('  Project nature options seeded')

    def _seed_page_content(self):
        pages = [
            # HOME PAGE
            {
                'page_slug': 'home', 'section_key': 'hero', 'order': 1,
                'label': 'Crafting Digital Excellence',
                'title': 'ESTATE DIGITAL',
                'description': '',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuAK2WT9vnjIPJ5zGWQ5LJe90TmvvaF76LUoUydtuXowwn5pbJNVlqm4uPSenrpDqffeHNAQz3xaGC06QyVCdaC4ypwCGmmhh-hhA4FQ0Ygk35Nyw32Hbcu-azeigYBpClAC3fkP00x63F8DUrHOk7Z-vzMcadmsTiejOZTHKzD8yrfh0Op7pS4T4ADJGgXaJ-cUgy1ydkTyCO6PZbvRm-OCQOPKmSu46y1y2jUt8XpVuPj2pM51St0Br3JSQ13oV8gbdlcAr-kdF5cQ',
                'cta_text': 'INQUIRE NOW',
                'cta_link': '/contact',
            },
            {
                'page_slug': 'home', 'section_key': 'about_teaser', 'order': 2,
                'title': 'Building the Digital Estates of Tomorrow.',
                'description': 'We approach software development not as a service, but as craftsmanship. Our philosophy is rooted in the precision of high-end architecture\u2014where every line of code serves a structural purpose and every pixel contributes to a grander narrative.',
                'content_text': 'At ESTATE DIGITAL, we curate bespoke digital experiences for brands that demand authority and permanence. We don\'t just build apps; we engineer legacies.',
                'cta_text': 'The Monograph',
                'cta_link': '/about',
            },
            {
                'page_slug': 'home', 'section_key': 'services_teaser', 'order': 3,
                'label': 'Core Competencies',
                'title': '',
                'description': '',
            },
            {
                'page_slug': 'home', 'section_key': 'portfolio_teaser', 'order': 4,
                'title': 'Selected Works',
                'cta_text': 'View Full Archive',
                'cta_link': '/work',
            },
            {
                'page_slug': 'home', 'section_key': 'process', 'order': 5,
                'label': 'Our Methodology',
                'title': 'The Blueprint',
            },
            {
                'page_slug': 'home', 'section_key': 'contact_teaser', 'order': 7,
                'title': 'Start the Inquiry.',
                'description': 'For those seeking to establish a lasting digital presence, our studio is ready to translate your vision into architectural reality.',
            },
            # ABOUT PAGE
            {
                'page_slug': 'about', 'section_key': 'hero', 'order': 1,
                'label': 'Philosophy',
                'title': 'The Digital Estate.',
                'description': "Crafting virtual environments that command the same reverence as physical architecture. We don't build websites; we design legacies.",
            },
            {
                'page_slug': 'about', 'section_key': 'cinematic_image', 'order': 2,
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBj6ffRAmuFvtIRre20WLrx997-hqR0CgbJq7nLeBnolEltaW79fyYjpc0yRBlNzfsmP5bCD7YKve6KEjKvwYPdal170nqXhft5TscTx7vBsGNu5jfUtCau-gBdbDwOFD-5OM5FewVA_jozgiTtvvDo0rdAVxYbsfnJHBcQijFfu2X8r98JYtvQj2gHjgLdpeympgW77zJOQY3gCNcdnzAng8tS1wrfJXkSqCPJbfqdU2DRjKN3mnzSA7d1hc0J_x8MK7UtG6Zbgoda',
            },
            {
                'page_slug': 'about', 'section_key': 'vision', 'order': 3,
                'title': 'The Vision',
                'label': 'Founded MMXXIV \u2014 Estate Digital',
                'description': 'Our approach is rooted in the belief that digital space is the new prime real estate. Every pixel is a brick, every interaction a hallway.',
                'content_text': 'We reject the ephemeral nature of the modern web. Instead, we look to the masters of stone and light\u2014Scarpa, Zumthor, and Mies\u2014to inform our digital constructs. Our work is characterized by quiet confidence, intentional asymmetry, and a rigorous adherence to the grid.',
                'cta_text': 'Read our manifesto',
                'cta_link': '#',
            },
            {
                'page_slug': 'about', 'section_key': 'estate', 'order': 4,
                'title': 'The Estate',
                'image_url': 'https://lh3.googleusercontent.com/aida-public/AB6AXuBfLrWfqOw9lIid7P8Pact9xfhipcdXSfH8VNhgjT-Ue5-6gcfU741tX2FmjmF-GiWrIKKWxMffPhDHd2Tng3wa2FmaykFQKUMeCA3VKQ_u4o40zBF8D3P5urdTOjeYeynKoVQ6x0PGcVrnk6Hu0WKhcIL5zJ8pGd7FBX0p4avAsdeIz5BCX98KTVGrhbs2ii-3QartjSktwxB-JVKXi0z-j_hVxQCuKCViLAd0tPczpWemEunSXk30qkSRYvTSJeBengFzNnzyGkjF',
            },
            {
                'page_slug': 'about', 'section_key': 'architects', 'order': 5,
                'title': 'The Architects',
                'label': 'The Collective',
            },
            {
                'page_slug': 'about', 'section_key': 'cta', 'order': 6,
                'title': 'Ready to commission your estate?',
                'cta_text': 'Start a Project',
                'cta_link': '/contact',
            },
            # SERVICES PAGE
            {
                'page_slug': 'services', 'section_key': 'hero', 'order': 1,
                'label': 'The Digital Estate',
                'title': 'Architectural Excellence in Code.',
                'description': "We don't build websites. We curate digital environments that command attention and preserve prestige. Every pixel is a foundation stone; every line of code is a structural beam.",
                'image_url': 'https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2070&auto=format&fit=crop',
            },
            {
                'page_slug': 'services', 'section_key': 'method', 'order': 2,
                'label': 'The Process',
                'title': 'The Method',
            },
            {
                'page_slug': 'services', 'section_key': 'cta', 'order': 3,
                'title': 'Build your Legacy',
                'description': 'Connect with our architects to begin the curation of your digital presence.',
                'cta_text': 'Start a Project',
                'cta_link': '/contact',
            },
            # WORK PAGE
            {
                'page_slug': 'work', 'section_key': 'header', 'order': 1,
                'label': 'Archive 2024',
                'title': 'Curated Artifacts of Digital Excellence.',
                'description': 'A collection of high-end real estate monographs and architectural digital experiences tailored for the global elite.',
            },
            {
                'page_slug': 'work', 'section_key': 'quote', 'order': 2,
                'title': "We don't just build websites; we design digital legacies.",
            },
            # CONTACT PAGE
            {
                'page_slug': 'contact', 'section_key': 'hero', 'order': 1,
                'label': 'Direct Connection',
                'title': 'Start the Inquiry',
                'description': 'We transform architectural vision into digital reality. Every project begins with a conversation about space, intent, and precision.',
            },
            {
                'page_slug': 'contact', 'section_key': 'socials', 'order': 2,
                'title': 'Find us in the details.',
            },
        ]
        for pc in pages:
            PageContent.objects.get_or_create(
                page_slug=pc['page_slug'],
                section_key=pc['section_key'],
                defaults=pc,
            )
        self.stdout.write('  Page content seeded')
