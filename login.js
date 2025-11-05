// Sistema de Login
const USUARIO_PADRAO = 'admin123';
const SENHA_PADRAO = 'admin123';

// Verificar se usuário está logado
function verificarLogin() {
    const usuarioLogado = sessionStorage.getItem('usuarioLogado');
    if (!usuarioLogado) {
        window.location.href = 'login.html';
    }
}

// Função para mostrar alertas
function mostrarAlertaLogin(mensagem, tipo) {
    const alertContainer = document.getElementById('loginAlertContainer');
    const alert = document.createElement('div');
    alert.className = `alert alert-${tipo} alert-dismissible fade show`;
    alert.innerHTML = `
        ${mensagem}
        <button type="button" class="btn-close" data-bs-dismiss="alert"></button>
    `;
    
    alertContainer.appendChild(alert);
    
    // Auto-dismiss após 5 segundos
    setTimeout(() => {
        if (alert.parentNode) {
            alert.parentNode.removeChild(alert);
        }
    }, 5000);
}

// Função de login
function fazerLogin(event) {
    event.preventDefault();
    
    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value.trim();
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Validações
    if (!username || !password) {
        mostrarAlertaLogin('Por favor, preencha todos os campos!', 'warning');
        return;
    }
    
    // Verificar credenciais
    if (username === USUARIO_PADRAO && password === SENHA_PADRAO) {
        // Login bem-sucedido
        if (rememberMe) {
            localStorage.setItem('usuarioLogado', username);
        } else {
            sessionStorage.setItem('usuarioLogado', username);
        }
        
        mostrarAlertaLogin('Login realizado com sucesso! Redirecionando...', 'success');
        
        // Redirecionar após 1 segundo
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1000);
    } else {
        // Login falhou
        mostrarAlertaLogin('Usuário ou senha incorretos!', 'danger');
    }
}

// Função de logout
function fazerLogout() {
    sessionStorage.removeItem('usuarioLogado');
    localStorage.removeItem('usuarioLogado');
    window.location.href = 'login.html';
}

// Alternar visibilidade da senha
function alternarVisibilidadeSenha() {
    const passwordInput = document.getElementById('password');
    const toggleButton = document.getElementById('togglePassword');
    const icon = toggleButton.querySelector('i');
    
    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        icon.classList.remove('bi-eye');
        icon.classList.add('bi-eye-slash');
    } else {
        passwordInput.type = 'password';
        icon.classList.remove('bi-eye-slash');
        icon.classList.add('bi-eye');
    }
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Se estiver na página de login
    if (window.location.pathname.includes('login.html')) {
        const loginForm = document.getElementById('loginForm');
        const togglePassword = document.getElementById('togglePassword');
        
        if (loginForm) {
            loginForm.addEventListener('submit', fazerLogin);
        }
        
        if (togglePassword) {
            togglePassword.addEventListener('click', alternarVisibilidadeSenha);
        }
    }
    
    // Se estiver em outra página (verificar login)
    if (!window.location.pathname.includes('login.html')) {
        verificarLogin();
        
        // Adicionar botão de logout ao menu
        adicionarBotaoLogout();
    }
});

// Função para adicionar botão de logout ao menu
function adicionarBotaoLogout() {
    const navbar = document.querySelector('.navbar-nav');
    if (navbar && !document.getElementById('logoutBtn')) {
        const logoutLi = document.createElement('li');
        logoutLi.className = 'nav-item';
        logoutLi.innerHTML = `
            <a class="nav-link text-danger" href="#" onclick="fazerLogout()" id="logoutBtn">
                <i class="bi bi-box-arrow-right"></i> Sair
            </a>
        `;
        navbar.appendChild(logoutLi);
    }
}

// Funções globais para onclick
window.fazerLogout = fazerLogout;