// Configura o botão de voltar ao topo
import debounce from './utils/debounce.js'; // Importa a função debounce
const setupBackToTop = () => {
    const backToTopBtn = document.querySelector('.back-to-top');
    if (!backToTopBtn) return;

    backToTopBtn.setAttribute('aria-label', 'Voltar ao topo');
    backToTopBtn.addEventListener('click', () => {
        window.scrollTo({ top: 0, behavior: 'smooth' });
    });

    window.addEventListener('scroll', debounce(() => {
        backToTopBtn.classList.toggle('show', window.pageYOffset > 300);
    }, 100));
};
setupBackToTop();