-- Script SQL para criar usuário administrador inicial
-- Execute este script no Supabase SQL Editor

-- Criar usuário admin via Supabase Auth
-- IMPORTANTE: Execute este comando via Supabase Dashboard > Authentication > Users > Add User

-- Dados do administrador:
-- Email: admin@controle-financeiro.com
-- Senha: Admin@2026

-- Ou execute via SQL (apenas se tiver acesso ao auth schema):
-- Nota: O Supabase geralmente não permite inserir diretamente na tabela auth.users
-- É recomendado criar o usuário via Dashboard ou API

-- Alternativamente, você pode usar este código no Supabase Edge Function ou via API:

/*
const { data, error } = await supabase.auth.admin.createUser({
  email: 'admin@controle-financeiro.com',
  password: 'Admin@2026',
  email_confirm: true,
  user_metadata: {
    role: 'admin',
    name: 'Administrador'
  }
})
*/

-- Para verificar se o usuário foi criado:
-- SELECT * FROM auth.users WHERE email = 'admin@controle-financeiro.com';

-- Após criar o usuário, você pode adicionar metadados adicionais:
-- UPDATE auth.users 
-- SET raw_user_meta_data = jsonb_set(
--   COALESCE(raw_user_meta_data, '{}'::jsonb),
--   '{role}',
--   '"admin"'
-- )
-- WHERE email = 'admin@controle-financeiro.com';
