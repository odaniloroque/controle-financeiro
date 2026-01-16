# Executar Seed do Banco de Dados

Este guia explica como popular o banco de dados com dados iniciais usando Prisma Seeds.

## 📋 Pré-requisitos

1. **Configurar Service Role Key**
   
   Edite `.env.local` e adicione sua Supabase Service Role Key:
   ```env
   SUPABASE_SERVICE_ROLE_KEY=sua-service-role-key-aqui
   ```
   
   **Obter a chave:**
   - Supabase Dashboard → Project Settings → API → `service_role` (secret)
   - ⚠️ **NUNCA commite esta chave!** Ela tem acesso total ao seu projeto.

2. **Configurar Anon Key** (se ainda não configurou)
   ```env
   NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-anon-key-aqui
   ```

## 🚀 Executar Seed

### Método 1: Via npm script (Recomendado)

```bash
# Gerar Prisma Client
npx prisma generate

# Criar/atualizar tabelas no banco
npx prisma db push

# Executar seed
npm run db:seed
```

### Método 2: Diretamente com tsx

```bash
npx tsx prisma/seed.ts
```

## 📦 O Que o Seed Cria

O script de seed (`prisma/seed.ts`) cria automaticamente:

### 1. Usuário Administrador
- **Email**: `admin@controle-financeiro.com`
- **Senha**: `Admin@2026`
- **Role**: ADMIN
- Criado no Supabase Auth + perfil no Prisma

### 2. Categorias Padrão

**Receitas:**
- 💼 Salário
- 💻 Freelance
- 📈 Investimentos
- 💰 Outros

**Despesas:**
- 🍔 Alimentação
- 🚗 Transporte
- 🏠 Moradia
- ⚕️ Saúde
- 📚 Educação
- 🎮 Lazer

### 3. Transações de Exemplo
- 1 receita de salário (R$ 5.000,00)
- 1 despesa de alimentação (R$ 350,50)

## ✅ Verificar Dados

### Via Prisma Studio (Interface Visual)

```bash
npm run db:studio
```

Isso abrirá uma interface web em `http://localhost:5555` onde você pode:
- Ver todas as tabelas
- Editar dados
- Adicionar registros

### Via Supabase Dashboard

1. Acesse: https://app.supabase.com
2. Vá em **Table Editor**
3. Veja as tabelas:
   - `categories`
   - `transactions`
   - `user_profiles`

### Via SQL

Supabase Dashboard → SQL Editor:

```sql
-- Ver categorias
SELECT * FROM categories;

-- Ver transações
SELECT * FROM transactions;

-- Ver perfis de usuário
SELECT * FROM user_profiles;
```

## 🔄 Re-executar Seed

O seed é **idempotente**, ou seja, você pode executá-lo múltiplas vezes:

- Se o admin já existe, ele será pulado
- As categorias serão atualizadas via `upsert`
- Transações de exemplo podem ser duplicadas (cuidado!)

Para limpar e recriar tudo:

```bash
# Limpar banco (cuidado: apaga tudo!)
npx prisma migrate reset

# Ou manualmente via SQL
# DELETE FROM transactions;
# DELETE FROM categories;
# DELETE FROM user_profiles;

# Depois executar seed novamente
npm run db:seed
```

## 🐛 Troubleshooting

### Erro: "SUPABASE_SERVICE_ROLE_KEY não configurada"
- Adicione a key no `.env.local`
- Reinicie o terminal

### Erro: "already exists"
- O admin já foi criado
- O seed irá pular e continuar
- Isso é normal!

### Erro: "Prisma Client não encontrado"
```bash
npx prisma generate
npm run db:seed
```

### Erro de conexão com banco
- Verifique `DATABASE_URL` no `.env.local`
- Confirme que o Supabase está acessível
- Teste a conexão: `npx prisma db pull`

## 📚 Próximos Passos

Após executar o seed:

1. Acesse http://localhost:3000
2. Faça login com:
   ```
   Email: admin@controle-financeiro.com
   Senha: Admin@2026
   ```
3. Explore o dashboard com os dados de exemplo!

## 🔒 Segurança

⚠️ **Em produção:**
- Altere a senha do admin imediatamente
- Remova ou proteja o script de seed
- Nunca exponha a Service Role Key
- Use variáveis de ambiente seguras

---

**Última atualização**: Janeiro 2026
