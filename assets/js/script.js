

document.addEventListener('DOMContentLoaded', () => {
    
    const categoryButtons = document.querySelectorAll('.category-btn');
    const menuSections = document.querySelectorAll('.menu-section');
    const categoryTitle = document.getElementById('category-title');
    const mobileToggle = document.getElementById('mobile-toggle');
    const sidebar = document.querySelector('.sidebar');

    
    const categoryData = {
        antojitos: {
            title: 'Antojitos',
            subtitle: 'Pequeños bocados llenos de tradición'
        },
        tacos: {
            title: 'Tacos',
            subtitle: 'El alma de la cocina mexicana'
        },
        platos: {
            title: 'Platos Fuertes',
            subtitle: 'Sabores que conquistan el paladar'
        },
        bebidas: {
            title: 'Bebidas',
            subtitle: 'Refrescantes y tradicionales'
        },
        postres: {
            title: 'Postres',
            subtitle: 'El dulce final perfecto'
        }
    };

    
    function changeCategory(category) {
        
        categoryButtons.forEach(btn => {
            btn.classList.remove('active');
            if (btn.dataset.category === category) {
                btn.classList.add('active');
            }
        });

        
        menuSections.forEach(section => {
            section.classList.add('hidden');
            if (section.dataset.section === category) {
                section.classList.remove('hidden');
            }
        });

        
        const data = categoryData[category];
        if (data) {
            categoryTitle.textContent = data.title;
            
            const subtitle = document.querySelector('.content-header__subtitle');
            if (subtitle) {
                subtitle.textContent = data.subtitle;
            }
        }

        
        if (window.innerWidth <= 768) {
            closeSidebar();
        }

        
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    }

    
    function openSidebar() {
        sidebar.classList.add('active');
        mobileToggle.querySelector('.mobile-toggle__icon').textContent = '✕';
        document.body.style.overflow = 'hidden';
    }

    
    function closeSidebar() {
        sidebar.classList.remove('active');
        mobileToggle.querySelector('.mobile-toggle__icon').textContent = '☰';
        document.body.style.overflow = '';
    }

    
    function toggleSidebar() {
        if (sidebar.classList.contains('active')) {
            closeSidebar();
        } else {
            openSidebar();
        }
    }

    
    categoryButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;
            changeCategory(category);
        });
    });

    
    if (mobileToggle) {
        mobileToggle.addEventListener('click', toggleSidebar);
    }

    
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !mobileToggle.contains(e.target)) {
                closeSidebar();
            }
        }
    });

    
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && sidebar.classList.contains('active')) {
            closeSidebar();
        }
    });

    
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768) {
            closeSidebar();
        }
    });

    
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.animationDelay = `${index * 0.1}s`;
                entry.target.classList.add('animate-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    
    document.querySelectorAll('.menu-item').forEach(item => {
        observer.observe(item);
    });

    
    if ('ontouchstart' in window) {
        document.querySelectorAll('.menu-item').forEach(item => {
            item.addEventListener('touchstart', function() {
                this.classList.add('touch-active');
            });
            item.addEventListener('touchend', function() {
                this.classList.remove('touch-active');
            });
        });
    }

});
