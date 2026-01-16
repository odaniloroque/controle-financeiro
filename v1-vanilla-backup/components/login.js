/**
 * Login Component
 * Responsive login interface with form validation
 */

import { signIn, signUp } from '../auth.js';

export function renderLogin() {
    return `
    <div class="login-container">
      <div class="login-card card-glass animate-fadeIn">
        <!-- Logo/Title -->
        <div class="login-header text-center mb-xl">
          <div class="login-icon">
            💰
          </div>
          <h1 class="login-title">Controle Financeiro</h1>
          <p class="text-secondary text-sm">Gerencie suas finanças com inteligência</p>
        </div>

        <!-- Login Form -->
        <form id="loginForm" class="login-form">
          <div class="form-group">
            <label for="email" class="form-label">E-mail</label>
            <input
              type="email"
              id="email"
              class="form-input"
              placeholder="seu@email.com"
              required
              autocomplete="email"
            />
          </div>

          <div class="form-group">
            <label for="password" class="form-label">Senha</label>
            <input
              type="password"
              id="password"
              class="form-input"
              placeholder="••••••••"
              required
              autocomplete="current-password"
              minlength="6"
            />
          </div>

          <!-- Error Message -->
          <div id="loginError" class="form-error hidden"></div>

          <!-- Submit Button -->
          <button type="submit" class="btn btn-primary w-full" id="loginBtn">
            <span id="loginBtnText">Entrar</span>
            <span id="loginSpinner" class="spinner hidden"></span>
          </button>

          <!-- Forgot Password Link -->
          <div class="text-center mt-md">
            <a href="#" class="text-sm text-secondary forgot-link" id="forgotPasswordLink">
              Esqueceu sua senha?
            </a>
          </div>

          <!-- Sign Up Link -->
          <div class="login-divider mt-lg mb-lg">
            <span>ou</span>
          </div>

          <button type="button" class="btn btn-secondary w-full" id="signUpBtn">
            Criar nova conta
          </button>
        </form>
      </div>

      <!-- Footer -->
      <div class="login-footer text-center mt-lg">
        <p class="text-sm text-muted">
          © 2026 Controle Financeiro. Seus dados são seguros.
        </p>
      </div>
    </div>
  `;
}

/**
 * Initialize login component event listeners
 */
export function initLogin() {
    const form = document.getElementById('loginForm');
    const loginBtn = document.getElementById('loginBtn');
    const loginBtnText = document.getElementById('loginBtnText');
    const loginSpinner = document.getElementById('loginSpinner');
    const errorDiv = document.getElementById('loginError');
    const signUpBtn = document.getElementById('signUpBtn');
    const forgotPasswordLink = document.getElementById('forgotPasswordLink');

    // Handle form submission
    form.addEventListener('submit', async (e) => {
        e.preventDefault();

        const email = document.getElementById('email').value.trim();
        const password = document.getElementById('password').value;

        // Show loading state
        loginBtn.disabled = true;
        loginBtnText.textContent = 'Entrando...';
        loginSpinner.classList.remove('hidden');
        errorDiv.classList.add('hidden');

        // Attempt sign in
        const result = await signIn(email, password);

        if (result.success) {
            // Success - auth state change will handle navigation
            console.log('Login successful');
        } else {
            // Show error
            errorDiv.textContent = getErrorMessage(result.error);
            errorDiv.classList.remove('hidden');

            // Reset button state
            loginBtn.disabled = false;
            loginBtnText.textContent = 'Entrar';
            loginSpinner.classList.add('hidden');
        }
    });

    // Handle sign up button
    signUpBtn.addEventListener('click', () => {
        showSignUpModal();
    });

    // Handle forgot password
    forgotPasswordLink.addEventListener('click', (e) => {
        e.preventDefault();
        showForgotPasswordModal();
    });
}

/**
 * Show sign up modal
 */
function showSignUpModal() {
    const email = prompt('Digite seu e-mail para criar uma conta:');
    if (!email) return;

    const password = prompt('Digite uma senha (mínimo 6 caracteres):');
    if (!password || password.length < 6) {
        alert('A senha deve ter no mínimo 6 caracteres.');
        return;
    }

    // Call sign up
    signUp(email, password).then(result => {
        if (result.success) {
            alert('Conta criada com sucesso! Verifique seu e-mail para confirmar.');
        } else {
            alert('Erro ao criar conta: ' + result.error);
        }
    });
}

/**
 * Show forgot password modal
 */
function showForgotPasswordModal() {
    const email = prompt('Digite seu e-mail para recuperar a senha:');
    if (!email) return;

    import('../auth.js').then(({ resetPassword }) => {
        resetPassword(email).then(result => {
            if (result.success) {
                alert('E-mail de recuperação enviado! Verifique sua caixa de entrada.');
            } else {
                alert('Erro ao enviar e-mail: ' + result.error);
            }
        });
    });
}

/**
 * Get user-friendly error message
 */
function getErrorMessage(error) {
    if (!error) return 'Erro desconhecido. Tente novamente.';

    const errorLower = error.toLowerCase();

    if (errorLower.includes('invalid login') || errorLower.includes('invalid credentials')) {
        return 'E-mail ou senha incorretos.';
    }
    if (errorLower.includes('email not confirmed')) {
        return 'Por favor, confirme seu e-mail antes de fazer login.';
    }
    if (errorLower.includes('user not found')) {
        return 'Usuário não encontrado.';
    }

    return error;
}
