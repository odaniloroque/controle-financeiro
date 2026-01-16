# Guia de Uso - Controle Financeiro

## 📚 Índice
1. [Como Começar](#como-começar)
2. [Fazendo Login](#fazendo-login)
3. [Usando o Menu Pizza](#usando-o-menu-pizza)
4. [Navegando pelo Dashboard](#navegando-pelo-dashboard)
5. [Criando uma Conta](#criando-uma-conta)
6. [Recuperando Senha](#recuperando-senha)
7. [Dicas e Atalhos](#dicas-e-atalhos)

---

## 🚀 Como Começar

### 1. Configure o Supabase

Antes de usar a aplicação, você precisa configurar a chave do Supabase:

1. Acesse [Supabase Dashboard](https://app.supabase.com)
2. Entre no seu projeto
3. Vá em **Project Settings** → **API**
4. Copie a chave **anon public**
5. Abra o arquivo `config.js` no projeto
6. Cole sua chave:
   ```javascript
   anonKey: 'sua-chave-aqui'
   ```

### 2. Inicie o Servidor

No terminal, execute:
```bash
cd /home/danilo/Documentos/Projetos/controle-financeiro
python3 -m http.server 8000
```

### 3. Abra no Navegador

Acesse: **http://localhost:8000**

---

## 🔐 Fazendo Login

1. **Na tela inicial**, você verá o formulário de login
2. **Digite seu e-mail** no primeiro campo
3. **Digite sua senha** no segundo campo
4. **Clique em "Entrar"**

✅ **Sucesso**: Você será redirecionado para o dashboard
❌ **Erro**: Uma mensagem de erro aparecerá abaixo do formulário

### Mensagens de Erro Comuns

| Mensagem | O que significa |
|----------|----------------|
| "E-mail ou senha incorretos" | Credenciais inválidas |
| "Por favor, confirme seu e-mail" | Você precisa confirmar seu e-mail primeiro |
| "Usuário não encontrado" | Conta não existe |

---

## 🍕 Usando o Menu Pizza

O **Menu Pizza** é o menu circular interativo no canto inferior direito da tela.

### Como Usar

1. **Abrir o menu**:
   - Clique no botão circular roxo (☰) no canto inferior direito
   - O menu se expandirá mostrando 6 opções em círculo

2. **Selecionar uma opção**:
   - Passe o mouse sobre um ícone para ver o nome
   - Clique no ícone desejado
   - O menu fecha automaticamente

3. **Fechar o menu**:
   - Clique no botão ✕ (agora com X)
   - Ou clique fora do menu (no fundo escuro)

### Opções Disponíveis

| Ícone | Nome | Função | Status |
|-------|------|--------|--------|
| 📊 | Dashboard | Tela principal | ✅ Funcionando |
| 💰 | Receitas | Adicionar receitas | 🚧 Em desenvolvimento |
| 💸 | Despesas | Adicionar despesas | 🚧 Em desenvolvimento |
| 📈 | Relatórios | Ver gráficos | 🚧 Em desenvolvimento |
| 🏷️ | Categorias | Gerenciar categorias | 🚧 Em desenvolvimento |
| ⚙️ | Configurações | Ajustes do app | 🚧 Em desenvolvimento |

---

## 📊 Navegando pelo Dashboard

### Elementos do Dashboard

1. **Header (Topo)**:
   - **Logo**: "💰 Controle Financeiro"
   - **Saudação**: "Olá, [seu nome]"
   - **Botão Sair**: Faz logout

2. **Cards de Estatísticas**:
   - **Receitas** (verde): Total de entradas
   - **Despesas** (vermelho): Total de saídas
   - **Saldo** (azul): Diferença entre receitas e despesas

3. **Seção "Comece agora"**:
   - Lista de funcionalidades disponíveis
   - Instruções para usar o menu pizza

### Como Fazer Logout

1. Clique no botão **"Sair"** no topo direito
2. Confirme na mensagem que aparece
3. Você será redirecionado para a tela de login

---

## 📝 Criando uma Conta

Se você ainda não tem uma conta:

1. Na tela de login, clique em **"Criar nova conta"**
2. Digite seu e-mail quando solicitado
3. Digite uma senha (mínimo 6 caracteres)
4. Clique em OK
5. **Verifique seu e-mail** para confirmar a conta
6. Após confirmar, volte e faça login

---

## 🔑 Recuperando Senha

Se esqueceu sua senha:

1. Na tela de login, clique em **"Esqueceu sua senha?"**
2. Digite seu e-mail
3. Clique em OK
4. **Verifique seu e-mail** para o link de recuperação
5. Siga as instruções no e-mail
6. Defina uma nova senha
7. Volte e faça login com a nova senha

---

## 💡 Dicas e Atalhos

### Dicas de Uso

✨ **Responsividade**: A aplicação funciona perfeitamente em celular, tablet e desktop

✨ **Performance**: O menu pizza é otimizado para animações suaves

✨ **Segurança**: Suas credenciais são gerenciadas pelo Supabase com segurança

✨ **Navegação**: Use o menu pizza para navegar entre as seções

### Atalhos de Teclado

| Atalho | Ação |
|--------|------|
| `Tab` | Navegar entre campos |
| `Enter` | Enviar formulário |
| `Esc` | Fechar menu pizza |

### Navegação Mobile

- **Toque** no menu pizza para abrir
- **Toque fora** para fechar
- **Arraste** para rolar conteúdo
- Layout otimizado para telas pequenas

---

## 🐛 Problemas Comuns

### "Não consigo fazer login"

✅ **Soluções**:
1. Verifique se a chave do Supabase está configurada
2. Confirme que seu e-mail está verificado
3. Teste criar uma nova conta
4. Verifique sua conexão com internet

### "O menu pizza não abre"

✅ **Soluções**:
1. Recarregue a página (F5)
2. Limpe o cache do navegador
3. Verifique o console (F12) para erros
4. Teste em outro navegador

### "A página não carrega"

✅ **Soluções**:
1. Verifique se o servidor está rodando
2. Confirme a porta 8000 está livre
3. Acesse http://localhost:8000
4. Verifique se todos os arquivos estão presentes

---

## 📱 Usando no Celular

1. **Inicie o servidor** no computador
2. **Descubra o IP** do computador:
   ```bash
   hostname -I
   ```
3. **No celular**, acesse:
   ```
   http://[IP_DO_COMPUTADOR]:8000
   ```
   Exemplo: `http://192.168.1.100:8000`

4. **Adicione à tela inicial** para acesso rápido

---

## 🎯 Próximos Passos

Agora que você sabe usar a aplicação, explore:

- ✅ Dashboard principal
- 🚧 (Em breve) Adicionar receitas e despesas
- 🚧 (Em breve) Ver relatórios e gráficos
- 🚧 (Em breve) Personalizar categorias

---

## 📞 Suporte

Se encontrar algum problema:
1. Verifique o [PROJETO.md](PROJETO.md)
2. Consulte o [README.md](README.md)
3. Verifique os logs do console (F12)

---

**Última atualização**: Janeiro 2026
