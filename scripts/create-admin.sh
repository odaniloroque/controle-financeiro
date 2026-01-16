#!/bin/bash

# Script para criar usuário administrador via Supabase API
# Requer: Node.js e npm

echo "🔐 Criando usuário administrador..."
echo ""
echo "⚠️  Este script requer sua Supabase Service Role Key"
echo "    Encontre em: Supabase Dashboard > Project Settings > API > service_role"
echo ""

# Verificar se o .env.local existe
if [ ! -f .env.local ]; then
    echo "❌ Arquivo .env.local não encontrado!"
    echo "   Crie o arquivo e adicione suas credenciais do Supabase."
    exit 1
fi

# Solicitar Service Role Key
read -sp "Digite sua Supabase Service Role Key: " SERVICE_KEY
echo ""

# Criar script Node.js temporário
cat > /tmp/create-admin.js << 'EOF'
const { createClient } = require('@supabase/supabase-js');

const SUPABASE_URL = process.env.SUPABASE_URL;
const SERVICE_KEY = process.argv[2];

if (!SUPABASE_URL || !SERVICE_KEY) {
  console.error('❌ Variáveis de ambiente não definidas');
  process.exit(1);
}

const supabase = createClient(SUPABASE_URL, SERVICE_KEY);

async function createAdmin() {
  try {
    const { data, error } = await supabase.auth.admin.createUser({
      email: 'admin@controle-financeiro.com',
      password: 'Admin@2026',
      email_confirm: true,
      user_metadata: {
        role: 'admin',
        name: 'Administrador'
      }
    });

    if (error) {
      console.error('❌ Erro ao criar admin:', error.message);
      process.exit(1);
    }

    console.log('✅ Usuário administrador criado com sucesso!');
    console.log('');
    console.log('📧 Email: admin@controle-financeiro.com');
    console.log('🔑 Senha: Admin@2026');
    console.log('');
    console.log('⚠️  Altere a senha após o primeiro login!');
  } catch (err) {
    console.error('❌ Erro:', err.message);
    process.exit(1);
  }
}

createAdmin();
EOF

# Executar script
SUPABASE_URL=$(grep NEXT_PUBLIC_SUPABASE_URL .env.local | cut -d '=' -f2) \
  node /tmp/create-admin.js "$SERVICE_KEY"

# Limpar
rm /tmp/create-admin.js

echo ""
echo "✨ Pronto! Você já pode fazer login na aplicação."
