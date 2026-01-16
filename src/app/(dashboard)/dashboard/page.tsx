import StatsCard from '@/components/dashboard/StatsCard'

export default async function DashboardPage() {
    // TODO: Fetch real data from Supabase
    const stats = {
        receitas: 0,
        despesas: 0,
        saldo: 0,
    }

    return (
        <div className="space-y-8">
            {/* Welcome Section */}
            <div className="text-center md:text-left">
                <h1 className="text-4xl font-heading font-bold mb-2">
                    Bem-vindo! 👋
                </h1>
                <p className="text-text-secondary text-lg">
                    Gerencie suas finanças de forma inteligente e organizada
                </p>
            </div>

            {/* Stats Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <StatsCard
                    icon="💰"
                    label="Receitas"
                    value={`R$ ${stats.receitas.toFixed(2)}`}
                    gradient="linear-gradient(135deg, #10b981 0%, #34d399 100%)"
                />
                <StatsCard
                    icon="💸"
                    label="Despesas"
                    value={`R$ ${stats.despesas.toFixed(2)}`}
                    gradient="linear-gradient(135deg, #ef4444 0%, #f87171 100%)"
                />
                <StatsCard
                    icon="📊"
                    label="Saldo"
                    value={`R$ ${stats.saldo.toFixed(2)}`}
                    gradient="linear-gradient(135deg, #F7931A 0%, #FFA726 100%)"
                />
            </div>

            {/* Getting Started Section */}
            <div className="bg-bg-surface backdrop-blur border border-border-color rounded-2xl p-8">
                <h3 className="text-2xl font-heading font-bold mb-4">🚀 Comece agora</h3>
                <p className="text-text-secondary mb-6">
                    Use o menu circular no canto inferior direito para acessar as funcionalidades:
                </p>
                <ul className="grid gap-3">
                    {[
                        { icon: '📊', label: 'Dashboard', desc: 'Visualize suas finanças' },
                        { icon: '💰', label: 'Receitas', desc: 'Adicione suas entradas' },
                        { icon: '💸', label: 'Despesas', desc: 'Registre seus gastos' },
                        { icon: '📈', label: 'Relatórios', desc: 'Analise seu histórico' },
                        { icon: '🏷️', label: 'Categorias', desc: 'Organize suas transações' },
                        { icon: '⚙️', label: 'Configurações', desc: 'Personalize o app' },
                    ].map((item) => (
                        <li
                            key={item.label}
                            className="flex items-center gap-3 p-3 bg-input-bg rounded-lg hover:bg-bitcoin-orange/10 hover:border-bitcoin-orange transition-colors border border-border-color"
                        >
                            <span className="text-2xl">{item.icon}</span>
                            <div>
                                <strong className="text-text-primary">{item.label}</strong>
                                <span className="text-text-secondary text-sm ml-2">- {item.desc}</span>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        </div>
    )
}
