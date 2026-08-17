document.addEventListener('DOMContentLoaded', () => {
    
    // --- Theme Toggle (Dark/Light) ---
    const themeToggle = document.getElementById('themeToggle');
    const currentTheme = localStorage.getItem('theme') || 'dark';
    
    if (currentTheme === 'light') {
        document.body.setAttribute('data-theme', 'light');
        if(themeToggle) themeToggle.innerHTML = '<i class="bi bi-moon-stars"></i>';
    } else {
        document.body.setAttribute('data-theme', 'dark');
        if(themeToggle) themeToggle.innerHTML = '<i class="bi bi-sun"></i>';
    }

    if (themeToggle) {
        themeToggle.addEventListener('click', (e) => {
            e.preventDefault();
            let theme = document.body.getAttribute('data-theme');
            if (theme === 'dark') {
                document.body.setAttribute('data-theme', 'light');
                localStorage.setItem('theme', 'light');
                themeToggle.innerHTML = '<i class="bi bi-moon-stars"></i>';
            } else {
                document.body.setAttribute('data-theme', 'dark');
                localStorage.setItem('theme', 'dark');
                themeToggle.innerHTML = '<i class="bi bi-sun"></i>';
            }
            updateChartsTheme();
        });
    }

    // --- RTL Toggle ---
    const rtlToggle = document.getElementById('rtlToggle');
    const currentDir = localStorage.getItem('dir') || 'ltr';
    if(currentDir === 'rtl') {
        document.body.setAttribute('dir', 'rtl');
    }

    if(rtlToggle) {
        rtlToggle.addEventListener('click', (e) => {
            e.preventDefault();
            let dir = document.body.getAttribute('dir');
            if(dir === 'ltr' || !dir) {
                document.body.setAttribute('dir', 'rtl');
                localStorage.setItem('dir', 'rtl');
            } else {
                document.body.setAttribute('dir', 'ltr');
                localStorage.setItem('dir', 'ltr');
            }
        });
    }

    // --- Sidebar Toggle for Mobile ---
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebarClose = document.getElementById('sidebarClose');
    const sidebar = document.getElementById('sidebar');
    if (sidebarToggle && sidebar) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('show');
        });
    }
    if (sidebarClose && sidebar) {
        sidebarClose.addEventListener('click', () => {
            sidebar.classList.remove('show');
        });
    }
    // Auto-close sidebar on mobile/tablet when a link is clicked
    if (sidebar) {
        const sidebarLinks = sidebar.querySelectorAll('.nav-link');
        sidebarLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (window.innerWidth < 1200) {
                    sidebar.classList.remove('show');
                }
            });
        });
    }

    // --- Mobile Menu Scroll Lock ---
    const navbarNav = document.getElementById('navbarNav');
    if (navbarNav) {
        navbarNav.addEventListener('show.bs.collapse', () => {
            document.body.style.overflow = 'hidden';
        });
        navbarNav.addEventListener('hidden.bs.collapse', () => {
            document.body.style.overflow = '';
        });
    }

    // --- Scroll Reveal Animations ---
    const revealElements = document.querySelectorAll('.fade-up');
    const revealOnScroll = () => {
        const windowHeight = window.innerHeight;
        const elementVisible = 80;
        
        revealElements.forEach(el => {
            const elementTop = el.getBoundingClientRect().top;
            if (elementTop < windowHeight - elementVisible) {
                el.classList.add('visible');
            }
        });
    };
    window.addEventListener('scroll', revealOnScroll);
    revealOnScroll();

    // --- Back to Top Button ---
    const footer = document.querySelector('footer');
    if (footer && !document.querySelector('.back-to-top')) {
        const backToTop = document.createElement('a');
        backToTop.href = '#';
        backToTop.className = 'back-to-top';
        backToTop.setAttribute('aria-label', 'Back to top');
        backToTop.innerHTML = '<i class="bi bi-arrow-up"></i>';
        document.body.appendChild(backToTop);

        const toggleBackToTop = () => {
            if (window.scrollY > 250) {
                backToTop.classList.add('show');
            } else {
                backToTop.classList.remove('show');
            }
        };

        window.addEventListener('scroll', toggleBackToTop);
        toggleBackToTop();

        backToTop.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    }

    // --- Counter Animations ---
    const counters = document.querySelectorAll('.counter-value');
    counters.forEach(counter => {
        const updateCount = () => {
            const target = +counter.getAttribute('data-target');
            const count = +counter.innerText;
            const inc = target / 100;

            if (count < target) {
                counter.innerText = Math.ceil(count + inc);
                setTimeout(updateCount, 20);
            } else {
                counter.innerText = target;
            }
        };
        
        const observer = new IntersectionObserver((entries) => {
            if(entries[0].isIntersecting) {
                updateCount();
                observer.disconnect();
            }
        });
        observer.observe(counter);
    });

    // --- Interactive Design Transformation Step Switcher ---
    const stepBtns = document.querySelectorAll('.step-btn');
    const heroImage = document.getElementById('transformationHeroImg');
    const heroBadgeText = document.getElementById('transformationBadge');
    
    if (stepBtns.length > 0 && heroImage) {
        const stepData = [
            {
                img: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=800&q=80",
                badge: "Step 1: Upload Vector Artwork File"
            },
            {
                img: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?auto=format&fit=crop&w=800&q=80",
                badge: "Step 2: Customize Color & Placement"
            },
            {
                img: "https://images.unsplash.com/photo-1521572267360-ee0c2909d518?auto=format&fit=crop&w=800&q=80",
                badge: "Step 3: Preview 3D Digital Mockup"
            },
            {
                img: "https://images.unsplash.com/photo-1503342217505-b0a15ec3261c?auto=format&fit=crop&w=800&q=80",
                badge: "Step 4: Printed Product Delivered to Customer"
            }
        ];

        stepBtns.forEach((btn, index) => {
            btn.addEventListener('click', () => {
                stepBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                
                heroImage.style.opacity = '0.3';
                setTimeout(() => {
                    heroImage.src = stepData[index].img;
                    if(heroBadgeText) heroBadgeText.innerText = stepData[index].badge;
                    heroImage.style.opacity = '1';
                }, 200);
            });
        });
    }

    // --- Initialize Charts if Chart.js is present ---
    initCharts();

});

let charts = [];
function initCharts() {
    if (typeof Chart === 'undefined') return;

    Chart.defaults.color = getComputedStyle(document.body).getPropertyValue('--text-secondary').trim();
    Chart.defaults.font.family = getComputedStyle(document.body).getPropertyValue('--font-body').trim();

    const vulnCtx = document.getElementById('vulnChart');
    if (vulnCtx) {
        charts.push(new Chart(vulnCtx, {
            type: 'doughnut',
            data: {
                labels: ['T-Shirts & Apparel', 'Ceramic Mugs', 'Tote Bags & Accessories', 'Caps & Hoodies'],
                datasets: [{
                    data: [45, 25, 20, 10],
                    backgroundColor: [
                        '#FF5A36', // Vibrant Orange
                        '#FF8A65', // Lighter Orange
                        '#242424', // Dark Neutral
                        '#737373'  // Muted
                    ],
                    borderWidth: 0,
                    hoverOffset: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { position: 'bottom' }
                },
                cutout: '70%'
            }
        }));
    }

    const gasCtx = document.getElementById('gasChart');
    if (gasCtx) {
        charts.push(new Chart(gasCtx, {
            type: 'bar',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],
                datasets: [{
                    label: 'Gross Sales ($)',
                    data: [14200, 19800, 26500, 34000, 31200, 42800],
                    backgroundColor: 'rgba(255, 90, 54, 0.25)',
                    borderColor: '#FF5A36',
                    borderWidth: 1
                }, {
                    label: 'Creator Profit ($)',
                    data: [8900, 12600, 17200, 22400, 20100, 28500],
                    backgroundColor: '#FF5A36',
                    borderRadius: 4
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                scales: {
                    y: { beginAtZero: true, grid: { color: 'rgba(255,90,54,0.08)' } },
                    x: { grid: { display: false } }
                }
            }
        }));
    }
}

function updateChartsTheme() {
    if (typeof Chart === 'undefined') return;
    const isLight = document.body.getAttribute('data-theme') === 'light';
    const textColor = isLight ? '#737373' : '#A3A3A3';
    const gridColor = isLight ? 'rgba(0,0,0,0.06)' : 'rgba(255,255,255,0.06)';

    Chart.defaults.color = textColor;
    charts.forEach(chart => {
        if(chart.options.scales && chart.options.scales.y) {
            chart.options.scales.y.grid.color = gridColor;
        }
        chart.update();
    });
}

function togglePasswordVisibility(inputId, btnElement) {
    const input = document.getElementById(inputId);
    if (!input) return;
    const icon = btnElement ? btnElement.querySelector('i') : null;
    if (input.type === 'password') {
        input.type = 'text';
        if (icon) {
            icon.classList.remove('bi-eye-slash');
            icon.classList.add('bi-eye');
        }
    } else {
        input.type = 'password';
        if (icon) {
            icon.classList.remove('bi-eye');
            icon.classList.add('bi-eye-slash');
        }
    }
}
