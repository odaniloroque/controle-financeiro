# Controle Financeiro 💰

Sistema web moderno de controle financeiro com autenticação Supabase.

## 🚀 Início Rápido

### 1. Configure o Supabase

Você precisa da chave pública (anon key) do seu projeto Supabase:

1. Acesse [Supabase Dashboard](https://app.supabase.com)
2. Selecione seu projeto
3. Vá em: **Project Settings** → **API**
4. Copie a chave **anon public**

### 2. Configure a Aplicação

Edite o arquivo `config.js` e adicione sua chave:

```javascript
const SUPABASE_CONFIG = {
  url: 'https://pzpxobhywuudcpvfjiga.supabase.co',
  anonKey: 'COLE_SUA_ANON_KEY_AQUI' // ← Cole sua chave aqui
};
```

### 3. Execute a Aplicação

Inicie um servidor HTTP local:

**Usando Python:**
```bash
cd /home/danilo/Documentos/Projetos/controle-financeiro
python3 -m http.server 8000
```

**Usando Node.js:**
```bash
npx serve .
```

**Usando PHP:**
```bash
php -S localhost:8000
```

### 4. Acesse no Navegador

Abra: **http://localhost:8000**

## 📋 Funcionalidades

- ✅ **Autenticação**: Login, cadastro e recuperação de senha
- ✅ **Interface Responsiva**: Funciona em celular e desktop
- ✅ **Menu Circular**: Pizza menu interativo e animado
- ✅ **Dashboard**: Interface moderna com cards e estatísticas
- 🚧 **Receitas/Despesas**: Em desenvolvimento
- 🚧 **Relatórios**: Em desenvolvimento

## 🎨 Menu Pizza

Use o botão circular no canto inferior direito para acessar:

- 📊 Dashboard
- 💰 Receitas
- 💸 Despesas
- 📈 Relatórios
- 🏷️ Categorias
- ⚙️ Configurações

## 📱 Compatibilidade

- ✅ Chrome, Firefox, Safari, Edge
- ✅ Mobile e Desktop
- ✅ Tablets

## 🔧 Estrutura

```
controle-financeiro/
├── index.html          # Página principal
├── styles.css          # Estilos base
├── app.js              # Controlador SPA
├── auth.js             # Autenticação
├── config.js           # Configurações (EDITE AQUI)
├── components/         # Componentes da UI
│   ├── login.js/css
│   ├── dashboard.js/css
│   └── pizza-menu.js/css
└── PROJETO.md          # Documentação completa
```

## ⚠️ Importante

- **Não compartilhe** o arquivo `.env.local`
- **Configure** a `anonKey` no `config.js` antes de usar
- **Use HTTPS** em produção

## 📖 Documentação Completa

Veja [PROJETO.md](PROJETO.md) para documentação detalhada.

---

**Última atualização**: Janeiro 2026
