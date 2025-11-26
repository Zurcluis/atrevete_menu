import { NeonDatabase } from '../lib/database';

export async function up() {
    const sql = NeonDatabase.getInstance();

    try {
        await sql`
            ALTER TABLE pratos 
            ADD COLUMN IF NOT EXISTS tempo_preparo INTEGER DEFAULT 10
        `;

        await sql`
            UPDATE pratos SET tempo_preparo = 15 WHERE nome ILIKE '%menu%'
        `;

        await sql`
            UPDATE pratos SET tempo_preparo = 8 WHERE nome ILIKE '%bebida%' OR nome ILIKE '%café%'
        `;

        console.log('✅ Migration 009: Campo tempo_preparo adicionado à tabela pratos');
    } catch (error) {
        console.error('Erro na migration 009:', error);
        throw error;
    }
}

export async function down() {
    const sql = NeonDatabase.getInstance();

    await sql`
        ALTER TABLE pratos 
        DROP COLUMN IF EXISTS tempo_preparo
    `;

    console.log('✅ Migration 009: Rollback executado');
}

