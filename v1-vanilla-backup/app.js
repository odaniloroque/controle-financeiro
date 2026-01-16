/**
 * Controle Financeiro - Main Application
 * SPA controller with routing and auth state management
 */

import { getSession, onAuthStateChange } from './auth.js';
import { renderLogin, initLogin } from './components/login.js';
import { renderDashboard, initDashboard } from './components/dashboard.js';

// App state
let currentView = null;
const appContainer = document.getElementById('app');

/**
 * Initialize the application
 */
async function initApp() {
    console.log('Initializing app...');

    // Load component styles
    loadComponentStyles();

    // Check initial session
    const session = await getSession();

    if (session) {
        showDashboard();
    } else {
        showLogin();
    }

    // Listen to auth state changes
    onAuthStateChange((event, session) => {
        console.log('Auth state changed:', event);

        if (session) {
            showDashboard();
        } else {
            showLogin();
        }
    });
}

/**
 * Load component CSS files dynamically
 */
function loadComponentStyles() {
    const styles = [
        'components/login.css',
        'components/dashboard.css',
        'components/pizza-menu.css'
    ];

    styles.forEach(href => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = href;
        document.head.appendChild(link);
    });
}

/**
 * Show login view
 */
function showLogin() {
    if (currentView === 'login') return;

    currentView = 'login';
    appContainer.innerHTML = renderLogin();
    initLogin();
}

/**
 * Show dashboard view
 */
async function showDashboard() {
    if (currentView === 'dashboard') return;

    currentView = 'dashboard';
    appContainer.innerHTML = await renderDashboard();
    initDashboard();
}

/**
 * Handle navigation errors
 */
window.addEventListener('error', (event) => {
    console.error('Application error:', event.error);
});

/**
 * Start the app when DOM is ready
 */
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initApp);
} else {
    initApp();
}
