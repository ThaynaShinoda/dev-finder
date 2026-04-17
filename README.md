# Dev Finder 🔍

Uma aplicação web moderna para buscar e explorar perfis de usuários do GitHub em tempo real.

## 📋 Sobre o Projeto

**Dev Finder** é uma aplicação construída com **React**, **TypeScript** e **Vite** que permite:

- 🔎 **Buscar usuários do GitHub** com autocomplete em tempo real
- 👤 **Visualizar perfil detalhado** com informações do usuário
- 📦 **Listar repositórios** com opções de ordenação
- ⭐ **Ordenar por nome ou estrelas** (crescente/decrescente)
- 🎨 **Interface moderna e responsiva**

## 🛠️ Tecnologias Utilizadas

- **React 19** - Biblioteca UI
- **TypeScript** - Type safety
- **Vite** - Build tool rápido
- **React Router DOM** - Roteamento de páginas
- **Axios** - Cliente HTTP
- **Sass/SCSS** - Estilização
- **Phosphor Icons** - Ícones
- **GitHub API v3** - Fonte de dados

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── AsideProfile/          # Painel lateral com dados do usuário
│   ├── RepositorieItem/       # Card individual do repositório
│   ├── RepositoriesList/      # Lista com ordenação de repositórios
│   └── SearchInput/           # Input com dropdown de sugestões
├── pages/
│   ├── ProfilePage/           # Página de perfil do usuário
│   └── SearchPage/            # Página inicial de busca
├── services/
│   └── githubApi.ts           # Integração com API do GitHub
├── App.tsx                    # Roteador principal
└── main.tsx                   # Entry point
```

## 🚀 Como Começar

### Pré-requisitos

- Node.js (v16+)
- npm ou yarn

### Instalação

```bash
# Clonar repositório
git clone https://github.com/seu-usuario/dev-finder.git
cd dev-finder

# Instalar dependências
npm install
```

### Desenvolvimento

```bash
# Iniciar servidor de desenvolvimento
npm run dev

# O app estará disponível em http://localhost:5173
```

### Build para Produção

```bash
npm run build
```

### Preview da Build

```bash
npm run preview
```

## 📖 Como Usar

1. **Na página inicial**, digite o nome de um usuário do GitHub no input
2. **Aguarde 500ms** - O sistema faz debounce automático
3. **Veja as sugestões** - Uma lista com até 8 usuários aparece
4. **Clique em um usuário** - Você é redirecionado para o perfil
5. **No perfil, explore**:
   - Informações do usuário (nome, bio, localização, seguidores)
   - Lista de repositórios
   - Ordene por nome ou quantidade de estrelas

## 🔑 Funcionalidades Principais

### Busca com Autocomplete

- Busca em tempo real com debounce de 500ms
- Sugestões ordenadas por relevância (começa com o texto digitado)
- Máximo de 8 sugestões por busca
- Imagem "Not Found" quando nenhum resultado é encontrado

### Perfil do Usuário

- Avatar do usuário
- Nome e username
- Bio/descrição
- Localização
- Contadores de followers/following

### Repositórios

- Listagem de repositórios (até 100)
- **Ordenação**:
  - Por nome (A-Z ou Z-A)
  - Por stars (crescente/decrescente)
- Link direto para repositório no GitHub
- Contador de stars

## 🔄 Fluxo de Dados

```
SearchPage (Home)
  ↓
SearchInput (busca + dropdown)
  ↓ (usuário clica)
ProfilePage
  ↓
├─ AsideProfile (dados do usuário)
└─ RepositoriesList (lista de repos com ordenação)
```

## 🌐 Integração com API

A aplicação utiliza a **GitHub API v3** com os seguintes endpoints:

```
GET /search/users?q={username}&per_page=8
GET /users/{username}
GET /users/{username}/repos?per_page=100&sort=stars
```

> Nota: A API do GitHub permite 60 requisições/hora sem autenticação.

## 📦 Dependências Principais

```json
{
  "react": "^19.2.4",
  "react-dom": "^19.2.4",
  "react-router-dom": "^7.14.0",
  "axios": "^1.15.0",
  "sass": "^1.99.0",
  "@phosphor-icons/react": "^2.1.10"
}
```

## 🎯 Melhorias Futuras

- [ ] Adicionar autenticação com GitHub (aumentar limite de requisições)
- [ ] Temas escuro/claro
- [ ] Salvar buscas recentes
- [ ] Filtros avançados (linguagem, data de criação, etc)
- [ ] Paginação de repositórios
- [ ] Análise de perfil (linguagens mais usadas, etc)

## 📝 Scripts Disponíveis

- `npm run dev` - Inicia server de desenvolvimento
- `npm run build` - Build para produção
- `npm run preview` - Preview da build
- `npm run lint` - Rodar ESLint

## 🐛 Troubleshooting

### A API está lenta

- A API do GitHub pode ser lenta. Aguarde alguns segundos.
- Verifique sua conexão de internet.

### Limite de requisições atingido

- A API do GitHub tem limite de 60 requisições/hora sem autenticação.
- Aguarde uma hora ou autentique via GitHub OAuth.

### Nenhum repositório aparece

- Alguns usuários podem ter repositórios privados.
- A aplicação mostra apenas repositórios públicos.

## 👨‍💻 Conceitos Aprendidos

Durante o desenvolvimento deste projeto, foram aplicados:

- **React Hooks**: useState, useEffect, useRef, useParams
- **Custom Hooks**: Gerenciamento de estado complexo
- **Debounce**: Otimização de requisições API
- **TypeScript**: Type safety e interfaces
- **React Router**: Navegação entre páginas
- **CSS Modules**: Estilização encapsulada com Sass
- **Integração de API**: Axios com tratamento de erros
- **Pontos de vista UI/UX**: Autocomplete, ordenação, feedback visual

## 👨‍💻 Autor

Desenvolvido como projeto de aprendizado em React + TypeScript.

## 📄 Licença

Este projeto está sob licença MIT.
