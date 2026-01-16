# 🔐 Credenciais de Login Inicial

## Usuário Administrador Padrão

Para acessar a aplicação pela primeira vez, use as seguintes credenciais:

```
📧 Email: admin@controle-financeiro.com
🔑 Senha: Admin@2026
```

## ⚙️ Como Configurar

### Método Rápido (Supabase Dashboard)

1. Acesse: https://app.supabase.com
2. Selecione seu projeto
3. Vá em **Authentication** → **Users**
4. Clique em **Add User**
5. Preencha:
   - Email: `admin@controle-financeiro.com`
   - Password: `Admin@2026`
   - ✅ Marque: **Auto Confirm User**
6. Clique em **Create User**

### Método Programático (Script)

Execute o script bash:
```bash
./scripts/create-admin.sh
```

> **Nota**: Você precisará da Supabase Service Role Key

## 🚀 Fazer Login

1. Acesse: http://localhost:3000
2. Digite as credenciais acima
3. Clique em **Entrar**
4. Você será redirecionado para o dashboard

## ⚠️ Importante

- **Altere a senha** após o primeiro login em produção
- Não compartilhe essas credenciais
- Use senhas fortes em ambiente de produção

## 📚 Documentação Completa

- [SETUP_ADMIN.md](SETUP_ADMIN.md) - Instruções detalhadas
- [README.md](README.md) - Documentação geral

---

**Desenvolvido para Controle Financeiro**
