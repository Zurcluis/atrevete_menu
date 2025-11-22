#!/usr/bin/env node

import 'dotenv/config';
import { MigrationManager } from '../lib/migrations';
import { DatabaseMonitor } from '../lib/monitoring';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  
  const migrationManager = new MigrationManager(
    join(__dirname, '../migrations')
  );
  
  const monitor = new DatabaseMonitor();
  
  try {
    switch (command) {
      case 'up':
        await migrationManager.runMigrations();
        break;
        
      case 'down':
        const migrationName = args[1];
        if (!migrationName) {
          throw new Error('Nome da migração é obrigatório para rollback');
        }
        await migrationManager.rollbackMigration(migrationName);
        break;
        
      case 'status':
        const executedMigrations = await migrationManager.getExecutedMigrations();
        console.log('Migrações executadas:', executedMigrations);
        break;
        
      case 'stats':
        const stats = await monitor.getDatabaseStats();
        console.log('Estatísticas do banco:', JSON.stringify(stats, null, 2));
        break;
        
      default:
        console.log('Comandos disponíveis:');
        console.log('  up     - Executar migrações pendentes');
        console.log('  down   - Reverter migração específica');
        console.log('  status - Mostrar status das migrações');
        console.log('  stats  - Mostrar estatísticas do banco');
    }
  } catch (error) {
    console.error('❌ Erro:', error);
    process.exit(1);
  }
}

main();

