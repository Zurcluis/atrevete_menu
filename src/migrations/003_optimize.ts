import { NeonDatabase } from '../lib/database';

export async function up() {
  const sql = NeonDatabase.getInstance();
  
  await sql`BEGIN`;
  
  try {
    await sql`
      ALTER TABLE mesas 
      ADD CONSTRAINT check_estado_mesa 
      CHECK (estado IN ('livre', 'rascunho', 'enviado', 'em_preparacao', 'servido', 'conta_pedida', 'pago'))
    `;

    await sql`
      ALTER TABLE pedidos 
      ADD CONSTRAINT check_estado_pedido 
      CHECK (estado IN ('rascunho', 'enviado', 'em_preparacao', 'servido', 'pago'))
    `;

    await sql`
      ALTER TABLE ingredientes 
      ADD CONSTRAINT check_tipo_ingrediente 
      CHECK (tipo IN ('base', 'proteina', 'queijo', 'vegetal', 'topping', 'molho', 'outro'))
    `;

    await sql`
      CREATE OR REPLACE FUNCTION update_updated_at_column()
      RETURNS TRIGGER AS $$
      BEGIN
        NEW.updated_at = NOW();
        RETURN NEW;
      END;
      $$ language 'plpgsql';
    `;

    await sql`
      CREATE TRIGGER update_mesas_updated_at 
      BEFORE UPDATE ON mesas 
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    `;

    await sql`
      CREATE TRIGGER update_pratos_updated_at 
      BEFORE UPDATE ON pratos 
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    `;

    await sql`
      CREATE TRIGGER update_pedidos_updated_at 
      BEFORE UPDATE ON pedidos 
      FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();
    `;

    await sql`COMMIT`;
    console.log('✅ Otimizações aplicadas com sucesso');
  } catch (error) {
    await sql`ROLLBACK`;
    throw error;
  }
}

export async function down() {
  const sql = NeonDatabase.getInstance();
  
  await sql`BEGIN`;
  
  try {
    await sql`DROP TRIGGER IF EXISTS update_pedidos_updated_at ON pedidos`;
    await sql`DROP TRIGGER IF EXISTS update_pratos_updated_at ON pratos`;
    await sql`DROP TRIGGER IF EXISTS update_mesas_updated_at ON mesas`;
    await sql`DROP FUNCTION IF EXISTS update_updated_at_column`;
    
    await sql`ALTER TABLE ingredientes DROP CONSTRAINT IF EXISTS check_tipo_ingrediente`;
    await sql`ALTER TABLE pedidos DROP CONSTRAINT IF EXISTS check_estado_pedido`;
    await sql`ALTER TABLE mesas DROP CONSTRAINT IF EXISTS check_estado_mesa`;
    
    await sql`COMMIT`;
    console.log('✅ Rollback das otimizações executado');
  } catch (error) {
    await sql`ROLLBACK`;
    throw error;
  }
}

