import { NeonDatabase } from '../lib/database';

export async function up() {
    const sql = NeonDatabase.getInstance();

    await sql`BEGIN`;

    try {
        await sql`
      ALTER TABLE itens_pedido 
      ADD COLUMN IF NOT EXISTS opcoes JSONB DEFAULT NULL
    `;

        await sql`COMMIT`;
        console.log('✅ Migração 006_add_itens_pedido_opcoes executada com sucesso');
    } catch (error) {
        await sql`ROLLBACK`;
        throw error;
    }
}

export async function down() {
    const sql = NeonDatabase.getInstance();

    await sql`BEGIN`;

    try {
        await sql`
      ALTER TABLE itens_pedido 
      DROP COLUMN IF EXISTS opcoes
    `;

        await sql`COMMIT`;
        console.log('✅ Rollback da migração 006_add_itens_pedido_opcoes executado');
    } catch (error) {
        await sql`ROLLBACK`;
        throw error;
    }
}
