import { NeonDatabase } from '../lib/database';

export async function up() {
  const sql = NeonDatabase.getInstance();
  
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_mesas_codigo ON mesas(codigo)`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_mesas_estado ON mesas(estado)`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_mesas_created_at ON mesas(created_at)`;
  
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_categorias_menu_ordem ON categorias_menu(ordem)`;
  
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_pratos_categoria_id ON pratos(categoria_id)`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_pratos_permitir_personalizar ON pratos(permitir_personalizar) WHERE permitir_personalizar = true`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_pratos_pode_mostrar_na_mesa ON pratos(pode_mostrar_na_mesa) WHERE pode_mostrar_na_mesa = true`;
  
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_ingredientes_tipo ON ingredientes(tipo)`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_ingredientes_ativo ON ingredientes(ativo) WHERE ativo = true`;
  
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_pedidos_mesa_id ON pedidos(mesa_id)`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_pedidos_estado ON pedidos(estado)`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_pedidos_data_hora ON pedidos(data_hora)`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_pedidos_mesa_estado ON pedidos(mesa_id, estado)`;
  
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_itens_pedido_pedido_id ON itens_pedido(pedido_id)`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_itens_pedido_prato_id ON itens_pedido(prato_id)`;
  
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_itens_pedido_ingredientes_item_id ON itens_pedido_ingredientes(item_pedido_id)`;
  await sql`CREATE INDEX CONCURRENTLY IF NOT EXISTS idx_itens_pedido_ingredientes_ingrediente_id ON itens_pedido_ingredientes(ingrediente_id)`;
  
  console.log('✅ Índices de otimização criados');
}

export async function down() {
  const sql = NeonDatabase.getInstance();
  
  await sql`DROP INDEX IF EXISTS idx_itens_pedido_ingredientes_ingrediente_id`;
  await sql`DROP INDEX IF EXISTS idx_itens_pedido_ingredientes_item_id`;
  await sql`DROP INDEX IF EXISTS idx_itens_pedido_prato_id`;
  await sql`DROP INDEX IF EXISTS idx_itens_pedido_pedido_id`;
  await sql`DROP INDEX IF EXISTS idx_pedidos_mesa_estado`;
  await sql`DROP INDEX IF EXISTS idx_pedidos_data_hora`;
  await sql`DROP INDEX IF EXISTS idx_pedidos_estado`;
  await sql`DROP INDEX IF EXISTS idx_pedidos_mesa_id`;
  await sql`DROP INDEX IF EXISTS idx_ingredientes_ativo`;
  await sql`DROP INDEX IF EXISTS idx_ingredientes_tipo`;
  await sql`DROP INDEX IF EXISTS idx_pratos_pode_mostrar_na_mesa`;
  await sql`DROP INDEX IF EXISTS idx_pratos_permitir_personalizar`;
  await sql`DROP INDEX IF EXISTS idx_pratos_categoria_id`;
  await sql`DROP INDEX IF EXISTS idx_categorias_menu_ordem`;
  await sql`DROP INDEX IF EXISTS idx_mesas_created_at`;
  await sql`DROP INDEX IF EXISTS idx_mesas_estado`;
  await sql`DROP INDEX IF EXISTS idx_mesas_codigo`;
  
  console.log('✅ Índices de otimização removidos');
}

