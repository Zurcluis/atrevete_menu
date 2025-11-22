# Master Prompt – App "atreve-te…! Restro-Brunch"

Quero que assumes o papel de **PRODUCT DESIGNER + UX/UI + DEV** da app.

APP: **“atreve-te…! Restro-Brunch”**  
OBJETIVO: Criar um cardápio digital para o restaurante Atreve-te onde:
- o cliente escolhe a mesa onde está sentado,
- faz o pedido pelo telemóvel,
- pode opcionalmente “ver o prato na mesa” (imagem em cima da foto da mesa),
- tudo com design estilo **iOS 26 “Liquid Glass”** e cores do espaço real.

---

## 1. PÚBLICO / PERSONAS

### 1) Cliente do restaurante
- Senta-se, abre o QR ou app, escolhe a mesa, vê o menu, faz o pedido, opcionalmente vê o prato em cima da mesa (visual).
- Não precisa de registo complicado, tudo rápido.

### 2) Staff / Restaurante
- Vê as mesas, pedidos, estado (enviado, em preparação, servido, pago).
- Não precisamos de login complexo agora, pode ser um modo “Staff” mais simples ou reservado para uma fase seguinte.

---

## 2. ESTRUTURA DE ECRÃS / PÁGINAS

Cria pelo menos estes ecrãs:

### 2.1 Ecrã “Escolher Mesa”
- Mostra o logo “atreve-te…!”.
- Opções:
  - Inserir código da mesa (ex: “MESA 7”).
  - (Opcional futuro: ler QR da mesa).
- Ao confirmar, guarda em estado global `mesaSelecionadaId` e `codigoMesa`.
- Pergunta também “Onde te sentaste?” com 4 lugares possíveis (1, 2, 3, 4) → guardar em `lugarNaMesa`.

### 2.2 Ecrã “Menu / Cardápio”
- Tabs no topo: **Brunch, Tostas, Bowls, Panquecas, Bebidas, Sobremesas**.
- Cada prato em card com:
  - Nome  
  - Descrição  
  - Preço  
  - **Botão principal:** `Adicionar à mesa`  
  - **Botão secundário:** `Ver na mesa` (só se `podeMostrarNaMesa = true`).
- Ao clicar em **“Adicionar à mesa”** → adiciona diretamente ao pedido da mesa (sem AR).
- Ao clicar em **“Ver na mesa”** → abre o ecrã **MesaView** (descrito abaixo).

### 2.3 Ecrã “Criar o teu brunch” (build-your-own)
- Acessível a partir de um card especial **“Atreve-te a criar o teu brunch”**.
- Fluxo step-by-step no topo: **Base → Proteínas → Queijos → Vegetais → Toppings → Resumo**.
- Em cada passo, mostrar chips/botões com os ingredientes disponíveis.
- No fim, no **RESUMO**:
  - Mostrar lista de tudo o que foi escolhido.
  - Calcular preço = preço base + extras.
  - Botão: **“Adicionar à mesa”**.
- Este item entra no pedido como **“Brunch Atreve-te personalizado”** com detalhes dos ingredientes.

### 2.4 Ecrã “Pedido da Mesa” (carrinho)
- Título: `Mesa [codigoMesa]`.
- Lista de itens:
  - nome prato  
  - quantidade  
  - preço unitário  
  - total parcial
- Mostrar **TOTAL** no final.
- Botões:
  - **“Enviar para a cozinha”**
  - **“Limpar pedido”** (opcional).
- Ao enviar:
  - Atualizar estado do pedido para `enviado`.
  - Mudar estado da mesa para `em_preparacao`.

### 2.5 Ecrã “MesaView” – Ver prato na mesa (OPCIONAL)
> Este ecrã é apenas visual. O cliente pode usar toda a app sem nunca o abrir.

- Recebe `pratoId` e usa a `mesaSelecionadaId` e `lugarNaMesa`.
- Buscar:
  - `mesa.fotoFundoUrl` → imagem de fundo em full screen (foto da mesa real).
  - `prato.imagemPratoUrl` → PNG recortado do prato com fundo transparente.
- Mostrar a **foto da mesa** como fundo (contentMode: cover).
- Sobrepor a **imagem do prato** posicionada conforme `lugarNaMesa`:
  - Criar uma função que mapeia:
    - lugar 1 → x = 25%, y = 60%  
    - lugar 2 → x = 75%, y = 60%  
    - lugar 3 → x = 25%, y = 45%  
    - lugar 4 → x = 75%, y = 45%
- O prato deve aparecer centrado nessas coordenadas, com uma sombra suave.
- Se possível, permitir:
  - pinch-to-zoom (escala do prato),
  - arrastar ligeiro do prato (ajuste fino).
- Botões na parte de baixo em estilo glass:
  - **Botão primário:** `Adicionar este prato à mesa` → mesma lógica de adicionar ao pedido.
  - **Botão secundário:** `Fechar` → volta ao cardápio sem adicionar nada.
- Importante: o cliente consegue usar a app toda **sem nunca passar aqui**. “Ver na mesa” é apenas um extra opcional.

### 2.6 Ecrã “Painel Staff” (versão simples)
- Lista de mesas:
  - Código da mesa  
  - Estado (livre, rascunho, enviado, em_preparacao, servido, pago)  
  - Total do pedido atual.
- Ao clicar numa mesa:
  - Ver detalhes do pedido (itens, total).
  - Botões rápidos: **“Marcar em preparação”**, **“Marcar servido”**, **“Marcar pago”**.
- Pode ser um ecrã separado com um toggle “Modo Staff”.

---

## 3. MODELO DE DADOS (ESQUEMA BASE)

Cria as seguintes coleções/tabelas:

### 3.1 Mesas
- `id`
- `codigo` (ex: “MESA 1”)
- `zona` (ex: “janela”, “centro”, “varanda”)
- `tipoMesa` (ex: “4 lugares retangular”)
- `fotoFundoUrl` (imagem da mesa vista de frente/ligeira perspetiva)
- `estado` (livre, rascunho, enviado, em_preparacao, servido, conta_pedida, pago)

### 3.2 CategoriasMenu
- `id`
- `nome` (Brunch, Tostas, Bowls, Panquecas, Bebidas, Sobremesas)
- `ordem`

### 3.3 Pratos
- `id`
- `nome`
- `descricao`
- `precoBase`
- `categoriaId`
- `permitirPersonalizar` (boolean) – se este prato pode abrir fluxo de personalização
- `podeMostrarNaMesa` (boolean) – se aparece o botão “Ver na mesa”
- `imagemCardUrl` (foto normal para o menu)
- `imagemPratoUrl` (PNG recortado do prato com fundo transparente, para usar em cima da mesa)

### 3.4 Ingredientes
- `id`
- `nome`
- `tipo` (base, proteina, queijo, vegetal, topping, molho, outro)
- `precoExtra`
- `alergenios` (texto livre)
- `ativo` (boolean)

### 3.5 Pedidos
- `id`
- `mesaId`
- `dataHora`
- `estado` (rascunho, enviado, em_preparacao, servido, pago)
- `total`

### 3.6 ItensPedido
- `id`
- `pedidoId`
- `pratoId` (pode ser null se for 100% custom)
- `nomePrato` (texto congelado na altura do pedido)
- `quantidade`
- `precoUnitario`
- `notas` (ex: “sem cebola”, “bem passado”)
- `isPersonalizado` (boolean)

### 3.7 IngredientesItemPedido
- `id`
- `itemPedidoId`
- `ingredienteId`
- `nomeIngrediente`
- `precoExtra`

---

## 4. LÓGICA PRINCIPAL

### 4.1 Selecionar mesa
- Ao abrir a app, se não houver `mesaSelecionadaId`, redirecionar para **“Escolher Mesa”**.
- Depois de inserir o código da mesa e escolher o lugar (1–4), guardar:
  - `mesaSelecionadaId`
  - `codigoMesa`
  - `lugarNaMesa`

### 4.2 Adicionar prato normal ao pedido
- Ao clicar em **“Adicionar à mesa”** num prato:
  - Se não existir pedido em `estado = rascunho` para aquela mesa → criar um novo pedido.
  - Adicionar `ItemPedido` com `pratoId`, `nomePrato`, `precoUnitario = precoBase`.
  - Atualizar `Pedidos.total`.

### 4.3 Criar brunch personalizado
- No fluxo de **“Criar o teu brunch”**, armazenar seleções num estado temporário.
- No final, calcular preço total.
- Criar `ItemPedido` com:
  - `isPersonalizado = true`
  - `nomePrato = "Brunch Atreve-te personalizado"`
  - preço calculado.
- Criar registos em `IngredientesItemPedido` para cada ingrediente escolhido.

### 4.4 Enviar pedido para a cozinha
- No ecrã **Pedido da Mesa**:
  - Botão **“Enviar para a cozinha”** muda `Pedidos.estado` de `rascunho` para `enviado`.
  - Atualiza `Mesas.estado` para `enviado` ou `em_preparacao`.

### 4.5 Painel Staff
- No **Painel Staff**, listar mesas com o seu pedido atual e estado.
- Permitir atualizar estados do pedido e da mesa com botões rápidos.

---

## 5. DESIGN SYSTEM – iOS 26 LIQUID GLASS + CORES ATREVETE

**Tema geral:**
- Dark mode elegante, com cards em vidro translúcido.
- Inspiração em iOS 16/17, mas com vibe “iOS 26 Liquid Glass”.

### 5.1 Paleta (variáveis sugeridas)

- `--atreve-bg`: `#121013`  
- `--atreve-bg-alt`: `#1A1510`  
- `--atreve-primary`: `#E59A47`     (laranja das cadeiras / menus)  
- `--atreve-primary-dark`: `#BC7532`  
- `--atreve-copper`: `#D79A63`      (tom de cobre / logo)  
- `--atreve-wood`: `#C8945E`        (chão em espinha / detalhes madeira)  
- `--atreve-text-main`: `#F5EDE3`   (texto principal)  
- `--atreve-text-muted`: `#B2AAA2`  (texto secundário)  
- `--atreve-neon`: `#FF2B33`        (detalhe “atreve-te” / chamadas especiais)  

### 5.2 Cards (glass)
- Fundo: `rgba(255,255,255,0.05)`  
- `backdrop-filter: blur(22px)`  
- Borda: `1px rgba(255,255,255,0.15)`  
- Cantos: `22–26px`  
- Sombra: `0 18px 40px rgba(0,0,0,0.55)`  

### 5.3 Botões
**Primário:**
- Gradiente: `linear-gradient(135deg, #E59A47, #D07934)`  
- Texto escuro `#121013`, peso semibold.  
- Cantos arredondados (20px), sombra forte.  

**Secundário:**
- Fundo: `rgba(255,255,255,0.02)`  
- Borda: `rgba(229,154,71,0.6)`  
- Texto: `#E59A47`.  

### 5.4 Navegação / Tabs
- Barra inferior translúcida com blur.  
- Ícone ativo em laranja, ícone inativo em cinza.  
- Tabs do menu com bolha em glass na tab ativa.  

---

## 6. O QUE DEVE SER GERADO

Com base em tudo isto, gera:

1. A **estrutura completa da app** no Antigravity:
   - todas as páginas,
   - navegação,
   - estados globais.

2. O **modelo de dados/tabelas** já ligado aos ecrãs:
   - CRUD básico para pedidos, mesas, pratos.

3. **Componentes visuais** com o estilo iOS 26 Liquid Glass e as cores indicadas.

4. A lógica dos fluxos:
   - escolher mesa,
   - ver menu,
   - adicionar pratos e brunch personalizado,
   - ver/editar pedido da mesa,
   - enviar para cozinha,
   - ver prato na mesa (MesaView) como funcionalidade **OPCIONAL**,
   - painel simples de staff.

Se algo não for possível implementar exatamente (por limitações da plataforma), cria a aproximação mais próxima possível e documenta dentro do projeto qual foi a alternativa usada.
