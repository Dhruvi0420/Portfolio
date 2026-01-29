document.addEventListener('DOMContentLoaded', function() {
    // Preloader
    const preloader = document.createElement('div');
    preloader.className = 'preloader';
    preloader.innerHTML = '<div class="loader"></div>';
    document.body.prepend(preloader);

    // Hide preloader when page is loaded
    window.addEventListener('load', function() {
        preloader.style.display = 'none';
        document.body.style.overflow = 'auto';
    });

    // Mobile menu toggle
    const hamburger = document.querySelector('.hamburger');
    const navLinks = document.querySelector('.nav-links');

    if (hamburger) {
        hamburger.addEventListener('click', function() {
            this.classList.toggle('active');
            navLinks.classList.toggle('active');
        });
    }

    // Close mobile menu when clicking on a nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            if (navLinks.classList.contains('active')) {
                hamburger.classList.remove('active');
                navLinks.classList.remove('active');
            }
        });
    });

    // Sticky header on scroll
    const header = document.querySelector('.header');
    let lastScroll = 0;

    window.addEventListener('scroll', function() {
        const currentScroll = window.pageYOffset;
        
        if (currentScroll <= 0) {
            header.classList.remove('scroll-up');
            return;
        }
        
        if (currentScroll > lastScroll && !header.classList.contains('scroll-down')) {
            // Scroll down
            header.classList.remove('scroll-up');
            header.classList.add('scroll-down');
        } else if (currentScroll < lastScroll && header.classList.contains('scroll-down')) {
            // Scroll up
            header.classList.remove('scroll-down');
            header.classList.add('scroll-up');
        }
        
        lastScroll = currentScroll;
    });

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Active navigation link on scroll
    const sections = document.querySelectorAll('section');
    const navItems = document.querySelectorAll('.nav-links a');

    function setActiveNavItem() {
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            if (window.pageYOffset >= sectionTop - 200) {
                current = '#' + section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === current) {
                item.classList.add('active');
            }
        });
    }

    window.addEventListener('scroll', setActiveNavItem);
    setActiveNavItem();

    // Appearance (Light/Dark)
    const appearanceToggle = document.getElementById('appearance-toggle');
    if (appearanceToggle) {
        const THEME_KEY = 'theme';
        const savedTheme = localStorage.getItem(THEME_KEY);
        const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
        const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');

        document.documentElement.setAttribute('data-theme', initialTheme);
        updateAppearanceIcon(initialTheme);

        appearanceToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme') || 'light';
            const nextTheme = currentTheme === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', nextTheme);
            localStorage.setItem(THEME_KEY, nextTheme);
            updateAppearanceIcon(nextTheme);
        });
    }

    function updateAppearanceIcon(theme) {
        const icon = appearanceToggle ? appearanceToggle.querySelector('i') : null;
        if (!icon) return;
        if (theme === 'dark') {
            icon.className = 'fas fa-sun';
        } else {
            icon.className = 'fas fa-moon';
        }
    }

    // Navbar Search
    const navSearchForm = document.querySelector('.nav-search');
    const navSearchInput = document.getElementById('nav-search-input');
    if (navSearchForm && navSearchInput) {
        navSearchForm.addEventListener('submit', function(e) {
            e.preventDefault();
            const q = (navSearchInput.value || '').trim().toLowerCase();
            if (!q) return;

            const match = findBestSearchTarget(q);
            if (match) {
                const top = match.getBoundingClientRect().top + window.pageYOffset - 90;
                window.scrollTo({ top, behavior: 'smooth' });
                highlightSearchTarget(match);
            }
        });
    }

    function findBestSearchTarget(query) {
        const sections = Array.from(document.querySelectorAll('section[id]'));
        const headings = Array.from(document.querySelectorAll('h1, h2, h3'));

        const byId = sections.find(s => (s.id || '').toLowerCase().includes(query));
        if (byId) return byId;

        const byHeading = headings.find(h => (h.textContent || '').toLowerCase().includes(query));
        if (byHeading) return byHeading;

        const blogCards = Array.from(document.querySelectorAll('.blog-card'));
        const byBlog = blogCards.find(c => (c.textContent || '').toLowerCase().includes(query));
        if (byBlog) return byBlog;

        return null;
    }

    function highlightSearchTarget(el) {
        document.querySelectorAll('.search-highlight').forEach(node => node.classList.remove('search-highlight'));
        el.classList.add('search-highlight');
        window.setTimeout(() => el.classList.remove('search-highlight'), 1800);
    }

    // Portfolio filtering
    const filterButtons = document.querySelectorAll('.filter-btn');
    const portfolioItems = [];

    // Sample portfolio items (replace with your actual portfolio items)
    const portfolioData = [
        { id: 1, category: 'web', title: 'Web Project 1', image: 'images/portfolio/1.jpg' },
        { id: 2, category: 'app', title: 'App Project 1', image: 'images/portfolio/2.jpg' },
        { id: 3, category: 'design', title: 'Design Project 1', image: 'images/portfolio/3.jpg' },
        { id: 4, category: 'web', title: 'Web Project 2', image: 'images/portfolio/4.jpg' },
        { id: 5, category: 'app', title: 'App Project 2', image: 'images/portfolio/5.jpg' },
        { id: 6, category: 'design', title: 'Design Project 2', image: 'images/portfolio/6.jpg' },
    ];

    // Initialize portfolio grid
    function initPortfolio() {
        const portfolioGrid = document.querySelector('.portfolio-grid');
        if (!portfolioGrid) return;

        portfolioGrid.innerHTML = '';
        
        portfolioData.forEach(item => {
            const portfolioItem = document.createElement('div');
            portfolioItem.className = `portfolio-item ${item.category}`;
            portfolioItem.setAttribute('data-category', item.category);
            portfolioItem.setAttribute('data-aos', 'fade-up');
            
            portfolioItem.innerHTML = `
                <div class="portfolio-img-container">
                    <img src="${item.image}" alt="${item.title}" class="portfolio-img">
                    <div class="portfolio-overlay">
                        <h3>${item.title}</h3>
                        <p>${item.category}</p>
                        <a href="#" class="btn btn-primary">View Project</a>
                    </div>
                </div>
            `;
            
            portfolioGrid.appendChild(portfolioItem);
            portfolioItems.push(portfolioItem);
        });
    }

    // Filter portfolio items
    function filterPortfolio(category) {
        portfolioItems.forEach(item => {
            if (category === 'all' || item.getAttribute('data-category') === category) {
                item.style.display = 'block';
            } else {
                item.style.display = 'none';
            }
        });
    }

    // Initialize portfolio if the section exists
    if (document.querySelector('#portfolio')) {
        initPortfolio();
        
        // Add click event listeners to filter buttons
        filterButtons.forEach(button => {
            button.addEventListener('click', function() {
                // Remove active class from all buttons
                filterButtons.forEach(btn => btn.classList.remove('active'));
                // Add active class to clicked button
                this.classList.add('active');
                // Filter portfolio items
                const filterValue = this.getAttribute('data-filter');
                filterPortfolio(filterValue);
            });
        });
    }

    // Form submission
    const contactForm = document.querySelector('.contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Get form data
            const formData = new FormData(this);
            const formValues = Object.fromEntries(formData.entries());
            
            // Here you would typically send the form data to a server
            console.log('Form submitted:', formValues);
            
            // Show success message
            alert('Thank you for your message! I will get back to you soon.');
            
            // Reset form
            this.reset();
        });
    }

    // Animate elements on scroll
    function animateOnScroll() {
        const elements = document.querySelectorAll('.fadeInUp');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const screenPosition = window.innerHeight / 1.3;
            
            if (elementPosition < screenPosition) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    }

    // Add animation classes to sections
    document.querySelectorAll('section').forEach(section => {
        section.style.opacity = '0';
        section.style.transform = 'translateY(30px)';
        section.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    });

    // Initial animation on page load
    setTimeout(() => {
        document.querySelectorAll('section').forEach(section => {
            section.classList.add('fadeInUp');
        });
        animateOnScroll();
    }, 500);

    // Animate on scroll
    window.addEventListener('scroll', animateOnScroll);

    // Add current year to footer
    const yearElement = document.querySelector('footer p');
    if (yearElement) {
        const currentYear = new Date().getFullYear();
        yearElement.textContent = yearElement.textContent.replace('2024', currentYear);
    }
});
