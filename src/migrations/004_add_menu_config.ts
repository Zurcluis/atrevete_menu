import { NeonDatabase } from '../lib/database';

export async function up() {
    const sql = NeonDatabase.getInstance();

    await sql`BEGIN`;

    try {
        // Add configuracao column to pratos for storing complex menu steps (JSON)
        await sql`
      ALTER TABLE pratos 
      ADD COLUMN IF NOT EXISTS configuracao JSONB DEFAULT NULL
    `;

        // Add menu_config column to itens_pedido to store user choices for complex menus
        await sql`
      ALTER TABLE itens_pedido 
      ADD COLUMN IF NOT EXISTS menu_config JSONB DEFAULT NULL
    `;

        await sql`COMMIT`;
        console.log('✅ Migração 004 (menu config) executada com sucesso');
    } catch (error) {
        await sql`ROLLBACK`;
        throw error;
    }
}

export async function down() {
    const sql = NeonDatabase.getInstance();

    await sql`BEGIN`;

    try {
        await sql`ALTER TABLE itens_pedido DROP COLUMN IF EXISTS menu_config`;
        await sql`ALTER TABLE pratos DROP COLUMN IF EXISTS configuracao`;

        await sql`COMMIT`;
        console.log('✅ Rollback da migração 004 executado');
    } catch (error) {
        await sql`ROLLBACK`;
        throw error;
    }
}
