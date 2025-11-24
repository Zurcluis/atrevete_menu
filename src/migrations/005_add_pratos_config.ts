import { NeonDatabase } from '../lib/database';

export async function up() {
    const sql = NeonDatabase.getInstance();

    await sql`BEGIN`;

    try {
        // Add configuracao column to pratos table
        await sql`
      ALTER TABLE pratos 
      ADD COLUMN IF NOT EXISTS configuracao JSONB DEFAULT NULL
    `;

        await sql`COMMIT`;
        console.log('✅ Migração 005_add_pratos_config executada com sucesso');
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
      ALTER TABLE pratos 
      DROP COLUMN IF EXISTS configuracao
    `;

        await sql`COMMIT`;
        console.log('✅ Rollback da migração 005_add_pratos_config executado');
    } catch (error) {
        await sql`ROLLBACK`;
        throw error;
    }
}
