// Espera o DOM ser carregado completamente
document.addEventListener('DOMContentLoaded', function() {
    // Atualiza o ano atual no footer
    document.getElementById('currentYear').textContent = new Date().getFullYear();
    
    // Funcionalidade das abas
    const tabButtons = document.querySelectorAll('.tab-btn');
    const tabPanes = document.querySelectorAll('.tab-pane');
    
    tabButtons.forEach(button => {
        button.addEventListener('click', function() {
            // Remove a classe active de todos os botões
            tabButtons.forEach(btn => btn.classList.remove('active'));
            // Adiciona a classe active ao botão clicado
            this.classList.add('active');
            
            // Obtém o ID da aba a ser mostrada
            const tabId = this.getAttribute('data-tab');
            
            // Esconde todos os painéis de abas
            tabPanes.forEach(pane => pane.classList.remove('active'));
            
            // Mostra o painel correspondente
            document.getElementById(tabId).classList.add('active');
        });
    });
    
    // Rolagem suave para links de âncora
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80, // Ajuste para o cabeçalho fixo, se necessário
                    behavior: 'smooth'
                });
            }
        });
    });
    
    // Animação de entrada para elementos quando entram na viewport
    const animateOnScroll = function() {
        const elements = document.querySelectorAll('.feature-card, .tech-item, .doc-card');
        
        elements.forEach(element => {
            const elementPosition = element.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementPosition < windowHeight - 100) {
                element.style.opacity = '1';
                element.style.transform = 'translateY(0)';
            }
        });
    };
    
    // Inicialmente, define os elementos como invisíveis
    document.querySelectorAll('.feature-card, .tech-item, .doc-card').forEach(element => {
        element.style.opacity = '0';
        element.style.transform = 'translateY(20px)';
        element.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Executa a animação no carregamento e no scroll
    window.addEventListener('load', animateOnScroll);
    window.addEventListener('scroll', animateOnScroll);
    
    // Placeholder para imagens (caso as imagens reais não estejam disponíveis)
    const placeholderImages = document.querySelectorAll('img[src*="videos/"]');
    placeholderImages.forEach(img => {
        // Verifica se a imagem falhou ao carregar
        img.addEventListener('error', function() {
            // Substitui por um placeholder colorido com texto
            const canvas = document.createElement('canvas');
            const ctx = canvas.getContext('2d');
            
            // Define o tamanho do canvas
            canvas.width = this.width || 300;
            canvas.height = this.height || 200;
            
            // Preenche o fundo
            if (this.src.includes('mobile')) {
                ctx.fillStyle = '#e4f1f9';
                canvas.width = 200;
                canvas.height = 350;
            } else {
                ctx.fillStyle = '#c5e4f3';
                canvas.width = 350;
                canvas.height = 200;
            }
            ctx.fillRect(0, 0, canvas.width, canvas.height);
            
            // Adiciona texto
            ctx.fillStyle = '#3498db';
            ctx.font = '16px Fredoka, sans-serif';
            ctx.textAlign = 'center';
            ctx.textBaseline = 'middle';
            
            const text = this.src.includes('mobile') ? 'Visualização Mobile' : 'Visualização Desktop';
            ctx.fillText(text, canvas.width / 2, canvas.height / 2);
            
            // Substitui a imagem pelo canvas
            this.src = canvas.toDataURL();
        });
    });
});