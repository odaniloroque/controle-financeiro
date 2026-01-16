# Controle Financeiro - Next.js + TypeScript + Tailwind

Sistema moderno de controle financeiro construído com Next.js 15, TypeScript e Tailwind CSS.

## 🚀 Stack

- **Next.js 15** (App Router)
- **TypeScript** 
- **Tailwind CSS v3**
- **Supabase** (Auth + Database)
- **React 19**

## ⚡ Início Rápido

### 1. Instalar Dependências

```bash
npm install
```

### 2. Configurar Supabase

Edite `.env.local` e adicione sua anon key:

```env
NEXT_PUBLIC_SUPABASE_URL=https://pzpxobhywuudcpvfjiga.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=sua-chave-aqui
```

**Como obter a chave:**
1. Acesse [Supabase Dashboard](https://app.supabase.com)
2. Vá em: **Project Settings** → **API**
3. Copie a chave **anon public**

### 3. Criar Usuário Admin

Para fazer o primeiro login, crie um usuário administrador:

1. No [Supabase Dashboard](https://app.supabase.com)
2. Vá em **Authentication** → **Users** → **Add User**
3. Preencha:
   ```
   Email: admin@controle-financeiro.com
   Senha: Admin@2026
   ☑️ Auto Confirm User
   ```

📖 **Instruções detalhadas:** Veja [SETUP_ADMIN.md](SETUP_ADMIN.md)

### 4. Executar

**Desenvolvimento:**
```bash
npm run dev
```

Acesse: **http://localhost:3000**

**Produção:**
```bash
npm run build
npm start
```

## 📁 Estrutura

```
src/
├── app/                    # App Router (Next.js 15)
│   ├── (dashboard)/        # Rotas autenticadas
│   │   ├── dashboard/      # Página principal
│   │   ├── receitas/       # Receitas
│   │   └── despesas/       # Despesas
│   ├── login/              # Página de login
│   └── layout.tsx          # Root layout
├── components/
│   ├── auth/               # Login components
│   └── dashboard/          # Dashboard components
├── lib/
│   ├── auth/               # Server Actions
│   └── supabase/           # Supabase clients
└── types/                  # TypeScript types
```

## 🎨 Features

- ✅ **Autenticação Supabase** com Server Actions
- ✅ **Login/Cadastro** responsivo
- ✅ **Menu Pizza** circular animado
- ✅ **Dashboard** com estatísticas
- ✅ **TypeScript** end-to-end
- ✅ **Tailwind CSS** para estilização
- ✅ **Protected Routes** com middleware
- ✅ **Dark Theme** moderno

## 🔐 Autenticação

O sistema usa Supabase Auth com Server Actions:

**Actions disponíveis:**
- `signIn(email, password)` - Login
- `signUp(email, password)` - Cadastro
- `signOut()` - Logout
- `resetPassword(email)` - Recuperar senha

**Rotas protegidas:**
- `/dashboard`, `/receitas`, `/despesas`, etc.

## 🍕 Menu Pizza

Menu circular interativo no canto inferior direito com 6 opções:
- 📊 Dashboard
- 💰 Receitas
- 💸 Despesas
- 📈 Relatórios
- 🏷️ Categorias  
- ⚙️ Configurações

## 🛠️ Scripts

```bash
npm run dev          # Desenvolvimento (Turbopack)
npm run build        # Build de produção
npm start            # Executar build
npm run lint         # ESLint
```

## 📱 Responsividade

- Mobile: < 768px
- Tablet: 768px - 1024px
- Desktop: > 1024px

Design mobile-first com Tailwind CSS breakpoints.

## 🎨 Tailwind Config

Cores personalizadas e tema escuro:
- Primary: Indigo (500-600)
- Success: Green
- Error: Red
- Background: Slate (950, 900, 800)

## 🔧 Troubleshooting

### CSS não carrega
- Verifique se `globals.css` usa `@import "tailwindcss"`
- Reinicie o servidor dev

### Erro de autenticação
- Confirme que `NEXT_PUBLIC_SUPABASE_ANON_KEY` está no `.env.local`
- Verifique se o projeto Supabase está ativo

### Build falha
- Execute `npm run lint` para verificar erros
- Verifique tipos TypeScript com `npx tsc --noEmit`

## 📖 Documentação

- **PROJETO.md** (v1) - Documentação da versão vanilla
- **walkthrough.md** - Guia completo da migração Next.js

## 🆚 Versão Anterior

A versão vanilla JavaScript está em `v1-vanilla-backup/`

## 📝 Licença

Projeto educacional para controle financeiro pessoal.

---

**Desenvolvido com** ⚛️ Next.js + 📘 TypeScript + 🎨 Tailwind CSS
