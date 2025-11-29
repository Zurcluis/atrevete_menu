# Atreve-te Menu 🍽️

Sistema completo de gestão de pedidos para restaurante, desenvolvido com Next.js 15, React 19, TypeScript e Neon Database (PostgreSQL).

> 📋 **Documentação de Funcionalidades**: Consulte o [CHANGELOG.md](./CHANGELOG.md) para ver todas as funcionalidades implementadas e atualizações recentes. **Sempre consulte este documento antes de implementar novas funcionalidades.**

## 🚀 Funcionalidades

### Para Clientes
- 📱 Interface moderna iOS 26 Liquid Glass Design
- 🍴 Visualização interativa do menu
- 🎨 Personalização de pratos (Brunch Atreve-te a Escolher)
- 🪑 Seleção de mesa
- 🛒 Carrinho de compras
- 👁️ Visualização 3D dos pratos na mesa
- 💳 Sistema de pagamento

### Para Staff
- 📊 Painel de gestão de pedidos
- 🔄 Acompanhamento de status em tempo real
- 📈 Estatísticas e monitoramento

## 🛠️ Tecnologias

- **Framework**: Next.js 15.5.2 (App Router)
- **UI**: React 19.1.0, Tailwind CSS 4
- **State Management**: Zustand 5.0
- **Database**: Neon PostgreSQL 17.5
- **TypeScript**: 5.x
- **Componentes**: Headless UI, Heroicons

## 📦 Database & Migrações

### Sistema Completo de Migrações
- ✅ 8 tabelas criadas (mesas, menu, pedidos, ingredientes)
- ✅ 17 índices otimizados para performance máxima
- ✅ Sistema de backup e restore automatizado
- ✅ Monitoramento de performance em tempo real
- ✅ Triggers e constraints de validação

### Comandos de Database

```bash
# Verificar conexão
npm run verify

# Executar migrações
npm run migrate:up

# Ver status das migrações
npm run migrate:status

# Ver estatísticas do banco
npm run migrate:stats

# Criar backup
npm run backup:create

# Monitorar performance
npm run monitor
```

## 🚀 Como Começar

### Pré-requisitos
- Node.js 20+
- Conta no Neon Database

### Instalação

1. Clone o repositório:
```bash
git clone https://github.com/Zurcluis/atrevete_menu.git
cd atrevete_menu
```

2. Instale as dependências:
```bash
npm install
```

3. Configure as variáveis de ambiente:
```bash
cp .env.example .env
```

Edite o arquivo `.env` com suas credenciais do Neon:
```env
DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require
NEON_API_KEY=your_api_key
NEON_PROJECT_ID=your_project_id
```

4. Execute as migrações:
```bash
npm run migrate:up
```

5. Inicie o servidor de desenvolvimento:
```bash
npm run dev
```

Abra [http://localhost:3000](http://localhost:3000) no navegador.

## 📁 Estrutura do Projeto

```
atrevete_menu/
├── src/
│   ├── app/              # Páginas Next.js (App Router)
│   │   ├── menu/         # Menu principal
│   │   ├── cart/         # Carrinho
│   │   ├── payment/      # Pagamento
│   │   └── staff/        # Painel staff
│   ├── components/       # Componentes reutilizáveis
│   ├── lib/              # Bibliotecas core
│   │   ├── database.ts   # Configuração Neon
│   │   ├── migrations.ts # Sistema de migrações
│   │   ├── monitoring.ts # Monitoramento
│   │   └── backup.ts     # Backup/Restore
│   ├── migrations/       # Arquivos de migração
│   ├── scripts/          # Scripts de gestão
│   ├── store/            # Zustand store
│   └── types/            # TypeScript types
├── public/               # Assets estáticos
└── backups/             # Backups do banco
```

## 🗃️ Modelo de Dados

### Tabelas Principais
- **mesas** - Gestão de mesas do restaurante
- **categorias_menu** - Categorias do menu
- **pratos** - Pratos disponíveis
- **ingredientes** - Ingredientes para personalização
- **pedidos** - Pedidos dos clientes
- **itens_pedido** - Itens de cada pedido
- **itens_pedido_ingredientes** - Relações ingredientes/itens

## 🎨 Design System

- **Paleta de Cores**: Tons escuros com acentos em cobre/laranja
- **Estilo**: iOS 26 Liquid Glass Design
- **Efeitos**: Glass morphism, blur, gradientes
- **Layout**: Mobile-first, responsivo

## 📝 Scripts Disponíveis

```bash
# Desenvolvimento
npm run dev          # Inicia servidor dev
npm run build        # Build para produção
npm run start        # Inicia servidor produção
npm run lint         # Linter

# Database
npm run migrate:up        # Executar migrações
npm run migrate:down      # Reverter migração
npm run migrate:status    # Status das migrações
npm run migrate:stats     # Estatísticas do banco
npm run backup:create     # Criar backup
npm run backup:restore    # Restaurar backup
npm run monitor          # Monitorar performance
npm run verify           # Verificar conexão
```

## 🔒 Segurança

- ✅ Variáveis de ambiente protegidas
- ✅ Conexões SSL com Neon Database
- ✅ Validação de dados com constraints
- ✅ Transações para integridade de dados
- ✅ Padrão OWASP Top 10 seguido

## 📈 Performance

- ✅ 17 índices otimizados
- ✅ Pool de conexões configurado (20 máx)
- ✅ Queries otimizadas com prepared statements
- ✅ Monitoramento de queries lentas (>1s)
- ✅ Retry automático em caso de falha

## 📚 Documentação

- [Guia de Migrações](README_MIGRACAO.md)
- [Variáveis de Ambiente](ENV_VARIABLES.md)
- [Implementação Completa](IMPLEMENTACAO_COMPLETA.md)
- [Configuração Testada](CONFIGURACAO_TESTADA.md)

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é privado.

## 👥 Autores

- [@Zurcluis](https://github.com/Zurcluis)

## 🙏 Agradecimentos

- Design inspirado no Atreve-te Brunch Bar
- Next.js pela framework incrível
- Neon pela plataforma de database serverless

---

**Status do Projeto**: ✅ Em Desenvolvimento Ativo

**Última Atualização**: 22/11/2025
