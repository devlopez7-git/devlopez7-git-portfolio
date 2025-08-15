// Configura o menu mobile
const setupMobileMenu = () => {
    const menuToggle = document.querySelector('.menu-toggle');
    const nav = document.querySelector('nav');
    if (!menuToggle || !nav) return;

    menuToggle.setAttribute('aria-label', 'Alternar navegação');
    menuToggle.setAttribute('aria-expanded', 'false');

    const toggleMenu = () => {
        const isActive = menuToggle.classList.toggle('active');
        nav.classList.toggle('active');
        menuToggle.setAttribute('aria-expanded', isActive.toString());
        document.body.style.overflow = isActive ? 'hidden' : '';
    };

    menuToggle.addEventListener('click', toggleMenu);

    // Fecha o menu ao clicar fora
    document.addEventListener('click', (e) => {
        if (nav.classList.contains('active') && !nav.contains(e.target) && !menuToggle.contains(e.target)) {
            toggleMenu();
        }
    });

    // Fecha o menu ao clicar em links de navegação
    document.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            if (nav.classList.contains('active')) toggleMenu();
        });
    });
};
setupMobileMenu();