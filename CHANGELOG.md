# 📋 Changelog - Atreve-te Menu

Documento de registro de todas as funcionalidades e atualizações implementadas no projeto.

> **⚠️ IMPORTANTE**: 
> - **Sempre consulte este documento ANTES de implementar novas funcionalidades** para evitar duplicação e garantir consistência
> - **Atualize este documento SEMPRE que implementar uma nova funcionalidade** ou corrigir um bug
> - Use este documento como referência para entender o que já foi feito e o que ainda precisa ser implementado

## 📖 Como Usar Este Documento

1. **Antes de implementar uma nova funcionalidade**:
   - Verifique se já está implementada (seção correspondente)
   - Verifique se está na lista de "Funcionalidades Sugeridas"
   - Consulte a seção de "Problemas Conhecidos" para evitar problemas similares

2. **Após implementar uma nova funcionalidade**:
   - Adicione na seção correspondente com status ✅
   - Inclua detalhes técnicos (arquivos, endpoints, etc.)
   - Atualize a data da última atualização
   - Remova da lista de "Funcionalidades Sugeridas" se estava lá

3. **Ao corrigir um bug**:
   - Mova da seção "Problemas Conhecidos" para uma nova seção "Correções" com data
   - Documente a solução aplicada

---

## 📅 Última Atualização: 2025-01-XX

---

## 🎯 Visão Geral do Projeto

Sistema completo de gestão de pedidos para restaurante desenvolvido com:
- **Next.js 15.5.2** (App Router)
- **React 19.1.0**
- **TypeScript 5.x**
- **Neon PostgreSQL 17.5**
- **Zustand 5.0** (State Management)
- **Tailwind CSS 4**
- **Design System**: iOS 26 Liquid Glass

---

## 🗄️ Sistema de Banco de Dados

### ✅ Migrações e Estrutura

**Status**: ✅ Implementado e Funcional

#### Tabelas Criadas
- `mesas` - Gestão de mesas do restaurante
- `categorias_menu` - Categorias do menu (Brunch, Tostas, Bowls, etc.)
- `pratos` - Pratos disponíveis no menu
- `ingredientes` - Ingredientes para personalização de pratos
- `pedidos` - Pedidos dos clientes
- `itens_pedido` - Itens de cada pedido
- `itens_pedido_ingredientes` - Relação entre itens e ingredientes personalizados
- `migrations` - Controle de versão de migrações

#### Índices Otimizados
- ✅ 17 índices criados para performance máxima
- ✅ Índices compostos para queries complexas
- ✅ Índices parciais para estados específicos
- ✅ Índices para relações entre tabelas

#### Funcionalidades de Database
- ✅ Sistema de migrações com transações (rollback automático)
- ✅ Controle de versão de migrações
- ✅ Execução sequencial e segura
- ✅ Rollback individual de migrações
- ✅ Pool de conexões configurado
- ✅ Retry automático em caso de falha
- ✅ Constraints de validação
- ✅ Triggers para atualização automática

#### Scripts Disponíveis
```bash
npm run migrate:up          # Executar migrações pendentes
npm run migrate:down <nome> # Reverter migração específica
npm run migrate:status      # Ver status das migrações
npm run migrate:stats       # Ver estatísticas do banco
npm run backup:create       # Criar backup
npm run backup:restore <caminho> # Restaurar backup
npm run monitor             # Monitorar performance
npm run verify              # Verificar configuração
```

#### Arquivos de Migração
- `src/migrations/001_initial.ts` - Criação de todas as tabelas base
- `src/migrations/002_add_indexes.ts` - Índices otimizados
- `src/migrations/003_optimize.ts` - Constraints, triggers e otimizações

#### Bibliotecas Core
- `src/lib/database.ts` - Configuração otimizada do Neon com singleton pattern
- `src/lib/migrations.ts` - Sistema completo de migrações com transações
- `src/lib/monitoring.ts` - Monitoramento de performance em tempo real
- `src/lib/backup.ts` - Sistema de backup e restore automatizado

---

## 🎨 Interface do Cliente

### ✅ Página Inicial (`/`)
**Status**: ✅ Implementado

**Funcionalidades**:
- Logo "Atreve-te...!" exibido
- Planta do restaurante com mesas numeradas
- Design iOS 26 Liquid Glass
- Redirecionamento automático para seleção de mesa

### ✅ Seleção de Mesa (`/select-table`)
**Status**: ✅ Implementado (com problemas conhecidos)

**Funcionalidades**:
- Formulário para inserir número da mesa
- Seleção de lugar na mesa (1, 2, 3, 4)
- Armazenamento em estado global (Zustand)

**Problemas Conhecidos**:
- ⚠️ Botão "Ver Menu" não executa ação (formulário não funciona)
- ⚠️ Cliente pode ficar preso nesta página

**Melhorias Sugeridas**:
- Permitir clicar diretamente nas mesas da planta
- Mostrar mesas ocupadas/livres com cores diferentes

### ✅ Seleção de Idioma (`/idioma`)
**Status**: ✅ Implementado

**Funcionalidades**:
- 4 opções de idioma (PT, GB, FR, ES)
- Interface visual moderna
- Redirecionamento para menu após seleção

**Melhorias Sugeridas**:
- Adicionar bandeiras reais em vez de só códigos
- Mostrar idioma atual selecionado no header do menu

### ✅ Menu Digital (`/menu`)
**Status**: ✅ Implementado e Funcional

**Funcionalidades**:
- Navegação por categorias (pills no topo e bottom nav)
- Visualização de pratos por categoria
- Cards de pratos com:
  - Nome e descrição
  - Preço
  - Imagem (quando disponível)
  - Botão "Adicionar ao Pedido"
  - Botão "Personalizar" (para pratos com configuração)
- Badge de contagem no carrinho
- Barra flutuante "Ver Pedido" quando há itens no carrinho
- Feedback visual ao adicionar item (animação verde)
- Loading states e skeletons
- Design responsivo mobile-first

**API Endpoints**:
- `GET /api/menu` - Lista todas as categorias
- `GET /api/menu/[categoriaId]` - Lista pratos de uma categoria

**Melhorias Sugeridas**:
- Adicionar imagens aos pratos que faltam
- Mostrar alérgenos/ingredientes principais
- Adicionar filtros (vegetariano, sem glúten, etc.)
- Indicar pratos populares/recomendados
- Mostrar tempo de preparação estimado por prato

### ✅ Página do Produto (`/produto/[id]`)
**Status**: ✅ Implementado

**Funcionalidades**:
- Visualização detalhada do prato
- Personalização de pratos (especialmente Brunch)
- Adicionar ao carrinho com opções selecionadas

**API Endpoints**:
- `GET /api/produto/[id]` - Busca detalhes do prato

### ✅ Personalização de Brunch (`/custom-brunch`)
**Status**: ✅ Implementado

**Funcionalidades**:
- Sistema "Atreve-te a Escolher" para criar brunch personalizado
- Seleção de opções principais
- Seleção de tipo de pão
- Seleção de toppings
- Seleção de frutas
- Seleção de bebida quente
- Cálculo de preço dinâmico

### ✅ Carrinho de Compras (`/cart`)
**Status**: ✅ Implementado e Funcional

**Funcionalidades**:
- Lista de itens adicionados
- Exibição de imagem, nome e preço de cada item
- Campo para adicionar notas gerais do pedido
- Botões Editar/Remover para cada item
- Cálculo automático do total
- Botão "Enviar Pedido"
- Persistência no localStorage (Zustand persist)

**Store**: `src/store/cart-store.ts`

**Melhorias Sugeridas**:
- Mostrar número da mesa selecionada
- Permitir alterar quantidade diretamente (+ / -)
- Mostrar estimativa de tempo total de preparação
- Adicionar notas por item (não só notas gerais)
- Modal de confirmação antes de enviar

### ✅ Visualização 3D na Mesa (`/mesa-view`)
**Status**: ✅ Implementado

**Funcionalidades**:
- Visualização do prato sobreposto na foto da mesa
- Opção "Ver na mesa" para pratos compatíveis

### ✅ Acompanhamento de Pedido (`/pedido/[id]`)
**Status**: ✅ Implementado e Funcional

**Funcionalidades**:
- Exibição do número do pedido
- Estado atual do pedido ("Pedido Recebido", "Em Preparação", etc.)
- Barra de progresso visual (4 etapas)
- Tempo estimado de preparação
- Lista de itens do pedido
- Atualização em tempo real

**Estados do Pedido**:
- `rascunho` - Pedido ainda não enviado
- `enviado` - Pedido recebido pelo restaurante
- `em_preparacao` - Pedido sendo preparado
- `servido` - Pedido servido na mesa
- `pago` - Pedido pago

**Melhorias Sugeridas**:
- Notificação sonora quando estado muda
- Mostrar hora estimada de entrega
- Botão para chamar funcionário
- Permitir adicionar mais itens ao pedido

### ✅ Sistema de Pagamento (`/payment`)
**Status**: ✅ Implementado

**Funcionalidades**:
- Interface de pagamento
- Integração com sistema de pedidos

---

## 👨‍💼 Painel Administrativo

### ✅ Dashboard Admin (`/admin`)
**Status**: ✅ Implementado e Funcional

**Funcionalidades**:
- Cards de estatísticas:
  - Novos Pedidos (com destaque e animação)
  - Pedidos Em Preparação
  - Total de Pedidos Hoje
  - Faturamento do Dia
- Lista de pedidos ativos em cards
- Atualização automática a cada 5 segundos
- Botão de atualização manual
- Visualização de:
  - Número do pedido
  - Mesa e tempo estimado
  - Estado do pedido (com cores e badges)
  - Lista de itens com quantidades e preços
  - Notas do cliente (gerais e por item)
  - Total do pedido
- Ações por estado:
  - `enviado` → Botão "👨‍🍳 Preparar"
  - `em_preparacao` → Botão "🍽️ Servir"
  - `servido` → Botão "💰 Pago"

**API Endpoints**:
- `GET /api/pedidos` - Lista todos os pedidos
- `PATCH /api/pedidos/[id]` - Atualiza estado do pedido
- `GET /api/admin/estatisticas/resumo` - Estatísticas gerais

### ✅ Gestão de Cardápio (`/admin/cardapio`)
**Status**: ✅ Implementado

**Funcionalidades**:
- Visualização de pratos
- Gestão de categorias
- CRUD de pratos

**API Endpoints**:
- `GET /api/admin/pratos` - Lista todos os pratos
- `GET /api/admin/pratos/[id]` - Busca prato específico
- `POST /api/admin/pratos` - Cria novo prato
- `PATCH /api/admin/pratos/[id]` - Atualiza prato
- `DELETE /api/admin/pratos/[id]` - Remove prato

### ✅ Estatísticas (`/admin/estatisticas`)
**Status**: ✅ Implementado

**Funcionalidades**:
- Estatísticas detalhadas
- Relatórios de vendas
- Análise de performance

**API Endpoints**:
- `GET /api/admin/estatisticas` - Estatísticas gerais
- `GET /api/admin/estatisticas/resumo` - Resumo estatístico
- `GET /api/admin/estatisticas/vendas` - Relatório de vendas

### ✅ Gestão de Mesas (`/admin/mesas`)
**Status**: ✅ Implementado (via API)

**Funcionalidades**:
- CRUD de mesas
- Status de ocupação

**API Endpoints**:
- `GET /api/admin/mesas` - Lista todas as mesas
- `GET /api/admin/mesas/[id]` - Busca mesa específica
- `POST /api/admin/mesas` - Cria nova mesa
- `PATCH /api/admin/mesas/[id]` - Atualiza mesa
- `DELETE /api/admin/mesas/[id]` - Remove mesa

---

## 🛒 Sistema de Carrinho (Zustand Store)

### ✅ Implementação Completa
**Arquivo**: `src/store/cart-store.ts`

**Funcionalidades**:
- Adicionar itens ao carrinho
- Atualizar itens existentes
- Remover itens
- Limpar carrinho completo
- Calcular total automaticamente
- Adicionar notas gerais do pedido
- Suporte a personalização (selectedOptions)
- Suporte a configuração de menu (menuConfig)
- Persistência no localStorage
- Tipos TypeScript completos

**Interface CartItem**:
```typescript
{
  cartItemId: string;
  id: string;
  name: string;
  price: number;
  quantity: number;
  image?: string;
  selectedOptions?: SelectedOption[];
  notes?: string;
  menuConfig?: {
    opcaoPrincipal?: string;
    tipoPao?: string;
    topping?: string;
    fruta?: string;
    bebidaQuente?: string;
  };
}
```

---

## 📡 API Routes Implementadas

### Menu
- ✅ `GET /api/menu` - Lista categorias do menu
- ✅ `GET /api/menu/[categoriaId]` - Lista pratos de uma categoria

### Produtos
- ✅ `GET /api/produto/[id]` - Busca detalhes de um prato

### Pedidos
- ✅ `GET /api/pedidos` - Lista todos os pedidos
- ✅ `POST /api/pedidos` - Cria novo pedido
- ✅ `GET /api/pedidos/[id]` - Busca pedido específico
- ✅ `PATCH /api/pedidos/[id]` - Atualiza pedido (principalmente estado)

### Admin - Pratos
- ✅ `GET /api/admin/pratos` - Lista todos os pratos
- ✅ `POST /api/admin/pratos` - Cria novo prato
- ✅ `GET /api/admin/pratos/[id]` - Busca prato específico
- ✅ `PATCH /api/admin/pratos/[id]` - Atualiza prato
- ✅ `DELETE /api/admin/pratos/[id]` - Remove prato

### Admin - Mesas
- ✅ `GET /api/admin/mesas` - Lista todas as mesas
- ✅ `POST /api/admin/mesas` - Cria nova mesa
- ✅ `GET /api/admin/mesas/[id]` - Busca mesa específica
- ✅ `PATCH /api/admin/mesas/[id]` - Atualiza mesa
- ✅ `DELETE /api/admin/mesas/[id]` - Remove mesa

### Admin - Estatísticas
- ✅ `GET /api/admin/estatisticas` - Estatísticas gerais
- ✅ `GET /api/admin/estatisticas/resumo` - Resumo estatístico
- ✅ `GET /api/admin/estatisticas/vendas` - Relatório de vendas

### Upload
- ✅ `POST /api/upload` - Upload de imagens para pratos

---

## 🎨 Design System

### ✅ Estilo iOS 26 Liquid Glass
**Status**: ✅ Implementado

**Características**:
- Paleta de cores: Tons escuros (#0A0A0A) com acentos em cobre/laranja (#D4A03A)
- Efeitos de glass morphism
- Blur e gradientes
- Animações suaves
- Layout mobile-first
- Responsivo para todos os dispositivos

### Componentes Reutilizáveis
- ✅ `BottomNav.tsx` - Navegação inferior
- ✅ `Button.tsx` - Botões estilizados
- ✅ `Card.tsx` - Cards com glass effect
- ✅ `CategoryIcon.tsx` - Ícones de categorias
- ✅ `CategoryNav.tsx` - Navegação de categorias
- ✅ `DishCard.tsx` - Card de prato
- ✅ `TableSelector.tsx` - Seletor de mesa

### Classes CSS Customizadas
- `header-glass` - Header com efeito glass
- `glass-card` - Card com efeito glass
- `glass-card-gold` - Card glass com destaque dourado
- `btn-gold` - Botão dourado
- `btn-glass` - Botão com efeito glass
- `btn-icon` - Botão de ícone
- `btn-icon-gold` - Botão de ícone dourado
- `category-pill` - Pílula de categoria
- `category-pill-active` - Pílula ativa
- `fab-cart` - Floating Action Button do carrinho
- `badge-count` - Badge de contagem
- `text-gradient-gold` - Texto com gradiente dourado

---

## 🔧 Configuração e Deploy

### ✅ Variáveis de Ambiente
**Arquivo**: `.env`

**Variáveis Necessárias**:
```env
DATABASE_URL=postgresql://user:password@host.neon.tech/dbname?sslmode=require
NEON_API_KEY=your_neon_api_key_here
NEON_PROJECT_ID=your_neon_project_id_here
MAX_CONNECTIONS=20
IDLE_TIMEOUT=60000
CONNECTION_TIMEOUT=15000
```

### ✅ GitHub
**Status**: ✅ Configurado

**Repositório**: https://github.com/Zurcluis/atrevete_menu.git

**Commits Principais**:
- Implementação completa da migração e otimização do Neon Database
- Documentação e configuração (.gitignore, README.md)

### ✅ Scripts NPM
```bash
npm run dev          # Desenvolvimento (Turbopack)
npm run build        # Build para produção (Turbopack)
npm run start        # Servidor de produção
npm run lint         # Linter
```

---

## 🐛 Problemas Conhecidos

### 🔴 Críticos
1. **Formulário de seleção de mesa não funciona**
   - Botão "Ver Menu" não executa ação
   - Cliente fica preso nesta página
   - **Localização**: `/select-table`

2. **Botão "Ver Pedido" (barra flutuante) não navega**
   - Precisa de feedback ou navegação funcional
   - **Localização**: `/menu`

### 🟡 Melhorias de UX/UI
- Alguns textos aparecem cortados (problema de encoding: "Me a" em vez de "Mesa")
- Faltam imagens em muitos pratos
- Não há filtros de pratos (vegetariano, sem glúten, etc.)
- Não há indicação de pratos populares/recomendados
- Não há tempo de preparação estimado por prato
- Não há notas por item no carrinho (só notas gerais)
- Não há modal de confirmação antes de enviar pedido
- Não há notificação sonora quando estado do pedido muda
- Não há botão para chamar funcionário
- Não há opção de adicionar mais itens ao pedido após enviado

---

## 💡 Funcionalidades Sugeridas (Não Implementadas)

### Para Clientes
- [ ] Chamar Funcionário - Botão para solicitar ajuda
- [ ] Pedir Conta - Botão direto para solicitar a conta
- [ ] Histórico de Pedidos - Ver pedidos anteriores
- [ ] Avaliação - Avaliar o pedido após finalizado
- [ ] QR Code - Gerar QR code para partilhar mesa com amigos
- [ ] Dividir Conta - Opção para dividir entre pessoas da mesa
- [ ] Filtros de pratos (vegetariano, sem glúten, etc.)
- [ ] Indicação de pratos populares/recomendados
- [ ] Tempo de preparação estimado por prato
- [ ] Notas por item no carrinho
- [ ] Modal de confirmação antes de enviar pedido
- [ ] Notificação sonora quando estado muda
- [ ] Botão para chamar funcionário
- [ ] Adicionar mais itens ao pedido após enviado

### Para Admin
- [ ] Gestão de usuários/staff
- [ ] Relatórios avançados
- [ ] Exportação de dados
- [ ] Notificações push para novos pedidos
- [ ] Gestão de horários de funcionamento
- [ ] Gestão de disponibilidade de pratos

### Técnicas
- [ ] Testes automatizados
- [ ] CI/CD pipeline
- [ ] Monitoramento de erros (Sentry, etc.)
- [ ] Analytics
- [ ] PWA (Progressive Web App)
- [ ] Offline support

---

## 📚 Documentação Adicional

### Arquivos de Documentação
- `README.md` - Documentação principal do projeto
- `IMPLEMENTACAO_COMPLETA.md` - Detalhes da implementação do banco
- `README_MIGRACAO.md` - Guia de migrações
- `ENV_VARIABLES.md` - Variáveis de ambiente
- `CONFIGURACAO_TESTADA.md` - Configurações testadas
- `GITHUB_CONFIGURADO.md` - Configuração do GitHub
- `COMPONENTE_DOCUMENTACAO.md` - Documentação de componentes
- `menu_completo.md` - Estrutura do menu
- `tasks.md` - Tarefas e testes realizados

---

## 🔄 Processo de Atualização

### Como Atualizar Este Documento

1. **Ao implementar nova funcionalidade**:
   - Adicione na seção correspondente
   - Marque como ✅ Implementado
   - Inclua detalhes técnicos relevantes
   - Adicione data da implementação

2. **Ao corrigir bug**:
   - Mova da seção "Problemas Conhecidos" para "Correções"
   - Adicione data da correção

3. **Ao sugerir melhoria**:
   - Adicione na seção "Funcionalidades Sugeridas"
   - Mantenha organizado por categoria

4. **Ao atualizar dependências**:
   - Atualize a seção "Tecnologias"
   - Documente breaking changes

---

## 📝 Notas Importantes

- Este documento deve ser consultado **ANTES** de implementar qualquer nova funcionalidade
- Evite duplicação de código e funcionalidades
- Mantenha consistência com o design system existente
- Siga os padrões de código estabelecidos
- Teste todas as funcionalidades antes de marcar como implementado

---

**Última Revisão**: 2025-01-XX
**Próxima Revisão**: Sempre que houver atualizações significativas

