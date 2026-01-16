# Configuração Inicial - Usuário Administrador

## 🔐 Criar Usuário Admin

Para acessar a aplicação pela primeira vez, você precisa criar um usuário administrador no Supabase.

### Método 1: Via Supabase Dashboard (Recomendado)

1. Acesse o [Supabase Dashboard](https://app.supabase.com)
2. Selecione seu projeto
3. Vá em **Authentication** → **Users**
4. Clique em **Add User** → **Create new user**
5. Preencha os dados:
   ```
   Email: admin@controle-financeiro.com
   Senha: Admin@2026
   
   ☑️ Auto Confirm User (marque esta opção)
   ```
6. Clique em **Create User**

### Método 2: Via Supabase SQL Editor

1. Acesse **SQL Editor** no Supabase Dashboard
2. Execute o seguinte comando:

```sql
-- Criar usuário administrador
-- Nota: Substitua pela sua Supabase Service Role Key
SELECT extensions.create_user(
  'admin@controle-financeiro.com',  -- email
  'Admin@2026'                        -- senha
);
```

### Método 3: Via API (Programático)

Se você tiver acesso à Service Role Key, pode usar este código Node.js:

```javascript
const { createClient } = require('@supabase/supabase-js')

const supabase = createClient(
  'https://pzpxobhywuudcpvfjiga.supabase.co',
  'YOUR_SERVICE_ROLE_KEY' // ⚠️ NUNCA exponha esta chave!
)

async function createAdmin() {
  const { data, error } = await supabase.auth.admin.createUser({
    email: 'admin@controle-financeiro.com',
    password: 'Admin@2026',
    email_confirm: true,
    user_metadata: {
      role: 'admin',
      name: 'Administrador'
    }
  })
  
  if (error) {
    console.error('Erro:', error.message)
  } else {
    console.log('Admin criado:', data.user.email)
  }
}

createAdmin()
```

## 📝 Credenciais Padrão

Após criar o usuário, use estas credenciais para fazer login:

```
📧 Email: admin@controle-financeiro.com
🔑 Senha: Admin@2026
```

⚠️ **IMPORTANTE**: Altere a senha após o primeiro login em produção!

## 🔄 Fazer Login

1. Acesse: http://localhost:3000
2. Você será redirecionado para `/login`
3. Digite as credenciais acima
4. Clique em **Entrar**
5. Você será redirecionado para `/dashboard`

## 🛡️ Segurança

### Recomendações para Produção:

1. **Altere as credenciais padrão** imediatamente
2. Use senhas fortes (mínimo 12 caracteres)
3. Habilite autenticação de dois fatores (2FA) no Supabase
4. Nunca compartilhe a Service Role Key
5. Use variáveis de ambiente para senhas

### Criar Novos Usuários

Novos usuários podem se cadastrar diretamente na tela de login:

1. Clique em **"Não tem conta? Criar agora"**
2. Digite email e senha
3. Confirme o email (verifique a caixa de entrada)
4. Faça login com as novas credenciais

## 🐛 Troubleshooting

### "E-mail ou senha incorretos"
- Verifique se o usuário foi criado no Supabase Dashboard
- Confirme que marcou "Auto Confirm User"
- Tente resetar a senha

### "Por favor, confirme seu e-mail"
- Vá em Authentication → Users no Supabase
- Encontre o usuário
- Clique nos 3 pontos → **Confirm Email**

### "Erro ao processar requisição"
- Verifique se `NEXT_PUBLIC_SUPABASE_ANON_KEY` está no `.env.local`
- Confirme que o projeto Supabase está ativo
- Verifique os logs no terminal do Next.js

## 📚 Próximos Passos

Após fazer login:
1. Explore o dashboard
2. Use o menu pizza (canto inferior direito)
3. Configure suas categorias
4. Comece a adicionar receitas e despesas

---

**Última atualização**: Janeiro 2026
