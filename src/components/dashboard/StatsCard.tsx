import type { Stats } from '@/types'

interface StatsCardProps {
    icon: string
    label: string
    value: string
    gradient: string
}

export default function StatsCard({ icon, label, value, gradient }: StatsCardProps) {
    return (
        <div className="bg-bg-surface backdrop-blur border border-border-color rounded-xl p-6 hover:scale-105 transition-transform">
            <div className="flex items-center gap-4">
                <div
                    className="w-16 h-16 rounded-xl flex items-center justify-center text-3xl shadow-lg"
                    style={{ background: gradient }}
                >
                    {icon}
                </div>
                <div className="flex-1">
                    <h3 className="text-sm text-text-secondary mb-1">{label}</h3>
                    <p className="text-2xl font-heading font-bold text-text-primary">{value}</p>
                </div>
            </div>
        </div>
    )
}
