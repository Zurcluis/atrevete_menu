import { NeonDatabase } from '../lib/database';

export async function up() {
  const sql = NeonDatabase.getInstance();
  
  await sql`BEGIN`;
  
  try {
    // Adicionar campos extras à tabela pratos para detalhes do prato
    await sql`
      ALTER TABLE pratos
      ADD COLUMN IF NOT EXISTS ingredientes_principais TEXT,
      ADD COLUMN IF NOT EXISTS alergenios TEXT[],
      ADD COLUMN IF NOT EXISTS tags_dieteticas TEXT[],
      ADD COLUMN IF NOT EXISTS bebida_sugerida TEXT,
      ADD COLUMN IF NOT EXISTS tempo_preparacao_min INTEGER,
      ADD COLUMN IF NOT EXISTS calorias INTEGER,
      ADD COLUMN IF NOT EXISTS destaque BOOLEAN DEFAULT false,
      ADD COLUMN IF NOT EXISTS categoria_sugestao VARCHAR(50)
    `;

    // Tabela para relação de sugestões entre pratos (extras/acompanhamentos)
    await sql`
      CREATE TABLE IF NOT EXISTS prato_sugestoes (
        id SERIAL PRIMARY KEY,
        prato_origem_id INTEGER REFERENCES pratos(id) ON DELETE CASCADE,
        prato_sugestao_id INTEGER REFERENCES pratos(id) ON DELETE CASCADE,
        tipo_sugestao VARCHAR(50) NOT NULL,
        ordem INTEGER DEFAULT 0,
        mensagem_sugestao TEXT,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW(),
        UNIQUE(prato_origem_id, prato_sugestao_id, tipo_sugestao)
      )
    `;

    // Tabela para sugestões por categoria (para sugestões gerais)
    await sql`
      CREATE TABLE IF NOT EXISTS categoria_sugestoes (
        id SERIAL PRIMARY KEY,
        categoria_origem_id INTEGER REFERENCES categorias_menu(id) ON DELETE CASCADE,
        categoria_sugestao_id INTEGER REFERENCES categorias_menu(id) ON DELETE CASCADE,
        momento VARCHAR(50) NOT NULL,
        mensagem TEXT,
        ordem INTEGER DEFAULT 0,
        ativo BOOLEAN DEFAULT true,
        created_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;

    // Tipos de sugestão:
    // - 'entrada' - Sugestão de entrada enquanto espera
    // - 'acompanhamento' - Acompanhamentos para o prato
    // - 'extra' - Extras específicos (ovo, bacon, molho extra, etc.)
    // - 'bebida' - Bebida que harmoniza
    // - 'sobremesa' - Sugestão de sobremesa
    // - 'cafe_digestivo' - Café ou digestivo no final

    // Momentos de sugestão:
    // - 'ao_selecionar' - Quando seleciona um prato
    // - 'antes_checkout' - Antes de finalizar pedido
    // - 'pos_checkout' - Após enviar pedido

    // Índices para performance
    await sql`
      CREATE INDEX IF NOT EXISTS idx_prato_sugestoes_origem ON prato_sugestoes(prato_origem_id)
    `;
    
    await sql`
      CREATE INDEX IF NOT EXISTS idx_prato_sugestoes_tipo ON prato_sugestoes(tipo_sugestao)
    `;

    await sql`
      CREATE INDEX IF NOT EXISTS idx_categoria_sugestoes_momento ON categoria_sugestoes(momento)
    `;

    await sql`COMMIT`;
    console.log('✅ Migração 012: Detalhes do prato e sugestões adicionados com sucesso');
  } catch (error) {
    await sql`ROLLBACK`;
    throw error;
  }
}

export async function down() {
  const sql = NeonDatabase.getInstance();
  
  await sql`BEGIN`;
  
  try {
    await sql`DROP TABLE IF EXISTS categoria_sugestoes`;
    await sql`DROP TABLE IF EXISTS prato_sugestoes`;
    
    await sql`
      ALTER TABLE pratos
      DROP COLUMN IF EXISTS ingredientes_principais,
      DROP COLUMN IF EXISTS alergenios,
      DROP COLUMN IF EXISTS tags_dieteticas,
      DROP COLUMN IF EXISTS bebida_sugerida,
      DROP COLUMN IF EXISTS tempo_preparacao_min,
      DROP COLUMN IF EXISTS calorias,
      DROP COLUMN IF EXISTS destaque,
      DROP COLUMN IF EXISTS categoria_sugestao
    `;
    
    await sql`COMMIT`;
    console.log('✅ Rollback da migração 012 executado');
  } catch (error) {
    await sql`ROLLBACK`;
    throw error;
  }
}

