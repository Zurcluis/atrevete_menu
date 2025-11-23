# 🍽️ Atrevete Menu - Sistema Digital de Pedidos

![Next.js](https://img.shields.io/badge/Next.js-15.5.2-black)
![TypeScript](https://img.shields.io/badge/TypeScript-5.0-blue)
![Neon](https://img.shields.io/badge/Database-Neon-brightgreen)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-black)

Sistema completo de menu digital e gestão de pedidos para restaurante, com integração Neon PostgreSQL Database.

## ✨ Funcionalidades

### 👥 Para Clientes
- 📱 Menu digital interativo
- 🎨 Customização de pratos (Menu Atreve-te)
- 🛒 Carrinho de compras
- 💳 Finalização de pedidos
- 📊 Acompanhamento em tempo real

### 👨‍💼 Para Staff
- 📋 Gestão de mesas
- 📦 Controle de pedidos
- 📊 Dashboard administrativo
- 🔍 Monitoramento de performance

## 🚀 Tecnologias

- **Frontend**: Next.js 15.5.2, TypeScript, TailwindCSS
- **Backend**: Next.js API Routes
- **Database**: Neon PostgreSQL (Serverless)
- **State Management**: Zustand
- **Deploy**: Vercel

## 📦 Instalação Local

```bash
# Clone o repositório
git clone https://github.com/Zurcluis/atrevete_menu.git
cd atrevete_menu

# Instale as dependências
npm install

# Configure as variáveis de ambiente
cp .env.example .env
# Edite .env com suas credenciais

# Execute as migrações
npm run migrate:up

# Inicie o servidor de desenvolvimento
npm run dev
```

Acesse: http://localhost:3000

## 🗄️ Banco de Dados

### Estrutura de Tabelas

- `mesas` - Gestão de mesas
- `categorias_menu` - Categorias dos pratos
- `pratos` - Catálogo completo
- `ingredientes` - Ingredientes e customizações
- `pedidos` - Registro de pedidos
- `itens_pedido` - Itens dos pedidos
- `itens_pedido_ingredientes` - Personalizações

### Scripts Disponíveis

```bash
# Migrações
npm run migrate:up        # Executar migrações
npm run migrate:down      # Reverter última migração
npm run migrate:status    # Status das migrações
npm run migrate:stats     # Estatísticas do DB

# Backup
npm run backup:create     # Criar backup
npm run backup:restore    # Restaurar backup

# Monitoramento
npm run monitor           # Monitorar performance
npm run verify            # Verificar conexão
```

## 🔌 API Endpoints

### Menu
```http
GET  /api/menu              # Lista categorias
GET  /api/menu/[id]         # Pratos por categoria
```

### Mesas
```http
GET  /api/mesas             # Lista mesas
POST /api/mesas             # Criar mesa
```

### Pedidos
```http
GET  /api/pedidos           # Lista pedidos
POST /api/pedidos           # Criar pedido
```

## 🎯 Rotas Principais

### Cliente
- `/` - Homepage
- `/menu` - Menu digital
- `/menu-atrevete` - Menu customizável
- `/cart` - Carrinho
- `/payment` - Pagamento

### Staff
- `/staff` - Dashboard
- `/mesa-view` - Visualização de mesa

## 🔐 Variáveis de Ambiente

```env
DATABASE_URL=postgresql://...
NEON_API_KEY=...
NEON_PROJECT_ID=...
MAX_CONNECTIONS=20
IDLE_TIMEOUT=60000
CONNECTION_TIMEOUT=15000
```

## 📊 Performance

- ✅ Connection pooling otimizado
- ✅ Índices de database
- ✅ Static pages pré-renderizadas
- ✅ Code splitting automático
- ✅ Image optimization

**Métricas**:
- First Load JS: ~124 kB
- Build time: ~15s
- 18 rotas estáticas
- 4 API endpoints

## 🚀 Deploy na Vercel

1. Conecte o repositório na Vercel
2. Configure as variáveis de ambiente
3. Deploy automático!

Veja instruções detalhadas em: [`INSTRUCOES_DEPLOY.md`](./INSTRUCOES_DEPLOY.md)

## 📁 Estrutura do Projeto

```
atrevete_menu/
├── src/
│   ├── app/                    # Páginas Next.js
│   │   ├── api/               # API Routes
│   │   ├── menu/              # Páginas do menu
│   │   └── ...
│   ├── components/            # Componentes React
│   ├── hooks/                 # Custom hooks
│   ├── lib/                   # Utilitários
│   │   ├── database.ts       # Conexão Neon
│   │   ├── migrations.ts     # Sistema de migrações
│   │   ├── monitoring.ts     # Monitoramento
│   │   └── backup.ts         # Sistema de backup
│   ├── migrations/            # Scripts de migração
│   ├── scripts/               # Scripts utilitários
│   ├── store/                 # Zustand stores
│   └── types/                 # TypeScript types
├── public/                    # Assets estáticos
├── .env                       # Variáveis de ambiente
├── vercel.json               # Configuração Vercel
└── package.json              # Dependências
```

## 🛠️ Desenvolvimento

### Comandos

```bash
npm run dev          # Desenvolvimento
npm run build        # Build produção
npm run start        # Servidor produção
npm run lint         # ESLint
```

### Contribuindo

1. Fork o projeto
2. Crie uma branch: `git checkout -b feature/nova-feature`
3. Commit: `git commit -m 'Add nova feature'`
4. Push: `git push origin feature/nova-feature`
5. Abra um Pull Request

## 📝 Documentação

- [`DEPLOY_VERCEL.md`](./DEPLOY_VERCEL.md) - Guia de deploy
- [`INSTRUCOES_DEPLOY.md`](./INSTRUCOES_DEPLOY.md) - Instruções finais
- [`README_MIGRACAO.md`](./README_MIGRACAO.md) - Migração Neon DB
- [`IMPLEMENTACAO_COMPLETA.md`](./IMPLEMENTACAO_COMPLETA.md) - Detalhes técnicos

## 🐛 Troubleshooting

Veja a seção completa de troubleshooting em [`INSTRUCOES_DEPLOY.md`](./INSTRUCOES_DEPLOY.md#-troubleshooting)

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Autor

**Luis Miguel**
- GitHub: [@Zurcluis](https://github.com/Zurcluis)

## 🙏 Agradecimentos

- [Next.js](https://nextjs.org/)
- [Neon](https://neon.tech/)
- [Vercel](https://vercel.com/)
- [Zustand](https://github.com/pmndrs/zustand)

---

**Status**: ✅ Pronto para Produção

**Última atualização**: ${new Date().toISOString()}

---

## 📞 Suporte

Para questões ou suporte:
- 📧 Email: [seu-email]
- 💬 Issues: [GitHub Issues](https://github.com/Zurcluis/atrevete_menu/issues)

---

⭐ Se este projeto foi útil, considere dar uma estrela no GitHub!
