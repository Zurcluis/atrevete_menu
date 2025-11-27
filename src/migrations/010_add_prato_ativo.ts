import { NeonDatabase } from '../lib/database';

export async function up() {
    const sql = NeonDatabase.getInstance();

    await sql`
        ALTER TABLE pratos 
        ADD COLUMN IF NOT EXISTS ativo BOOLEAN DEFAULT true
    `;

    console.log('✅ Migration 010: Coluna ativo adicionada à tabela pratos');
}

export async function down() {
    const sql = NeonDatabase.getInstance();

    await sql`
        ALTER TABLE pratos 
        DROP COLUMN IF EXISTS ativo
    `;

    console.log('✅ Migration 010: Coluna ativo removida');
}

