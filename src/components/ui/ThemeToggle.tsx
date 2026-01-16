'use client'

import { useTheme } from '@/providers/ThemeProvider'

export default function ThemeToggle() {
    const { theme, toggleTheme } = useTheme()

    return (
        <button
            onClick={toggleTheme}
            className="p-2.5 rounded-lg bg-gray-100 dark:bg-gray-800 hover:bg-gray-200 dark:hover:bg-gray-700 transition-all duration-300 bitcoin-glow"
            aria-label={theme === 'light' ? 'Ativar modo escuro' : 'Ativar modo claro'}
        >
            {theme === 'light' ? (
                <span className="text-xl" title="Modo Escuro">🌙</span>
            ) : (
                <span className="text-xl" title="Modo Claro">🌞</span>
            )}
        </button>
    )
}
