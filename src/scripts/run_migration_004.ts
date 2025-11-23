#!/usr/bin/env node
import 'dotenv/config';
import { NeonDatabase } from '../lib/database';

async function runMigration() {
    try {
        const sql = NeonDatabase.getInstance();

        console.log('🔄 Running migration: Add configuracao and menu_config columns...');

        await sql`BEGIN`;

        try {
            // Add configuracao column to pratos for storing complex menu steps (JSON)
            await sql`
        ALTER TABLE pratos 
        ADD COLUMN IF NOT EXISTS configuracao JSONB DEFAULT NULL
      `;
            console.log('   ✓ Added configuracao column to pratos');

            // Add menu_config column to itens_pedido to store user choices for complex menus
            await sql`
        ALTER TABLE itens_pedido 
        ADD COLUMN IF NOT EXISTS menu_config JSONB DEFAULT NULL
      `;
            console.log('   ✓ Added menu_config column to itens_pedido');

            await sql`COMMIT`;
            console.log('✅ Migration completed successfully!');
        } catch (error) {
            await sql`ROLLBACK`;
            throw error;
        }
    } catch (error) {
        console.error('❌ Migration failed:', error);
        process.exit(1);
    }
}

runMigration();
