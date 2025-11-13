# BarOS - Sistema Inteligente de Gestão para Bares e Restaurantes

Sistema completo de gestão para bares e restaurantes com interface de chat AI integrada, desenvolvido com Next.js 16, React e Tailwind CSS.

## 🎯 Características Principais

- **Chat AI Integrado**: Interface conversacional para interação com o sistema
- **Sistema de Roles**: Diferentes visões para Cliente, Garçom, Cozinha, Gerente e Artista
- **Ranking e Leaderboard**: Sistema de gamificação com ranking em tempo real
- **Applets Modulares**: Componentes modulares para diferentes funcionalidades
- **Arquitetura Container/Presentational**: Separação clara entre lógica e apresentação
- **Tema Dark**: Interface moderna com tema escuro por padrão

## 🏗️ Arquitetura

O projeto segue o padrão **Container/Presentational Pattern**:

- **`containers/`**: Contém a lógica de negócio e estado
- **`components/`**: Contém apenas componentes visuais (pouca lógica)
- **`lib/`**: Utilitários e helpers
- **`hooks/`**: Custom hooks reutilizáveis
- **`context/`**: Context API para estado global

### Estrutura de Pastas

```
src/
├── app/                    # Next.js App Router
│   ├── layout.js          # Layout raiz com providers
│   ├── page.js            # Página principal
│   └── globals.css        # Estilos globais
├── containers/             # LÓGICA DE NEGÓCIO
│   ├── chat/              # Containers de chat
│   ├── applets/           # Containers de applets
│   └── modals/            # Containers de modais
├── components/             # COMPONENTES VISUAIS
│   ├── chat/              # Componentes de chat
│   ├── applets/           # Componentes de applets
│   └── modals/            # Componentes de modais
├── context/               # Context API
├── lib/                   # Utilitários
└── hooks/                 # Custom hooks
```

## 🚀 Instalação

1. **Clone o repositório**
```bash
git clone <repo-url>
cd botecoapp
```

2. **Instale as dependências**
```bash
npm install
```

3. **Execute o projeto em desenvolvimento**
```bash
npm run dev
```

4. **Acesse no navegador**
```
http://localhost:3000
```

## 📦 Dependências Principais

- **Next.js 16**: Framework React para produção
- **React 18**: Biblioteca UI
- **Tailwind CSS**: Framework CSS utilitário
- **next-themes**: Gerenciamento de temas
- **lucide-react**: Ícones
- **date-fns**: Manipulação de datas
- **@fontsource-variable/inter**: Fonte Inter Variable

## 🎮 Funcionalidades

### Para Cliente
- Ver cardápio
- Visualizar conta da mesa
- Chamar garçom
- Enviar drinks para outras mesas
- Avaliar experiência
- Pagar couvert artístico
- Deixar gorjetas
- Deixar depoimentos
- Ver artista da noite

### Para Garçom
- Ver mesas e status
- Gerenciar pedidos pendentes
- Acompanhar missões e XP
- Ver performance pessoal
- Ver ranking da equipe

### Para Cozinha
- Ver pedidos pendentes
- Gerenciar tempos de preparo
- Ver estoque baixo
- Ver ranking da cozinha

### Para Gerente
- Dashboard completo
- Performance da equipe
- Ranking global e board de liderança
- Definir metas
- Gerar relatórios
- Gerenciar estoque

### Para Artista da Noite
- Receber pedidos de música
- Ver gorjetas recebidas
- Ver avaliações
- Gerenciar perfil artístico

## 🔧 Configuração

### Arquivos de Configuração

Os arquivos de configuração estão em `content/settings/`:

- **`business.json`**: Configurações do negócio
- **`roles.json`**: Configuração de roles e visões
- **`theme.json`**: Cores e tema
- **`general.json`**: Configurações gerais

### Sistema de Visões de Roles

Cada role pode ter diferentes visões dependendo de quem está visualizando:

- **Self**: Visão própria da role
- **Gerente**: Visão do gerente sobre a role
- **Outras**: Visões customizadas

Exemplo em `content/settings/roles.json`:

```json
{
  "roles": {
    "garcom": {
      "views": {
        "self": {
          "tags": [...],
          "applets": [...]
        },
        "gerente": {
          "tags": [...],
          "applets": [...]
        }
      }
    }
  }
}
```

## 📝 Desenvolvimento

### Adicionar Novo Applet

1. **Criar componente visual** em `src/components/applets/NovoApplet.js`
2. **Criar container** em `src/containers/applets/NovoAppletContainer.js`
3. **Registrar no AiChatInterfaceContainer** para mapear comandos
4. **Adicionar ao roles.json** se necessário

### Adicionar Nova Role

1. **Adicionar configuração** em `content/settings/roles.json`
2. **Criar visões** apropriadas (self, gerente, etc)
3. **Adicionar tags e applets** disponíveis

## 🎨 Customização

### Cores do Tema

Edite `content/settings/theme.json` para customizar cores:

```json
{
  "colors": {
    "primary": "cyan",
    "roles": {
      "cliente": "cyan-400",
      "garcom": "amber-400",
      ...
    }
  }
}
```

### Estilos Globais

Edite `src/app/globals.css` para customizar estilos globais e animações.

## 📚 Documentação Adicional

- [Next.js Documentation](https://nextjs.org/docs)
- [Tailwind CSS Documentation](https://tailwindcss.com/docs)
- [React Documentation](https://react.dev)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT.

## 👥 Autores

- **Equipe BarOS** - Desenvolvimento inicial

## 🙏 Agradecimentos

- Comunidade Next.js
- Comunidade React
- Todos os contribuidores

