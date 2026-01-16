import { PrismaClient } from '@prisma/client'
import { createClient } from '@supabase/supabase-js'
import { config } from 'dotenv'

import { Pool } from 'pg'
import { PrismaPg } from '@prisma/adapter-pg'

// Carregar variáveis de ambiente
config({ path: '.env.local' })

// Criar pool de conexão PostgreSQL
const connectionString = process.env.DIRECT_URL!
const pool = new Pool({ connectionString })
const adapter = new PrismaPg(pool)

// Prisma Client com adapter para Prisma 7
const prisma = new PrismaClient({ adapter })

// Configuração do Supabase com Service Role Key para operações de admin
const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!

if (!supabaseServiceKey || supabaseServiceKey === 'your-service-role-key-here') {
    console.error('❌ SUPABASE_SERVICE_ROLE_KEY não configurada!')
    console.log('📝 Obtenha em: Supabase Dashboard > Project Settings > API > service_role')
    process.exit(1)
}

const supabase = createClient(supabaseUrl, supabaseServiceKey, {
    auth: {
        autoRefreshToken: false,
        persistSession: false
    }
})

async function main() {
    console.log('🌱 Iniciando seed do banco de dados...\n')

    // 1. Criar usuário administrador no Supabase Auth
    console.log('👤 Criando usuário administrador...')

    const { data: authData, error: authError } = await supabase.auth.admin.createUser({
        email: 'admin@controle-financeiro.com',
        password: 'Admin@2026',
        email_confirm: true,
        user_metadata: {
            name: 'Administrador',
            role: 'admin'
        }
    })

    if (authError) {
        if (authError.message.includes('already exists') || authError.message.includes('already been registered')) {
            console.log('⚠️  Usuário admin já existe, pulando criação...')

            // Buscar usuário existente
            const { data: { users }, error: listError } = await supabase.auth.admin.listUsers()
            const existingAdmin = users?.find(u => u.email === 'admin@controle-financeiro.com')

            if (existingAdmin) {
                console.log(`✅ Admin encontrado: ${existingAdmin.email} (ID: ${existingAdmin.id})`)

                // Criar ou atualizar perfil no Prisma
                await prisma.userProfile.upsert({
                    where: { userId: existingAdmin.id },
                    update: {
                        name: 'Administrador',
                        role: 'ADMIN'
                    },
                    create: {
                        userId: existingAdmin.id,
                        name: 'Administrador',
                        role: 'ADMIN'
                    }
                })
                console.log('✅ Perfil de admin sincronizado\n')
            }
        } else {
            console.error('❌ Erro ao criar admin:', authError.message)
            throw authError
        }
    } else if (authData.user) {
        console.log(`✅ Admin criado: ${authData.user.email}`)
        console.log(`   ID: ${authData.user.id}\n`)

        // 2. Criar perfil do admin no Prisma
        await prisma.userProfile.create({
            data: {
                userId: authData.user.id,
                name: 'Administrador',
                role: 'ADMIN'
            }
        })
        console.log('✅ Perfil de admin criado no Prisma\n')
    }

    // Buscar ID do admin para as próximas operações
    const { data: { users } } = await supabase.auth.admin.listUsers()
    const adminUser = users?.find(u => u.email === 'admin@controle-financeiro.com')

    if (!adminUser) {
        console.error('❌ Admin não encontrado!')
        return
    }

    const adminId = adminUser.id

    // 3. Criar categorias padrão
    console.log('🏷️  Criando categorias padrão...')

    const categories = [
        // Receitas
        { name: 'Salário', icon: '💼', color: '#10b981', type: 'RECEITA', userId: adminId },
        { name: 'Freelance', icon: '💻', color: '#3b82f6', type: 'RECEITA', userId: adminId },
        { name: 'Investimentos', icon: '📈', color: '#8b5cf6', type: 'RECEITA', userId: adminId },
        { name: 'Outros', icon: '💰', color: '#06b6d4', type: 'RECEITA', userId: adminId },

        // Despesas
        { name: 'Alimentação', icon: '🍔', color: '#ef4444', type: 'DESPESA', userId: adminId },
        { name: 'Transporte', icon: '🚗', color: '#f59e0b', type: 'DESPESA', userId: adminId },
        { name: 'Moradia', icon: '🏠', color: '#ec4899', type: 'DESPESA', userId: adminId },
        { name: 'Saúde', icon: '⚕️', color: '#14b8a6', type: 'DESPESA', userId: adminId },
        { name: 'Educação', icon: '📚', color: '#6366f1', type: 'DESPESA', userId: adminId },
        { name: 'Lazer', icon: '🎮', color: '#a855f7', type: 'DESPESA', userId: adminId },
    ]

    for (const category of categories) {
        await prisma.category.upsert({
            where: {
                // Usar combinação de campos únicos
                id: `${adminId}-${category.name.toLowerCase()}`
            },
            update: category,
            create: {
                ...category,
                id: `${adminId}-${category.name.toLowerCase()}`
            }
        })
    }

    const categoryCount = await prisma.category.count()
    console.log(`✅ ${categoryCount} categorias criadas\n`)

    // 4. Criar transações de exemplo
    console.log('💸 Criando transações de exemplo...')

    const salarioCategory = await prisma.category.findFirst({
        where: { name: 'Salário', userId: adminId }
    })

    const alimentacaoCategory = await prisma.category.findFirst({
        where: { name: 'Alimentação', userId: adminId }
    })

    if (salarioCategory && alimentacaoCategory) {
        await prisma.transaction.create({
            data: {
                userId: adminId,
                type: 'RECEITA',
                amount: 5000.00,
                description: 'Salário Janeiro 2026',
                categoryId: salarioCategory.id,
                date: new Date('2026-01-05')
            }
        })

        await prisma.transaction.create({
            data: {
                userId: adminId,
                type: 'DESPESA',
                amount: 350.50,
                description: 'Supermercado',
                categoryId: alimentacaoCategory.id,
                date: new Date('2026-01-10')
            }
        })

        const transactionCount = await prisma.transaction.count()
        console.log(`✅ ${transactionCount} transações criadas\n`)
    }

    console.log('✨ Seed concluído com sucesso!\n')
    console.log('📧 Login: admin@controle-financeiro.com')
    console.log('🔑 Senha: Admin@2026\n')
}

main()
    .then(async () => {
        await prisma.$disconnect()
    })
    .catch(async (e) => {
        console.error('❌ Erro durante seed:', e)
        await prisma.$disconnect()
        process.exit(1)
    })
