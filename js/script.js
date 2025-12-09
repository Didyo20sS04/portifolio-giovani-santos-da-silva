// ===================================
// PORTFÓLIO PESSOAL - JAVASCRIPT
// Giovani
// ===================================

// Aguarda o carregamento completo do DOM antes de executar
document.addEventListener('DOMContentLoaded', function() {
    
    // ===================================
    // MENU MOBILE (HAMBURGER)
    // ===================================
    
    const hamburger = document.querySelector('.hamburger');
    const navMenu = document.querySelector('.nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    // Abre/fecha menu mobile ao clicar no hamburguer
    if (hamburger) {
        hamburger.addEventListener('click', function() {
            navMenu.classList.toggle('ativo');
            
            // Adiciona animação no ícone hamburguer
            this.classList.toggle('ativo');
        });
    }
    
    // Fecha o menu ao clicar em qualquer link
    navLinks.forEach(link => {
        link.addEventListener('click', function() {
            navMenu.classList.remove('ativo');
            if (hamburger) {
                hamburger.classList.remove('ativo');
            }
        });
    });
    
    // Fecha menu ao clicar fora dele
    document.addEventListener('click', function(event) {
        const isClickInside = navMenu.contains(event.target) || 
                            hamburger.contains(event.target);
        
        if (!isClickInside && navMenu.classList.contains('ativo')) {
            navMenu.classList.remove('ativo');
            if (hamburger) {
                hamburger.classList.remove('ativo');
            }
        }
    });
    
    // ===================================
    // DESTACA LINK ATIVO NO MENU
    // ===================================
    
    // Pega o nome da página atual
    const paginaAtual = window.location.pathname.split('/').pop() || 'index.html';
    
    // Adiciona classe 'active' no link correspondente
    navLinks.forEach(link => {
        const href = link.getAttribute('href');
        if (href === paginaAtual || 
            (paginaAtual === 'index.html' && href === 'sobre.html')) {
            link.classList.add('active');
        }
    });
    
    // ===================================
    // VALIDAÇÃO DO FORMULÁRIO DE CONTATO
    // ===================================
    
    const formulario = document.getElementById('form-contato');
    
    if (formulario) {
        formulario.addEventListener('submit', function(event) {
            event.preventDefault(); // Previne envio padrão
            
            // Limpa mensagens de erro anteriores
            limparErros();
            
            // Valida todos os campos
            const campoNome = document.getElementById('nome');
            const campoEmail = document.getElementById('email');
            const campoMensagem = document.getElementById('mensagem');
            
            let formularioValido = true;
            
            // Valida nome
            if (!validarNome(campoNome.value)) {
                mostrarErro('nome', 'Digite seu nome completo (nome e sobrenome)');
                formularioValido = false;
            }
            
            // Valida email
            if (!validarEmail(campoEmail.value)) {
                mostrarErro('email', 'Por favor, insira um e-mail válido (ex: email@dominio.com)');
                formularioValido = false;
            }
            
            // Valida mensagem
            if (!validarMensagem(campoMensagem.value)) {
                mostrarErro('mensagem', 'Por favor, escreva uma mensagem com pelo menos 10 caracteres');
                formularioValido = false;
            }
            
            // Se tudo estiver válido, simula envio
            if (formularioValido) {
                simularEnvioFormulario();
            }
        });
        
        // Validação em tempo real (ao sair do campo)
        const campos = formulario.querySelectorAll('input, textarea');
        campos.forEach(campo => {
            campo.addEventListener('blur', function() {
                validarCampo(this);
            });
        });
    }
    
    // ===================================
    // FUNÇÕES DE VALIDAÇÃO
    // ===================================
    
    /**
     * Valida se o nome tem pelo menos 2 palavras (nome e sobrenome)
     * Cada palavra deve ter pelo menos 2 caracteres
     */
    function validarNome(nome) {
        nome = nome.trim();
        
        // Separa por espaços e remove strings vazias
        const palavras = nome.split(' ').filter(palavra => palavra.length > 0);
        
        // Deve ter pelo menos 2 palavras
        // E cada palavra deve ter pelo menos 2 caracteres
        return palavras.length >= 2 && palavras.every(p => p.length >= 2);
    }
    
    /**
     * Valida formato de e-mail usando regex
     * Formato aceito: usuario@dominio.com
     */
    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email.trim());
    }
    
    /**
     * Valida se a mensagem tem pelo menos 10 caracteres
     */
    function validarMensagem(mensagem) {
        mensagem = mensagem.trim();
        return mensagem.length >= 10;
    }
    
    /**
     * Valida um campo específico
     */
    function validarCampo(campo) {
        const id = campo.id;
        const valor = campo.value;
        let valido = true;
        let mensagem = '';
        
        switch(id) {
            case 'nome':
                if (!validarNome(valor)) {
                    valido = false;
                    mensagem = 'Digite seu nome completo (nome e sobrenome)';
                }
                break;
            case 'email':
                if (!validarEmail(valor)) {
                    valido = false;
                    mensagem = 'E-mail inválido';
                }
                break;
            case 'mensagem':
                if (!validarMensagem(valor)) {
                    valido = false;
                    mensagem = 'Mensagem muito curta (mínimo 10 caracteres)';
                }
                break;
        }
        
        if (!valido) {
            mostrarErro(id, mensagem);
        } else {
            limparErro(id);
        }
    }
    
    /**
     * Mostra mensagem de erro em um campo específico
     */
    function mostrarErro(campoId, mensagem) {
        const campo = document.getElementById(campoId);
        const erroSpan = document.getElementById(campoId + '-erro');
        
        if (campo && erroSpan) {
            campo.classList.add('erro');
            erroSpan.textContent = mensagem;
        }
    }
    
    /**
     * Limpa erro de um campo específico
     */
    function limparErro(campoId) {
        const campo = document.getElementById(campoId);
        const erroSpan = document.getElementById(campoId + '-erro');
        
        if (campo && erroSpan) {
            campo.classList.remove('erro');
            erroSpan.textContent = '';
        }
    }
    
    /**
     * Limpa todas as mensagens de erro
     */
    function limparErros() {
        const camposErro = document.querySelectorAll('.erro');
        const mensagensErro = document.querySelectorAll('.mensagem-erro');
        
        camposErro.forEach(campo => campo.classList.remove('erro'));
        mensagensErro.forEach(mensagem => mensagem.textContent = '');
    }
    
    /**
     * Simula o envio do formulário
     */
    function simularEnvioFormulario() {
        const btnEnviar = formulario.querySelector('.btn-enviar');
        const textoOriginal = btnEnviar.textContent;
        
        // Desabilita o botão durante o "envio"
        btnEnviar.disabled = true;
        btnEnviar.textContent = 'Enviando...';
        
        // Simula delay de envio (1.5 segundos)
        setTimeout(() => {
            // Limpa o formulário
            formulario.reset();
            
            // Reabilita o botão
            btnEnviar.disabled = false;
            btnEnviar.textContent = textoOriginal;
            
            // Mostra mensagem de sucesso
            mostrarMensagemSucesso();
        }, 1500);
    }
    
    /**
     * Mostra mensagem de sucesso após envio
     */
    function mostrarMensagemSucesso() {
        // Cria elemento de mensagem
        const mensagem = document.createElement('div');
        mensagem.className = 'mensagem-sucesso';
        mensagem.innerHTML = `
            <p>✓ Mensagem enviada com sucesso!</p>
            <p>Entrarei em contato em breve.</p>
        `;
        
        // Adiciona estilos inline
        mensagem.style.cssText = `
            position: fixed;
            top: 50%;
            left: 50%;
            transform: translate(-50%, -50%);
            background-color: var(--cor-sucesso, #10b981);
            color: white;
            padding: 2rem;
            border-radius: 12px;
            box-shadow: 0 10px 25px rgba(0,0,0,0.3);
            text-align: center;
            z-index: 9999;
            animation: slideIn 0.3s ease;
        `;
        
        document.body.appendChild(mensagem);
        
        // Remove mensagem após 3 segundos
        setTimeout(() => {
            mensagem.style.animation = 'slideOut 0.3s ease';
            setTimeout(() => mensagem.remove(), 300);
        }, 3000);
    }
    
    // ===================================
    // TEMA CLARO/ESCURO
    // ===================================
    
    const themeToggle = document.querySelector('.theme-toggle');
    const themeIcon = document.querySelector('.theme-icon');
    
    // Verifica se existe preferência salva no localStorage
    const savedTheme = localStorage.getItem('theme') || 'light';
    
    // Aplica o tema salvo ao carregar a página
    document.documentElement.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    // Alterna entre tema claro e escuro ao clicar no botão
    if (themeToggle) {
        themeToggle.addEventListener('click', function() {
            const currentTheme = document.documentElement.getAttribute('data-theme');
            const newTheme = currentTheme === 'light' ? 'dark' : 'light';
            
            // Aplica o novo tema
            document.documentElement.setAttribute('data-theme', newTheme);
            
            // Salva a preferência no localStorage
            localStorage.setItem('theme', newTheme);
            
            // Atualiza o ícone
            updateThemeIcon(newTheme);
        });
    }
    
    /**
     * Atualiza o ícone do botão de tema
     */
    function updateThemeIcon(theme) {
        if (themeIcon) {
            themeIcon.textContent = theme === 'light' ? '🌙' : '☀️';
        }
    }
    
});

// ===================================
// ANIMAÇÕES CSS PARA MENSAGEM
// ===================================

// Adiciona animações via JavaScript
const style = document.createElement('style');
style.textContent = `
    @keyframes slideIn {
        from {
            opacity: 0;
            transform: translate(-50%, -60%);
        }
        to {
            opacity: 1;
            transform: translate(-50%, -50%);
        }
    }
    
    @keyframes slideOut {
        from {
            opacity: 1;
            transform: translate(-50%, -50%);
        }
        to {
            opacity: 0;
            transform: translate(-50%, -40%);
        }
    }
`;
document.head.appendChild(style);
