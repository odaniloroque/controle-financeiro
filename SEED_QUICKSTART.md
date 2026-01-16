# 🌱 Guia Rápido - Seed do Banco de Dados

## 1️⃣ Configurar Service Role Key

Edite `.env.local`:

```env
SUPABASE_SERVICE_ROLE_KEY=sua-service-role-key-aqui
```

**Obter**: Supabase Dashboard → Project Settings → API → `service_role` (secret)

## 2️⃣ Criar Tabelas

```bash
npx prisma db push
```

## 3️⃣ Executar Seed

```bash
npm run db:seed
```

## ✅ Resultado

O seed criará automaticamente:
- ✅ Usuário admin (`admin@controle-financeiro.com` / `Admin@2026`)
- ✅ 10 categorias padrão
- ✅ 2 transações de exemplo

## 🔍 Verificar Dados

```bash
npm run db:studio
```

Abrirá interface visual em http://localhost:5555

---

📖 **Guia completo**: [SEED_GUIDE.md](file:///home/danilo/Documentos/Projetos/controle-financeiro/SEED_GUIDE.md)
