import 'dotenv/config';
import { MigrationManager } from '../lib/migrations';
import { join } from 'path';

async function run() {
    try {
        const migrationsPath = join(process.cwd(), 'src', 'migrations');
        const manager = new MigrationManager(migrationsPath);

        console.log('🚀 Iniciando migração 006...');
        await manager.runMigrations();
        console.log('✨ Processo finalizado!');
    } catch (error) {
        console.error('❌ Erro fatal:', error);
        process.exit(1);
    }
}

run();
