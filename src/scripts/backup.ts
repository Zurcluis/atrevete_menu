#!/usr/bin/env node

import 'dotenv/config';
import { BackupManager } from '../lib/backup';
import { join } from 'path';
import { fileURLToPath } from 'url';
import { dirname } from 'path';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

async function main() {
  const args = process.argv.slice(2);
  const command = args[0];
  
  const backupManager = new BackupManager({
    backupDir: join(__dirname, '../../backups'),
    maxBackups: 10,
    compression: false,
  });
  
  try {
    switch (command) {
      case 'create':
        const backupName = args[1];
        const backupPath = await backupManager.createBackup(backupName);
        console.log(`✅ Backup criado em: ${backupPath}`);
        break;
        
      case 'restore':
        const restorePath = args[1];
        if (!restorePath) {
          throw new Error('Caminho do backup é obrigatório para restaurar');
        }
        await backupManager.restoreBackup(restorePath);
        break;
        
      default:
        console.log('Comandos disponíveis:');
        console.log('  create <nome?>  - Criar backup');
        console.log('  restore <path> - Restaurar backup');
    }
  } catch (error) {
    console.error('❌ Erro:', error);
    process.exit(1);
  }
}

main();

