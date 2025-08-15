// Configura efeito de digitação otimizado
const setupTypewriter = () => {
    const typewriter = document.querySelector('.typewriter');
    if (!typewriter) return;

    const phrases = [
        'Dev Full Stack',
        'Apaixonado por Tech',
        '3 anos de experiência',
    ];
    let phraseIndex = 0;
    let charIndex = 1; // Começa no 1 para já exibir a primeira letra
    let isDeleting = false;

    // Exibe a primeira letra imediatamente
    typewriter.textContent = phrases[phraseIndex].substring(0, charIndex);

    const type = () => {
        const currentPhrase = phrases[phraseIndex];

        if (isDeleting) {
            typewriter.textContent = currentPhrase.substring(0, charIndex--);
            if (charIndex < 0) {
                isDeleting = false;
                phraseIndex = (phraseIndex + 1) % phrases.length;
                charIndex = 1;
                typewriter.textContent = phrases[phraseIndex].substring(0, charIndex);
                setTimeout(type, 10);
            } else {
                setTimeout(type, 50);
            }
        } else {
            typewriter.textContent = currentPhrase.substring(0, charIndex++);
            if (charIndex > currentPhrase.length) {
                isDeleting = true;
                setTimeout(type, 2000);
            } else {
                setTimeout(type, 100);
            }
        }
    };

    // Inicia o loop
    setTimeout(type, 0); // Pequeno atraso para suavidade inicial
};
setupTypewriter();