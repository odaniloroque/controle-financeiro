'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import type { MenuItem } from '@/types'

const menuItems: MenuItem[] = [
    { id: 'dashboard', icon: '📊', label: 'Dashboard', color: '#6366f1', href: '/dashboard' },
    { id: 'receitas', icon: '💰', label: 'Receitas', color: '#10b981', href: '/receitas' },
    { id: 'despesas', icon: '💸', label: 'Despesas', color: '#ef4444', href: '/despesas' },
    { id: 'relatorios', icon: '📈', label: 'Relatórios', color: '#f59e0b', href: '/relatorios' },
    { id: 'categorias', icon: '🏷️', label: 'Categorias', color: '#8b5cf6', href: '/categorias' },
    { id: 'configuracoes', icon: '⚙️', label: 'Configurações', color: '#6b7280', href: '/configuracoes' },
]

export default function PizzaMenu() {
    const [isOpen, setIsOpen] = useState(false)
    const [positions, setPositions] = useState<{ x: number; y: number }[]>([])
    const pathname = usePathname()

    useEffect(() => {
        calculatePositions()
        window.addEventListener('resize', calculatePositions)
        return () => window.removeEventListener('resize', calculatePositions)
    }, [])

    function calculatePositions() {
        const radius = window.innerWidth < 768 ? 120 : 160
        const startAngle = -90
        const newPositions = menuItems.map((_, index) => {
            const angle = startAngle + (360 / menuItems.length) * index
            const radian = (angle * Math.PI) / 180
            return {
                x: Math.cos(radian) * radius,
                y: Math.sin(radian) * radius,
            }
        })
        setPositions(newPositions)
    }

    function handleItemClick() {
        setIsOpen(false)
    }

    return (
        <>
            {/* Backdrop */}
            {isOpen && (
                <div
                    className="fixed inset-0 bg-black/50 backdrop-blur-sm z-40 transition-opacity"
                    onClick={() => setIsOpen(false)}
                />
            )}

            {/* Menu Container */}
            <div className="fixed bottom-8 right-8 z-50">
                {/* Menu Items */}
                <div className="relative">
                    {menuItems.map((item, index) => {
                        const pos = positions[index] || { x: 0, y: 0 }
                        const isActive = pathname === item.href

                        return (
                            <Link
                                key={item.id}
                                href={item.href}
                                onClick={handleItemClick}
                                className={`absolute bottom-0 right-0 w-14 h-14 md:w-16 md:h-16 rounded-full flex items-center justify-center text-2xl md:text-3xl border-3 border-slate-900 shadow-lg transition-all duration-300 group ${isOpen ? 'opacity-100 scale-100' : 'opacity-0 scale-0 pointer-events-none'
                                    } ${isActive ? 'ring-2 ring-white' : ''}`}
                                style={{
                                    backgroundColor: item.color,
                                    transform: isOpen
                                        ? `translate(${pos.x}px, ${pos.y}px) scale(1)`
                                        : 'translate(0, 0) scale(0)',
                                    transitionDelay: isOpen ? `${index * 50}ms` : '0ms',
                                }}
                            >
                                <span className="transform group-hover:scale-110 transition-transform">
                                    {item.icon}
                                </span>

                                {/* Label on hover */}
                                <span className="absolute -bottom-8 left-1/2 -translate-x-1/2 bg-slate-800 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                                    {item.label}
                                </span>
                            </Link>
                        )
                    })}
                </div>

                {/* Toggle Button */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="w-16 h-16 md:w-18 md:h-18 rounded-full bg-gradient-to-r from-bitcoin-orange to-bitcoin-dark text-white flex items-center justify-center shadow-xl hover:shadow-2xl hover:scale-110 transition-all relative z-10 bitcoin-glow"
                    aria-label={isOpen ? 'Fechar menu' : 'Abrir menu'}
                >
                    <span className={`text-2xl transition-transform duration-300 ${isOpen ? 'rotate-90' : ''}`}>
                        {isOpen ? '✕' : '☰'}
                    </span>
                </button>
            </div>
        </>
    )
}
