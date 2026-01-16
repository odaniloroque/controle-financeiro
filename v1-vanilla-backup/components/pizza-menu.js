/**
 * Pizza Menu Component
 * Circular interactive menu with animated items
 */

const MENU_ITEMS = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard', color: '#6366f1' },
    { id: 'receitas', icon: '💰', label: 'Receitas', color: '#10b981' },
    { id: 'despesas', icon: '💸', label: 'Despesas', color: '#ef4444' },
    { id: 'relatorios', icon: '📈', label: 'Relatórios', color: '#f59e0b' },
    { id: 'categorias', icon: '🏷️', label: 'Categorias', color: '#8b5cf6' },
    { id: 'configuracoes', icon: '⚙️', label: 'Configurações', color: '#6b7280' }
];

export function renderPizzaMenu() {
    return `
    <div class="pizza-menu-container">
      <!-- Menu Toggle Button -->
      <button class="pizza-menu-toggle" id="pizzaMenuToggle" aria-label="Abrir menu">
        <span class="pizza-menu-icon">☰</span>
      </button>

      <!-- Menu Items -->
      <div class="pizza-menu-items" id="pizzaMenuItems">
        ${MENU_ITEMS.map((item, index) => `
          <button
            class="pizza-menu-item"
            data-item-id="${item.id}"
            data-index="${index}"
            style="--item-color: ${item.color}"
            aria-label="${item.label}"
          >
            <span class="pizza-menu-item-icon">${item.icon}</span>
            <span class="pizza-menu-item-label">${item.label}</span>
          </button>
        `).join('')}
      </div>

      <!-- Backdrop -->
      <div class="pizza-menu-backdrop" id="pizzaMenuBackdrop"></div>
    </div>
  `;
}

/**
 * Initialize pizza menu interactions
 */
export function initPizzaMenu(onItemSelect) {
    const toggle = document.getElementById('pizzaMenuToggle');
    const itemsContainer = document.getElementById('pizzaMenuItems');
    const backdrop = document.getElementById('pizzaMenuBackdrop');
    const items = document.querySelectorAll('.pizza-menu-item');

    let isOpen = false;

    // Toggle menu
    toggle.addEventListener('click', () => {
        isOpen = !isOpen;
        updateMenuState();
    });

    // Backdrop click closes menu
    backdrop.addEventListener('click', () => {
        isOpen = false;
        updateMenuState();
    });

    // Handle item clicks
    items.forEach((item, index) => {
        item.addEventListener('click', () => {
            const itemId = item.dataset.itemId;

            // Close menu
            isOpen = false;
            updateMenuState();

            // Trigger callback
            if (onItemSelect) {
                onItemSelect(itemId);
            }
        });
    });

    // Update menu state (open/closed)
    function updateMenuState() {
        const container = document.querySelector('.pizza-menu-container');
        const icon = toggle.querySelector('.pizza-menu-icon');

        if (isOpen) {
            container.classList.add('menu-open');
            icon.textContent = '✕';

            // Position items in circle
            positionItems();
        } else {
            container.classList.remove('menu-open');
            icon.textContent = '☰';
        }
    }

    // Position items in a circle
    function positionItems() {
        const totalItems = items.length;
        const radius = window.innerWidth < 768 ? 120 : 160; // Responsive radius
        const startAngle = -90; // Start from top

        items.forEach((item, index) => {
            const angle = startAngle + (360 / totalItems) * index;
            const radian = (angle * Math.PI) / 180;

            const x = Math.cos(radian) * radius;
            const y = Math.sin(radian) * radius;

            item.style.setProperty('--item-x', `${x}px`);
            item.style.setProperty('--item-y', `${y}px`);
            item.style.setProperty('--item-index', index);
        });
    }

    // Reposition on window resize
    let resizeTimeout;
    window.addEventListener('resize', () => {
        clearTimeout(resizeTimeout);
        resizeTimeout = setTimeout(() => {
            if (isOpen) {
                positionItems();
            }
        }, 100);
    });
}
