import { NeonDatabase } from './database';
import { writeFileSync, readFileSync, readdirSync, unlinkSync } from 'fs';
import { join } from 'path';

interface BackupConfig {
  backupDir: string;
  maxBackups: number;
  compression: boolean;
}

interface TableRow {
  tablename: string;
}

interface ColumnRow {
  column_name: string;
  data_type: string;
  is_nullable: string;
  column_default: string | null;
}

class BackupManager {
  private config: BackupConfig;

  constructor(config: BackupConfig) {
    this.config = config;
  }

  async createBackup(name?: string) {
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-');
    const backupName = name || `backup_${timestamp}`;
    const backupPath = join(this.config.backupDir, `${backupName}.sql`);

    try {
      console.log(`🔄 Criando backup: ${backupName}`);
      
      const sql = NeonDatabase.getInstance();
      
      const tables = await sql`
        SELECT tablename 
        FROM pg_tables 
        WHERE schemaname = 'public'
      `;

      let backupContent = '';
      backupContent += `-- Backup criado em: ${new Date().toISOString()}\n\n`;

      const tablesArray = tables as unknown as TableRow[];
      for (const table of tablesArray) {
        const tableName = table.tablename;
        
        const schema = await sql`
          SELECT column_name, data_type, is_nullable, column_default
          FROM information_schema.columns
          WHERE table_name = ${tableName}
          ORDER BY ordinal_position
        `;

        backupContent += `-- Tabela: ${tableName}\n`;
        backupContent += `DROP TABLE IF EXISTS ${tableName};\n`;
        backupContent += `CREATE TABLE ${tableName} (\n`;
        
        const schemaArray = schema as unknown as ColumnRow[];
        const columns = schemaArray.map(col => {
          let def = `  ${col.column_name} ${col.data_type}`;
          if (col.is_nullable === 'NO') def += ' NOT NULL';
          if (col.column_default) def += ` DEFAULT ${col.column_default}`;
          return def;
        });
        
        backupContent += columns.join(',\n');
        backupContent += `\n);\n\n`;

        const rowsQuery = `SELECT * FROM ${tableName}`;
        const rows = await NeonDatabase.query(rowsQuery);
        const rowsArray = rows as unknown as Record<string, unknown>[];
        
        if (rowsArray.length > 0) {
          backupContent += `-- Dados da tabela ${tableName}\n`;
          
          for (const row of rowsArray) {
            const values = Object.values(row).map(val => {
              if (val === null) return 'NULL';
              if (typeof val === 'string') return `'${String(val).replace(/'/g, "''")}'`;
              return val;
            });
            
            backupContent += `INSERT INTO ${tableName} VALUES (${values.join(', ')});\n`;
          }
          
          backupContent += '\n';
        }
      }

      writeFileSync(backupPath, backupContent);
      
      console.log(`✅ Backup criado: ${backupPath}`);
      
      await this.cleanOldBackups();
      
      return backupPath;
    } catch (error) {
      console.error('❌ Erro ao criar backup:', error);
      throw error;
    }
  }

  async restoreBackup(backupPath: string) {
    try {
      console.log(`🔄 Restaurando backup: ${backupPath}`);
      
      const backupContent = readFileSync(backupPath, 'utf8');
      const statements = backupContent.split(';').filter(stmt => stmt.trim());
      
      const sql = NeonDatabase.getInstance();
      
      await sql`BEGIN`;
      
      for (const statement of statements) {
        if (statement.trim()) {
          await NeonDatabase.query(statement.trim());
        }
      }
      
      await sql`COMMIT`;
      
      console.log(`✅ Backup restaurado: ${backupPath}`);
    } catch (error) {
      console.error('❌ Erro ao restaurar backup:', error);
      const sql = NeonDatabase.getInstance();
      await sql`ROLLBACK`;
      throw error;
    }
  }

  private async cleanOldBackups() {
    try {
      const files = readdirSync(this.config.backupDir)
        .filter(file => file.endsWith('.sql'))
        .map(file => ({
          name: file,
          path: join(this.config.backupDir, file),
          time: readFileSync(join(this.config.backupDir, file), 'utf8').length,
        }))
        .sort((a, b) => b.time - a.time);

      if (files.length > this.config.maxBackups) {
        const filesToDelete = files.slice(this.config.maxBackups);
        for (const file of filesToDelete) {
          unlinkSync(file.path);
          console.log(`🗑️ Backup antigo removido: ${file.name}`);
        }
      }
    } catch (error) {
      console.warn('Aviso: Não foi possível limpar backups antigos:', error);
    }
  }
}

export { BackupManager };
