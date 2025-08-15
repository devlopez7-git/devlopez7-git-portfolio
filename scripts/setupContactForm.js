// Configura o formulário de contato com redirecionamento para WhatsApp
const setupContactForm = () => {
    const contactForm = document.getElementById('contactForm');
    if (!contactForm) return;

    contactForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const submitBtn = contactForm.querySelector('.btn-submit');
        const name = contactForm.querySelector('input[name="name"]').value.trim();
        const email = contactForm.querySelector('input[name="email"]').value.trim();
        const subject = contactForm.querySelector('input[name="subject"]').value.trim();
        const message = contactForm.querySelector('textarea[name="message"]').value.trim();

        // Validação dos campos
        if (!name || !email || !subject || !message) {
            alert('Por favor, preencha todos os campos.');
            return;
        }
        if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            alert('Por favor, insira um email válido.');
            return;
        }

        submitBtn.disabled = true;
        submitBtn.textContent = 'Enviando...';

        try {
            // Substitua pelo seu número de WhatsApp no formato internacional (ex.: +5511999999999)
            const phoneNumber = '+5511973009541';

            // Formata a mensagem para o WhatsApp
            const formattedMessage = encodeURIComponent(
                `Nova mensagem do formulário de contato\n` +
                `Nome: ${name}\n` +
                `Email: ${email}\n` +
                `Assunto: ${subject}\n` +
                `Mensagem: ${message}`
            );

            // Cria o link do WhatsApp usando a API do WhatsApp
            const whatsappLink = `https://api.whatsapp.com/send?phone=${phoneNumber}&text=${formattedMessage}`;

            // Abre o link em uma nova aba
            window.open(whatsappLink, '_blank');

            // Reseta o formulário após o envio
            setTimeout(() => {
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.textContent = 'Enviar Mensagem';
            }, 1000);
        } catch (error) {
            console.error('Erro ao redirecionar para o WhatsApp:', error);
            alert('Erro ao enviar a mensagem. Tente novamente.');
            submitBtn.disabled = false;
            submitBtn.textContent = 'Enviar Mensagem';
        }
    });
};
setupContactForm();