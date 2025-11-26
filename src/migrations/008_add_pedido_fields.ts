import { NeonDatabase } from '../lib/database';

export async function up() {
    const sql = NeonDatabase.getInstance();

    try {
        await sql`
            ALTER TABLE itens_pedido 
            ADD COLUMN IF NOT EXISTS nome_item VARCHAR(255)
        `;

        await sql`
            ALTER TABLE pedidos 
            ADD COLUMN IF NOT EXISTS notas TEXT
        `;

        console.log('✅ Migration 008: Campos adicionados às tabelas pedidos e itens_pedido');
    } catch (error) {
        console.error('Erro na migration 008:', error);
        throw error;
    }
}

export async function down() {
    const sql = NeonDatabase.getInstance();

    await sql`
        ALTER TABLE itens_pedido 
        DROP COLUMN IF EXISTS nome_item
    `;

    await sql`
        ALTER TABLE pedidos 
        DROP COLUMN IF EXISTS notas
    `;

    console.log('✅ Migration 008: Rollback executado');
}

