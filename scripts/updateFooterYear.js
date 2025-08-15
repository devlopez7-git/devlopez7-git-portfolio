// Força a rolagem para o topo ao carregar a página, desativando restauração de scroll
window.addEventListener('load', () => {
    window.history.scrollRestoration = 'manual'; // Desativa restauração automática do navegador
    window.scrollTo({ top: 0, behavior: 'auto' });
});



// Inicializa AOS (Animate on Scroll)
try {
    AOS.init({
        duration: 800,
        easing: 'ease',
        once: true,
        anchorPlacement: 'top-bottom'
    });
} catch (error) {
    console.warn('AOS não inicializado:', error);
}

// Atualiza o ano no rodapé
const updateFooterYear = () => {
    const yearElement = document.getElementById('currentYear');
    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }
};
updateFooterYear();