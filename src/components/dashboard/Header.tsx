'use client'

import { signOut } from '@/lib/auth/actions'
import { useState } from 'react'
import ThemeToggle from '@/components/ui/ThemeToggle'

interface HeaderProps {
    userEmail?: string
}

export default function Header({ userEmail }: HeaderProps) {
    const [isLoggingOut, setIsLoggingOut] = useState(false)

    async function handleSignOut() {
        if (confirm('Deseja realmente sair?')) {
            setIsLoggingOut(true)
            await signOut()
        }
    }

    const userName = userEmail?.split('@')[0] || 'Usuário'

    return (
        <header className="sticky top-0 z-30 bg-bg-surface/90 backdrop-blur-lg border-b border-border-color transition-colors">
            <div className="container mx-auto px-4 py-4 flex items-center justify-between">
                {/* Logo */}
                <div className="flex items-center gap-3">
                    <span className="text-3xl md:text-4xl">💰</span>
                    <h2 className="text-lg md:text-xl font-heading font-bold bg-gradient-to-r from-bitcoin-orange to-bitcoin-light bg-clip-text text-transparent">
                        Controle Financeiro
                    </h2>
                </div>

                {/* User Info & Actions */}
                <div className="flex items-center gap-3">
                    <span className="hidden md:block text-sm text-text-secondary">
                        Olá, <span className="text-bitcoin-orange font-medium">{userName}</span>
                    </span>
                    <ThemeToggle />
                    <button
                        onClick={handleSignOut}
                        disabled={isLoggingOut}
                        className="flex items-center gap-2 px-4 py-2 text-sm bg-bg-surface border border-border-color hover:bg-bitcoin-orange hover:text-white hover:border-bitcoin-orange rounded-lg transition-all disabled:opacity-50"
                    >
                        <span>Sair</span>
                        <span>🚪</span>
                    </button>
                </div>
            </div>
        </header>
    )
}
