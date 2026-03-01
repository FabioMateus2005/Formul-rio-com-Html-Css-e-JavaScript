document.addEventListener('DOMContentLoaded', function() {
    const form = document.getElementById('contact-form');

    form.addEventListener('submit', function(event) {
        // Impede o envio padrão do formulário para validarmos primeiro
        event.preventDefault();

        if (validateForm()) {
            // Se o formulário for válido, você pode enviá-lo aqui.
            // Por exemplo, usando a API Fetch para um backend.
            alert('Formulário enviado com sucesso!');
            form.reset(); // Limpa o formulário
            clearErrors();
        }
    });

    function validateForm() {
        let isValid = true;
        clearErrors();

        const name = document.getElementById('name');
        const email = document.getElementById('email');
        const subject = document.getElementById('subject');
        const message = document.getElementById('message');

        // Validação do Nome
        if (name.value.trim() === '') {
            showError(name, 'O campo nome é obrigatório.');
            isValid = false;
        }

        // Validação do E-mail
        if (email.value.trim() === '') {
            showError(email, 'O campo e-mail é obrigatório.');
            isValid = false;
        } else if (!isValidEmail(email.value.trim())) {
            showError(email, 'Por favor, insira um e-mail válido.');
            isValid = false;
        }

        // Validação do Assunto
        if (subject.value.trim() === '') {
            showError(subject, 'O campo assunto é obrigatório.');
            isValid = false;
        }

        // Validação da Mensagem
        if (message.value.trim() === '') {
            showError(message, 'O campo mensagem é obrigatório.');
            isValid = false;
        }

        return isValid;
    }

    function showError(input, message) {
        const formGroup = input.parentElement;
        const errorMessage = formGroup.querySelector('.error-message');

        formGroup.classList.add('error');
        errorMessage.textContent = message;
    }

    function clearErrors() {
        const errorGroups = document.querySelectorAll('.form-group.error');
        errorGroups.forEach(group => {
            group.classList.remove('error');
            const errorMessage = group.querySelector('.error-message');
            errorMessage.textContent = '';
        });
    }

    function isValidEmail(email) {
        // Expressão regular simples para validação de e-mail
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }
});
