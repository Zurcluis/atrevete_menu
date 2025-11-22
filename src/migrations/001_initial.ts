import { NeonDatabase } from '../lib/database';

export async function up() {
  const sql = NeonDatabase.getInstance();
  
  await sql`BEGIN`;
  
  try {
    await sql`
      CREATE TABLE IF NOT EXISTS mesas (
        id SERIAL PRIMARY KEY,
        codigo VARCHAR(50) NOT NULL UNIQUE,
        zona VARCHAR(100),
        tipo_mesa VARCHAR(100),
        foto_fundo_url TEXT,
        estado VARCHAR(50) DEFAULT 'livre',
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS categorias_menu (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(100) NOT NULL,
        ordem INTEGER NOT NULL,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS pratos (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(255) NOT NULL,
        descricao TEXT,
        preco_base DECIMAL(10, 2) NOT NULL,
        categoria_id INTEGER REFERENCES categorias_menu(id),
        permitir_personalizar BOOLEAN DEFAULT false,
        pode_mostrar_na_mesa BOOLEAN DEFAULT false,
        imagem_card_url TEXT,
        imagem_prato_url TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS ingredientes (
        id SERIAL PRIMARY KEY,
        nome VARCHAR(255) NOT NULL,
        tipo VARCHAR(50) NOT NULL,
        preco_extra DECIMAL(10, 2) DEFAULT 0,
        alergenios TEXT,
        ativo BOOLEAN DEFAULT true,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS pedidos (
        id SERIAL PRIMARY KEY,
        mesa_id INTEGER REFERENCES mesas(id),
        data_hora TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        estado VARCHAR(50) DEFAULT 'rascunho',
        total DECIMAL(10, 2) DEFAULT 0,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        updated_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS itens_pedido (
        id SERIAL PRIMARY KEY,
        pedido_id INTEGER REFERENCES pedidos(id) ON DELETE CASCADE,
        prato_id INTEGER REFERENCES pratos(id),
        quantidade INTEGER DEFAULT 1,
        preco_unitario DECIMAL(10, 2) NOT NULL,
        subtotal DECIMAL(10, 2) NOT NULL,
        observacoes TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    await sql`
      CREATE TABLE IF NOT EXISTS itens_pedido_ingredientes (
        id SERIAL PRIMARY KEY,
        item_pedido_id INTEGER REFERENCES itens_pedido(id) ON DELETE CASCADE,
        ingrediente_id INTEGER REFERENCES ingredientes(id),
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    await sql`COMMIT`;
    console.log('✅ Migração inicial executada com sucesso');
  } catch (error) {
    await sql`ROLLBACK`;
    throw error;
  }
}

export async function down() {
  const sql = NeonDatabase.getInstance();
  
  await sql`BEGIN`;
  
  try {
    await sql`DROP TABLE IF EXISTS itens_pedido_ingredientes`;
    await sql`DROP TABLE IF EXISTS itens_pedido`;
    await sql`DROP TABLE IF EXISTS pedidos`;
    await sql`DROP TABLE IF EXISTS ingredientes`;
    await sql`DROP TABLE IF EXISTS pratos`;
    await sql`DROP TABLE IF EXISTS categorias_menu`;
    await sql`DROP TABLE IF EXISTS mesas`;
    
    await sql`COMMIT`;
    console.log('✅ Rollback da migração inicial executado');
  } catch (error) {
    await sql`ROLLBACK`;
    throw error;
  }
}

