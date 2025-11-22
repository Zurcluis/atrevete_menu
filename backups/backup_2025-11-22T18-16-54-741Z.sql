-- Backup criado em: 2025-11-22T18:16:55.036Z

-- Tabela: migrations
DROP TABLE IF EXISTS migrations;
CREATE TABLE migrations (
  id integer NOT NULL DEFAULT nextval('migrations_id_seq'::regclass),
  name character varying NOT NULL,
  executed_at timestamp with time zone DEFAULT now()
);

-- Tabela: itens_pedido
DROP TABLE IF EXISTS itens_pedido;
CREATE TABLE itens_pedido (
  id integer NOT NULL DEFAULT nextval('itens_pedido_id_seq'::regclass),
  pedido_id integer,
  prato_id integer,
  quantidade integer DEFAULT 1,
  preco_unitario numeric NOT NULL,
  subtotal numeric NOT NULL,
  observacoes text,
  created_at timestamp with time zone DEFAULT now()
);

-- Tabela: categorias_menu
DROP TABLE IF EXISTS categorias_menu;
CREATE TABLE categorias_menu (
  id integer NOT NULL DEFAULT nextval('categorias_menu_id_seq'::regclass),
  nome character varying NOT NULL,
  ordem integer NOT NULL,
  created_at timestamp with time zone DEFAULT now()
);

-- Tabela: pratos
DROP TABLE IF EXISTS pratos;
CREATE TABLE pratos (
  id integer NOT NULL DEFAULT nextval('pratos_id_seq'::regclass),
  nome character varying NOT NULL,
  descricao text,
  preco_base numeric NOT NULL,
  categoria_id integer,
  permitir_personalizar boolean DEFAULT false,
  pode_mostrar_na_mesa boolean DEFAULT false,
  imagem_card_url text,
  imagem_prato_url text,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Tabela: pedidos
DROP TABLE IF EXISTS pedidos;
CREATE TABLE pedidos (
  id integer NOT NULL DEFAULT nextval('pedidos_id_seq'::regclass),
  mesa_id integer,
  data_hora timestamp with time zone DEFAULT now(),
  estado character varying DEFAULT 'rascunho'::character varying,
  total numeric DEFAULT 0,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

-- Tabela: ingredientes
DROP TABLE IF EXISTS ingredientes;
CREATE TABLE ingredientes (
  id integer NOT NULL DEFAULT nextval('ingredientes_id_seq'::regclass),
  nome character varying NOT NULL,
  tipo character varying NOT NULL,
  preco_extra numeric DEFAULT 0,
  alergenios text,
  ativo boolean DEFAULT true,
  created_at timestamp with time zone DEFAULT now()
);

-- Tabela: itens_pedido_ingredientes
DROP TABLE IF EXISTS itens_pedido_ingredientes;
CREATE TABLE itens_pedido_ingredientes (
  id integer NOT NULL DEFAULT nextval('itens_pedido_ingredientes_id_seq'::regclass),
  item_pedido_id integer,
  ingrediente_id integer,
  created_at timestamp with time zone DEFAULT now()
);

-- Tabela: mesas
DROP TABLE IF EXISTS mesas;
CREATE TABLE mesas (
  id integer NOT NULL DEFAULT nextval('mesas_id_seq'::regclass),
  codigo character varying NOT NULL,
  zona character varying,
  tipo_mesa character varying,
  foto_fundo_url text,
  estado character varying DEFAULT 'livre'::character varying,
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

