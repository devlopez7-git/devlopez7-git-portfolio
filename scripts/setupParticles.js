// Configura particles.js com lazy loading
const setupParticles = () => {
    const particlesElement = document.getElementById('particles-js');
    if (!particlesElement) return;

    const loadParticles = () => {
        if (window.particlesJS) {
            particlesJS('particles-js', {
                particles: {
                    number: { value: 60, density: { enable: true, value_area: 800 } },
                    color: { value: '#3B7302' }, // Cor verde
                    shape: { type: 'circle', stroke: { width: 0, color: '#000000' } },
                    opacity: { value: 0.7, random: true, anim: { enable: true, speed: 1, opacity_min: 0.1, sync: false } },
                    size: { value: 5, random: true, anim: { enable: true, speed: 2, size_min: 0.1, sync: false } },
                    line_linked: { enable: true, distance: 150, color: '#3B7302', opacity: 0.8, width: 1 },
                    move: {
                        enable: true,
                        speed: 1,
                        direction: 'none',
                        random: true,
                        straight: false,
                        out_mode: 'out',
                        bounce: false,
                        attract: { enable: false, rotateX: 600, rotateY: 1200 }
                    }
                },
                interactivity: {
                    detect_on: 'canvas',
                    events: { onhover: { enable: true, mode: 'grab' }, onclick: { enable: true, mode: 'push' }, resize: true },
                    modes: { grab: { distance: 140, line_linked: { opacity: 0.8 } }, push: { particles_nb: 3 } }
                },
                retina_detect: true
            });
        } else {
            console.warn('Particles.js não carregado.');
        }
    };

    // Carrega particles.js apenas quando visível
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            if (!window.particlesJS) {
                const script = document.createElement('script');
                script.src = 'https://cdn.jsdelivr.net/npm/particles.js@2.0.0/particles.min.js';
                script.async = true;
                script.onload = loadParticles;
                script.onerror = () => console.error('Falha ao carregar particles.js');
                document.body.appendChild(script);
            } else {
                loadParticles();
            }
            observer.disconnect();
        }
    }, { threshold: 0.1 });
    observer.observe(particlesElement);
};
setupParticles();