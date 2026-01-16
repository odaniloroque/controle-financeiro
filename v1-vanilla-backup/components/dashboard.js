/**
 * Dashboard Component
 * Main interface after login with header and content area
 */

import { signOut, getCurrentUser } from '../auth.js';
import { renderPizzaMenu, initPizzaMenu } from './pizza-menu.js';

export async function renderDashboard() {
    const user = await getCurrentUser();
    const userName = user?.email?.split('@')[0] || 'Usuário';

    return `
    <div class="dashboard-container">
      <!-- Header -->
      <header class="dashboard-header">
        <div class="dashboard-header-content container">
          <div class="dashboard-logo">
            <span class="dashboard-logo-icon">💰</span>
            <h2 class="dashboard-logo-text">Controle Financeiro</h2>
          </div>
          
          <div class="dashboard-user">
            <span class="dashboard-user-name">Olá, ${userName}</span>
            <button class="btn btn-ghost btn-sm" id="logoutBtn">
              <span>Sair</span>
              <span>🚪</span>
            </button>
          </div>
        </div>
      </header>

      <!-- Main Content -->
      <main class="dashboard-main container">
        <div id="dashboardContent" class="dashboard-content animate-fadeIn">
          <!-- Dynamic content will be loaded here -->
          ${renderWelcomeContent(userName)}
        </div>
      </main>

      <!-- Pizza Menu -->
      ${renderPizzaMenu()}
    </div>
  `;
}

/**
 * Render welcome content (default dashboard view)
 */
function renderWelcomeContent(userName) {
    return `
    <div class="welcome-section">
      <h1 class="welcome-title">Bem-vindo, ${userName}! 👋</h1>
      <p class="welcome-subtitle text-secondary">
        Gerencie suas finanças de forma inteligente e organizada
      </p>

      <!-- Quick Stats Cards -->
      <div class="stats-grid">
        <div class="stat-card card animate-fadeIn" style="animation-delay: 0.1s">
          <div class="stat-icon" style="background: linear-gradient(135deg, #10b981 0%, #34d399 100%)">
            💰
          </div>
          <div class="stat-content">
            <h3 class="stat-label text-secondary">Receitas</h3>
            <p class="stat-value">R$ 0,00</p>
          </div>
        </div>

        <div class="stat-card card animate-fadeIn" style="animation-delay: 0.2s">
          <div class="stat-icon" style="background: linear-gradient(135deg, #ef4444 0%, #f87171 100%)">
            💸
          </div>
          <div class="stat-content">
            <h3 class="stat-label text-secondary">Despesas</h3>
            <p class="stat-value">R$ 0,00</p>
          </div>
        </div>

        <div class="stat-card card animate-fadeIn" style="animation-delay: 0.3s">
          <div class="stat-icon" style="background: linear-gradient(135deg, #6366f1 0%, #818cf8 100%)">
            📊
          </div>
          <div class="stat-content">
            <h3 class="stat-label text-secondary">Saldo</h3>
            <p class="stat-value">R$ 0,00</p>
          </div>
        </div>
      </div>

      <!-- Getting Started -->
      <div class="getting-started card-glass mt-xl animate-fadeIn" style="animation-delay: 0.4s">
        <h3 class="mb-md">🚀 Comece agora</h3>
        <p class="text-secondary mb-lg">
          Use o menu circular no canto inferior direito para acessar as funcionalidades:
        </p>
        <ul class="feature-list">
          <li>📊 <strong>Dashboard</strong> - Visualize suas finanças</li>
          <li>💰 <strong>Receitas</strong> - Adicione suas entradas</li>
          <li>💸 <strong>Despesas</strong> - Registre seus gastos</li>
          <li>📈 <strong>Relatórios</strong> - Analise seu histórico</li>
          <li>🏷️ <strong>Categorias</strong> - Organize suas transações</li>
          <li>⚙️ <strong>Configurações</strong> - Personalize o app</li>
        </ul>
      </div>
    </div>
  `;
}

/**
 * Initialize dashboard interactions
 */
export function initDashboard() {
    const logoutBtn = document.getElementById('logoutBtn');
    const contentArea = document.getElementById('dashboardContent');

    // Handle logout
    if (logoutBtn) {
        logoutBtn.addEventListener('click', async () => {
            if (confirm('Deseja realmente sair?')) {
                const result = await signOut();
                if (result.success) {
                    // Auth state change will handle navigation
                    console.log('Logout successful');
                }
            }
        });
    }

    // Initialize pizza menu
    initPizzaMenu((itemId) => {
        loadContent(itemId, contentArea);
    });
}

/**
 * Load content based on menu item selection
 */
function loadContent(itemId, contentArea) {
    contentArea.classList.remove('animate-fadeIn');

    setTimeout(() => {
        let content = '';

        switch (itemId) {
            case 'dashboard':
                content = renderWelcomeContent('Usuário');
                break;
            case 'receitas':
                content = '<h2>💰 Receitas</h2><p class="text-secondary">Em desenvolvimento...</p>';
                break;
            case 'despesas':
                content = '<h2>💸 Despesas</h2><p class="text-secondary">Em desenvolvimento...</p>';
                break;
            case 'relatorios':
                content = '<h2>📈 Relatórios</h2><p class="text-secondary">Em desenvolvimento...</p>';
                break;
            case 'categorias':
                content = '<h2>🏷️ Categorias</h2><p class="text-secondary">Em desenvolvimento...</p>';
                break;
            case 'configuracoes':
                content = '<h2>⚙️ Configurações</h2><p class="text-secondary">Em desenvolvimento...</p>';
                break;
            default:
                content = '<h2>Página não encontrada</h2>';
        }

        contentArea.innerHTML = content;
        contentArea.classList.add('animate-fadeIn');
    }, 150);
}
