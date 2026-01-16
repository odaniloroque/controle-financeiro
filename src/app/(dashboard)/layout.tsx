import { getUser } from '@/lib/auth/actions'
import { redirect } from 'next/navigation'
import Header from '@/components/dashboard/Header'
import PizzaMenu from '@/components/dashboard/PizzaMenu'

export default async function DashboardLayout({
    children,
}: {
    children: React.ReactNode
}) {
    const user = await getUser()

    if (!user) {
        redirect('/login')
    }

    return (
        <div className="min-h-screen bg-bg-primary transition-colors">
            <Header userEmail={user.email} />
            <main className="container mx-auto px-4 py-8">
                {children}
            </main>
            <PizzaMenu />
        </div>
    )
}
