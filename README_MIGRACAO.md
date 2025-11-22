# Guia de Migração e Otimização do Neon Database

Este projeto implementa uma estratégia completa de migração e otimização para Neon Database, incluindo sistema de migrações, monitoramento, backup e gerenciamento de branches.

## 📋 Pré-requisitos

1. Conta no Neon Database
2. Variáveis de ambiente configuradas (veja `ENV_VARIABLES.md`)
3. Node.js instalado

## 🚀 Instalação

```bash
npm install
```

## ⚙️ Configuração

1. Copie as variáveis de ambiente do arquivo `ENV_VARIABLES.md`
2. Crie um arquivo `.env` na raiz do projeto
3. Preencha as variáveis com seus valores do Neon

## 📝 Comandos Disponíveis

### Migrações

```bash
# Executar todas as migrações pendentes
npm run migrate:up

# Ver status das migrações
npm run migrate:status

# Reverter uma migração específica
npm run migrate:down <nome_da_migracao>

# Ver estatísticas do banco
npm run migrate:stats
```

### Backup

```bash
# Criar backup
npm run backup:create

# Criar backup com nome específico
npm run backup:create meu_backup

# Restaurar backup
npm run backup:restore backups/backup_2024-01-01.sql
```

### Monitoramento

```bash
# Ver métricas de performance
npm run monitor
```

## 📁 Estrutura de Arquivos

```
src/
├── lib/
│   ├── database.ts           # Configuração e adapter do Neon
│   ├── migrations.ts         # Sistema de migrações
│   ├── monitoring.ts         # Monitoramento de performance
│   └── backup.ts             # Sistema de backup
├── migrations/
│   ├── 001_initial.ts        # Migração inicial (tabelas)
│   ├── 002_add_indexes.ts   # Índices de performance
│   └── 003_optimize.ts       # Otimizações e constraints
├── scripts/
│   ├── migrate.ts            # Script de migração
│   ├── backup.ts             # Script de backup
│   ├── monitor.ts            # Script de monitoramento
│   └── branch-management.ts  # Gerenciamento de branches
└── config/
    └── neon.ts               # Configurações do Neon
```

## 🔧 Verificações Críticas

Antes de executar migrações, execute estas verificações:

```bash
# 1. Verificar conexão com Neon Database
node -e "const { neon } = require('@neondatabase/serverless'); const sql = neon(process.env.DATABASE_URL); sql\`SELECT version()\`.then(r => console.log('✅ Neon conectado:', r[0].version))"

# 2. Verificar variáveis de ambiente
echo "DATABASE_URL: ${DATABASE_URL:0:20}..."
echo "NEON_API_KEY: ${NEON_API_KEY:0:10}..."

# 3. Testar build
npm run build
```

## 📊 Migrações Incluídas

### 001_initial.ts
Cria todas as tabelas base do sistema:
- `mesas` - Mesas do restaurante
- `categorias_menu` - Categorias do menu
- `pratos` - Pratos disponíveis
- `ingredientes` - Ingredientes para personalização
- `pedidos` - Pedidos dos clientes
- `itens_pedido` - Itens de cada pedido
- `itens_pedido_ingredientes` - Relação ingredientes/itens

### 002_add_indexes.ts
Cria índices otimizados para:
- Buscas por código de mesa
- Filtros por estado
- Queries de pedidos por mesa
- Buscas de pratos por categoria
- E muito mais...

### 003_optimize.ts
Aplica otimizações:
- Constraints de validação
- Triggers para atualização automática de `updated_at`
- Validações de estados

## 🔍 Monitoramento

O sistema de monitoramento rastreia:
- Queries lentas (>1s)
- Taxa de erros
- Estatísticas de conexões
- Estatísticas de tabelas e índices
- Queries mais executadas

## 💾 Backup

O sistema de backup:
- Cria backups completos do banco
- Mantém apenas os últimos 10 backups
- Permite restauração completa
- Executa em transações para segurança

## 🌿 Branches (Neon)

Para usar branches do Neon para desenvolvimento:

1. Instale a CLI do Neon: `npm install -g neonctl`
2. Configure suas credenciais
3. Use o `BranchManager` em `src/scripts/branch-management.ts`

## ⚠️ Troubleshooting

### Migrações lentas
- Verifique se os índices estão sendo criados com `CONCURRENTLY`
- Execute migrações em horários de baixo tráfego

### Conexões esgotadas
- Ajuste `MAX_CONNECTIONS` no `.env`
- Verifique se o pool está sendo reutilizado corretamente

### Queries lentas
- Execute `npm run migrate:stats` para identificar problemas
- Verifique se os índices necessários existem
- Use `EXPLAIN ANALYZE` nas queries problemáticas

## ✅ Checklist de Implementação

- [x] Sistema de migração implementado
- [x] Índices otimizados criados
- [x] Sistema de monitoramento ativo
- [x] Sistema de backup configurado
- [x] Scripts de gerenciamento criados
- [x] Documentação completa

## 📚 Recursos Adicionais

- [Documentação Neon](https://neon.tech/docs)
- [PostgreSQL Performance](https://www.postgresql.org/docs/current/performance-tips.html)

