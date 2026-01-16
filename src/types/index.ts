export interface User {
    id: string
    email: string
    created_at: string
}

export interface MenuItem {
    id: string
    icon: string
    label: string
    color: string
    href: string
}

export interface Transaction {
    id: string
    user_id: string
    type: 'receita' | 'despesa'
    amount: number
    description: string
    category: string
    date: string
    created_at: string
}

export interface Category {
    id: string
    user_id: string
    name: string
    icon: string
    color: string
    type: 'receita' | 'despesa'
}

export interface Stats {
    receitas: number
    despesas: number
    saldo: number
}
