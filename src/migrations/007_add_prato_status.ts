import { NeonDatabase } from '../lib/database';

export async function up() {
    const sql = NeonDatabase.getInstance();

    await sql`
        ALTER TABLE pratos 
        ADD COLUMN IF NOT EXISTS esgotado BOOLEAN DEFAULT false,
        ADD COLUMN IF NOT EXISTS especial_dia BOOLEAN DEFAULT false,
        ADD COLUMN IF NOT EXISTS promocao BOOLEAN DEFAULT false
    `;

    console.log('✅ Migration 007: Colunas de status adicionadas à tabela pratos');
}

export async function down() {
    const sql = NeonDatabase.getInstance();

    await sql`
        ALTER TABLE pratos 
        DROP COLUMN IF EXISTS esgotado,
        DROP COLUMN IF EXISTS especial_dia,
        DROP COLUMN IF EXISTS promocao
    `;

    console.log('✅ Migration 007: Colunas de status removidas');
}

