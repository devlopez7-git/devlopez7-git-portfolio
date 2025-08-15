document.addEventListener("DOMContentLoaded", () => {
    // Elementos do carrossel
    const carousel = document.querySelector(".carousel");
    const carouselTrack = carousel.querySelector(".carousel-track");
    const slides = carousel.querySelectorAll(".carousel-slide");
    const prevButton = carousel.querySelector(".carousel-button.prev");
    const nextButton = carousel.querySelector(".carousel-button.next");
    const indicators = carousel.querySelectorAll(".indicator");
    const progressFill = carousel.querySelector(".progress-fill");
    
    // Variáveis de controle
    let currentIndex = 0;
    let touchStartX = 0;
    let touchEndX = 0;
    const slideCount = slides.length;
    
    // Inicialização
    function initCarousel() {
        updateCarousel();
        setupEventListeners();
    }
    
    // Atualiza o carrossel para o slide atual
    function updateCarousel() {
        // Atualiza a posição do track
        carouselTrack.style.transform = `translateX(-${currentIndex * 100}%)`;
        
        // Atualiza classes ativas
        slides.forEach((slide, index) => {
            slide.classList.toggle("active", index === currentIndex);
            slide.setAttribute("aria-hidden", index !== currentIndex);
        });
        
        // Atualiza indicadores
        indicators.forEach((indicator, index) => {
            indicator.classList.toggle("active", index === currentIndex);
        });
        
        // Atualiza barra de progresso
        updateProgressBar();
    }
    
    // Atualiza a barra de progresso
    function updateProgressBar() {
        const progressPercentage = ((currentIndex + 1) / slideCount) * 100;
        progressFill.style.width = `${progressPercentage}%`;
    }
    
    // Navegação para o próximo slide
    function goToNextSlide() {
        currentIndex = (currentIndex + 1) % slideCount;
        updateCarousel();
    }
    
    // Navegação para o slide anterior
    function goToPrevSlide() {
        currentIndex = (currentIndex - 1 + slideCount) % slideCount;
        updateCarousel();
    }
    
    // Navegação para um slide específico
    function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
    }
    
    // Manipuladores de eventos de toque
    function handleTouchStart(e) {
        touchStartX = e.changedTouches[0].screenX;
    }
    
    function handleTouchEnd(e) {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }
    
    // Lógica de swipe
    function handleSwipe() {
        const swipeThreshold = 50;
        const swipeDistance = touchEndX - touchStartX;
        
        if (Math.abs(swipeDistance) > swipeThreshold) {
            if (swipeDistance < 0) {
                goToNextSlide();
            } else {
                goToPrevSlide();
            }
        }
    }
    
    // Configura todos os event listeners
    function setupEventListeners() {
        // Botões de navegação
        prevButton.addEventListener("click", goToPrevSlide);
        nextButton.addEventListener("click", goToNextSlide);
        
        // Indicadores
        indicators.forEach((indicator, index) => {
            indicator.addEventListener("click", () => goToSlide(index));
        });
        
        // Eventos de toque para dispositivos móveis
        carouselTrack.addEventListener("touchstart", handleTouchStart, { passive: true });
        carouselTrack.addEventListener("touchend", handleTouchEnd, { passive: true });
        
        // Teclas de seta para navegação
        document.addEventListener("keydown", (e) => {
            if (e.key === "ArrowLeft") {
                goToPrevSlide();
            } else if (e.key === "ArrowRight") {
                goToNextSlide();
            }
        });
    }
    
    // Inicializa o carrossel
    initCarousel();
});