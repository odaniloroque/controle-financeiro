import { config } from 'dotenv'

config({ path: '.env.local' })

console.log('🔍 Verificando variáveis de ambiente:\n')
console.log('NEXT_PUBLIC_SUPABASE_URL:', process.env.NEXT_PUBLIC_SUPABASE_URL ? '✅ Configurado' : '❌ Não encontrado')
console.log('NEXT_PUBLIC_SUPABASE_ANON_KEY:', process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ? '✅ Configurado' : '❌ Não encontrado')
console.log('SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY ? '✅ Configurado' : '❌ Não encontrado')
console.log('DATABASE_URL:', process.env.DATABASE_URL ? '✅ Configurado' : '❌ Não encontrado')
console.log('DIRECT_URL:', process.env.DIRECT_URL ? '✅ Configurado' : '❌ Não encontrado')

console.log('\n📝 Valores (parciais):')
console.log('SUPABASE_SERVICE_ROLE_KEY:', process.env.SUPABASE_SERVICE_ROLE_KEY?.substring(0, 20) + '...')

if (process.env.SUPABASE_SERVICE_ROLE_KEY === 'your-service-role-key-here') {
    console.log('\n⚠️  ATENÇÃO: SUPABASE_SERVICE_ROLE_KEY ainda está com valor placeholder!')
    console.log('   Você precisa substituir "your-service-role-key-here" pela chave real do Supabase.')
    console.log('\n📖 Como obter:')
    console.log('   1. Acesse: https://app.supabase.com')
    console.log('   2. Selecione seu projeto')
    console.log('   3. Vá em: Settings → API')
    console.log('   4. Copie a chave "service_role" (na seção "Project API keys")')
    console.log('   5. Cole no arquivo .env.local no lugar de "your-service-role-key-here"')
}

if (process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY === 'your-anon-key-here') {
    console.log('\n⚠️  ATENÇÃO: NEXT_PUBLIC_SUPABASE_ANON_KEY ainda está com valor placeholder!')
    console.log('   Você precisa substituir "your-anon-key-here" pela chave anon do Supabase.')
}
