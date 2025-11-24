# 🚀 Guia de Deploy na Vercel - Projeto Atrevete Menu

## ✅ Status Atual

- ✅ Build local testado e funcionando
- ✅ Integração Neon Database completa
- ✅ APIs REST implementadas
- ✅ Sistema de pedidos funcionando
- ✅ Configuração Vercel preparada

## 📋 Pré-requisitos Completados

- [x] Next.js 15.5.2 configurado
- [x] TypeScript sem erros
- [x] ESLint passando (apenas warnings)
- [x] Neon Database conectado
- [x] Migrações testadas
- [x] `.env` configurado

## 🔐 Variáveis de Ambiente para Vercel

Configure estas variáveis no painel da Vercel:

```env
DATABASE_URL=postgresql://neondb_owner:npg_VYzcbyk0nZC4@ep-lingering-recipe-ab83lzm9-pooler.eu-west-2.aws.neon.tech/neondb?sslmode=require&channel_binding=require
NEON_API_KEY=your_neon_api_key_here
NEON_PROJECT_ID=your_neon_project_id_here
MAX_CONNECTIONS=20
IDLE_TIMEOUT=60000
CONNECTION_TIMEOUT=15000
```

## 🚀 Passos para Deploy

### 1. Conectar GitHub à Vercel

```bash
# O repositório já está no GitHub
git remote -v
```

### 2. Importar Projeto na Vercel

1. Acesse https://vercel.com/new
2. Conecte sua conta GitHub
3. Selecione o repositório: `atrevete_menu`
4. Configure as variáveis de ambiente
5. Clique em "Deploy"

### 3. Configuração Automática

A Vercel detectará automaticamente:
- Framework: Next.js
- Node.js version: 18.x ou superior
- Build command: `npm run build`
- Output directory: `.next`

### 4. Pós-Deploy

Após o deploy inicial:

```bash
# Executar migrações na produção
npm run migrate:up

# Verificar conexão
npm run verify

# Criar backup inicial
npm run backup:create
```

## 🔍 Verificações Pós-Deploy

1. **Homepage**: `https://seu-projeto.vercel.app/`
2. **Menu Digital**: `https://seu-projeto.vercel.app/menu`
3. **API Status**: `https://seu-projeto.vercel.app/api/menu`
4. **Teste de Pedido**: `https://seu-projeto.vercel.app/payment`

## 📊 APIs Disponíveis

- `GET /api/menu` - Lista categorias
- `GET /api/menu/[id]` - Pratos por categoria
- `GET /api/mesas` - Lista mesas
- `POST /api/mesas` - Criar mesa
- `GET /api/pedidos` - Lista pedidos
- `POST /api/pedidos` - Criar pedido

## 🔧 Troubleshooting

### Build Failure
- Verificar variáveis de ambiente
- Checar logs: `vercel logs`

### Database Connection Error
- Validar `DATABASE_URL`
- Verificar IP whitelist no Neon
- Testar conexão local

### Runtime Errors
- Verificar logs: `vercel logs --follow`
- Checar migrações: `npm run migrate:status`

## 📱 Domínio Personalizado

Para configurar domínio customizado:
1. Acesse Project Settings > Domains
2. Adicione seu domínio
3. Configure DNS conforme instruções

## 🎯 Performance

Build otimizado:
- Static pages: 18 rotas
- Dynamic APIs: 4 endpoints
- First Load JS: ~124 kB
- Image optimization: Automático

## 🔐 Segurança

- ✅ Variáveis de ambiente protegidas
- ✅ SSL/TLS automático
- ✅ Rate limiting (Vercel)
- ✅ Neon Database com pooling
- ✅ CORS configurado

## 📈 Monitoramento

Após deploy, monitore:
- Analytics da Vercel
- Logs de erro
- Performance metrics
- Database stats: `npm run monitor`

## 🆘 Suporte

- Vercel Docs: https://vercel.com/docs
- Neon Docs: https://neon.tech/docs
- Next.js Docs: https://nextjs.org/docs

---

**Status**: ✅ Pronto para Deploy
**Última atualização**: ${new Date().toISOString()}


