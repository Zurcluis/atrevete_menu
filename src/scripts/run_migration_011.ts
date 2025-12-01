import { MigrationManager } from '../lib/migrations';
import { join } from 'path';
import * as dotenv from 'dotenv';

// Load environment variables
dotenv.config();

async function runMigration() {
    try {
        console.log('🔄 Executando migration 011...');

        const migrationsPath = join(process.cwd(), 'src', 'migrations');
        const manager = new MigrationManager(migrationsPath);

        await manager.runMigrations();

        console.log('✨ Migration concluída com sucesso!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Erro ao executar migration:', error);
        process.exit(1);
    }
}

runMigration();
