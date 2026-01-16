# Controle Financeiro

Aplicação web para controle financeiro pessoal, desenvolvida com HTML, CSS, JavaScript e Supabase.

## 📋 Descrição do Projeto

Sistema completo de gestão financeira que permite aos usuários gerenciar receitas, despesas, categorias e visualizar relatórios detalhados de suas finanças. A aplicação oferece uma interface moderna e responsiva, funcionando perfeitamente em dispositivos móveis e desktop.

## 🚀 Tecnologias Utilizadas

- **Frontend**: HTML5, CSS3, JavaScript (ES6+)
- **Backend/Database**: Supabase (PostgreSQL + Authentication)
- **Arquitetura**: SPA (Single Page Application)
- **Design**: Mobile-first, Responsivo, Glassmorphism, Animações CSS

## 📁 Estrutura do Projeto

```
controle-financeiro/
├── index.html              # HTML principal
├── styles.css              # Sistema de design e estilos base
├── app.js                  # Controlador principal da SPA
├── auth.js                 # Módulo de autenticação Supabase
├── config.js               # Configurações do Supabase
├── .env.local              # Variáveis de ambiente (não versionado)
├── .gitignore              # Arquivos ignorados pelo Git
├── components/
│   ├── login.js            # Componente de login
│   ├── login.css           # Estilos do login
│   ├── dashboard.js        # Componente do dashboard
│   ├── dashboard.css       # Estilos do dashboard
│   ├── pizza-menu.js       # Menu circular interativo
│   └── pizza-menu.css      # Estilos do menu pizza
└── PROJETO.md              # Este arquivo
```

## 🎨 Funcionalidades Implementadas

### ✅ Fase 1 - Autenticação e Interface Base
- [x] Configuração do Supabase
- [x] Tela de login responsiva com validação
- [x] Sistema de autenticação (login/logout)
- [x] Cadastro de novos usuários
- [x] Recuperação de senha
- [x] Dashboard principal
- [x] Menu circular interativo (Pizza Menu)
- [x] Header com informações do usuário
- [x] Design system completo com variáveis CSS
- [x] Animações e transições suaves
- [x] Responsividade para mobile e desktop

### 🚧 Em Desenvolvimento
- [ ] Gestão de receitas
- [ ] Gestão de despesas
- [ ] Sistema de categorias
- [ ] Relatórios e gráficos
- [ ] Configurações de usuário

## ⚙️ Configuração e Instalação

### Pré-requisitos
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Servidor HTTP local (Python, Node.js, ou similar)

### Passo a Passo

1. **Configure o Supabase**
   - Acesse [Supabase Dashboard](https://app.supabase.com)
   - Navegue até: Project Settings > API
   - Copie sua `anon key` (Project API keys)

2. **Atualize o arquivo `config.js`**
   ```javascript
   const SUPABASE_CONFIG = {
     url: 'https://pzpxobhywuudcpvfjiga.supabase.co',
     anonKey: 'SUA_ANON_KEY_AQUI' // Cole sua chave aqui
   };
   ```

3. **Inicie um servidor local**
   
   Usando Python:
   ```bash
   python3 -m http.server 8000
   ```
   
   Usando Node.js:
   ```bash
   npx serve .
   ```

4. **Acesse a aplicação**
   - Abra seu navegador em: `http://localhost:8000`

## 📱 Responsividade

A aplicação foi desenvolvida com abordagem mobile-first e possui breakpoints otimizados:

- **Mobile**: < 480px
- **Tablet**: 481px - 768px
- **Desktop**: > 768px

## 🎯 Como Usar

1. **Login/Cadastro**
   - Acesse a aplicação
   - Faça login com suas credenciais ou crie uma nova conta
   - Confirme seu e-mail (se necessário)

2. **Navegação**
   - Use o menu circular (botão no canto inferior direito)
   - Clique nos ícones para acessar diferentes seções:
     - 📊 Dashboard
     - 💰 Receitas
     - 💸 Despesas
     - 📈 Relatórios
     - 🏷️ Categorias
     - ⚙️ Configurações

## 📊 Evolução do Projeto

### 15/01/2026
- ✅ Criação da estrutura inicial do projeto
- ✅ Configuração do Supabase
- ✅ Implementação do sistema de autenticação
- ✅ Desenvolvimento da tela de login responsiva
- ✅ Criação do design system com CSS moderno
- ✅ Implementação do dashboard principal
- ✅ Desenvolvimento do menu circular (Pizza Menu)
- ✅ Integração completa de autenticação e navegação

### Próximos Passos
- [ ] Implementar gestão de receitas e despesas
- [ ] Criar sistema de categorias customizáveis
- [ ] Desenvolver relatórios com gráficos
- [ ] Adicionar filtros e buscas
- [ ] Implementar exportação de dados
- [ ] Adicionar modo escuro/claro
- [ ] Criar dashboard com dados reais do Supabase

## 🔒 Segurança

- Credenciais armazenadas em `.env.local` (não versionado)
- Autenticação gerenciada pelo Supabase
- Comunicação HTTPS com o banco de dados
- Validação de formulários client-side e server-side

## 🐛 Troubleshooting

### Erro de autenticação
- Verifique se o `anonKey` está correto no `config.js`
- Confirme que o projeto Supabase está ativo
- Verifique a conexão com a internet

### Layout quebrado
- Limpe o cache do navegador
- Verifique se todos os arquivos CSS foram carregados
- Use ferramentas de desenvolvedor (F12) para verificar erros

### Menu não abre
- Verifique o console do navegador (F12)
- Confirme que os arquivos JavaScript estão sendo carregados
- Verifique se há erros de módulos ES6

## 📝 Licença

Este projeto foi desenvolvido para fins educacionais e de uso pessoal.

## 👨‍💻 Autor

Desenvolvido com 💜 para gestão financeira inteligente.

---

**Última atualização**: 15/01/2026
