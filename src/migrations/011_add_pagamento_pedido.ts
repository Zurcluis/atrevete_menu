import { NeonDatabase } from '../lib/database';

export async function up() {
    const sql = NeonDatabase.getInstance();

    try {
        await sql`
            ALTER TABLE pedidos 
            ADD COLUMN IF NOT EXISTS pagamento_pedido BOOLEAN DEFAULT false
        `;

        console.log('✅ Migration 011: Campo pagamento_pedido adicionado à tabela pedidos');
    } catch (error) {
        console.error('Erro na migration 011:', error);
        throw error;
    }
}

export async function down() {
    const sql = NeonDatabase.getInstance();

    await sql`
        ALTER TABLE pedidos 
        DROP COLUMN IF EXISTS pagamento_pedido
    `;

    console.log('✅ Migration 011: Rollback executado');
}
