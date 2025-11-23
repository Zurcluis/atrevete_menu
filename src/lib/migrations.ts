import { NeonDatabase } from './database';
import { readdirSync } from 'fs';
import { join } from 'path';
import { pathToFileURL } from 'url';

interface Migration {
  id: number;
  name: string;
  up: () => Promise<void>;
  down: () => Promise<void>;
}

class MigrationManager {
  private migrationsPath: string;

  constructor(migrationsPath: string) {
    this.migrationsPath = migrationsPath;
  }

  async createMigrationsTable() {
    const sql = NeonDatabase.getInstance();
    await sql`
      CREATE TABLE IF NOT EXISTS migrations (
        id SERIAL PRIMARY KEY,
        name VARCHAR(255) NOT NULL UNIQUE,
        executed_at TIMESTAMP WITH TIME ZONE DEFAULT NOW()
      )
    `;
  }

  async getExecutedMigrations(): Promise<string[]> {
    const sql = NeonDatabase.getInstance();
    const result = await sql`
      SELECT name FROM migrations ORDER BY id
    `;
    return result.map(row => row.name);
  }

  async loadMigrations(): Promise<Migration[]> {
    const files = readdirSync(this.migrationsPath)
      .filter(file => file.endsWith('.ts') || file.endsWith('.js'))
      .sort();

    const migrations: Migration[] = [];

    for (const file of files) {
      const migrationPath = join(this.migrationsPath, file);
      const fileUrl = pathToFileURL(migrationPath).href;
      const migrationModule = await import(fileUrl);
      const migration = migrationModule.default || migrationModule;

      migrations.push({
        id: parseInt(file.split('_')[0]),
        name: file.replace(/\.(ts|js)$/, ''),
        up: migration.up,
        down: migration.down,
      });
    }

    return migrations;
  }

  async runMigrations() {
    await this.createMigrationsTable();

    const executedMigrations = await this.getExecutedMigrations();
    const allMigrations = await this.loadMigrations();

    const pendingMigrations = allMigrations.filter(
      migration => !executedMigrations.includes(migration.name)
    );

    if (pendingMigrations.length === 0) {
      console.log('✅ Todas as migrações já foram executadas');
      return;
    }

    console.log(`🔄 Executando ${pendingMigrations.length} migração(ões)...`);

    for (const migration of pendingMigrations) {
      try {
        console.log(`⏳ Executando migração: ${migration.name}`);

        await migration.up();

        const sql = NeonDatabase.getInstance();
        await sql`
          INSERT INTO migrations (name) VALUES (${migration.name})
        `;

        console.log(`✅ Migração ${migration.name} executada com sucesso`);
      } catch (error) {
        console.error(`❌ Erro na migração ${migration.name}:`, error);
        throw error;
      }
    }
  }

  async rollbackMigration(migrationName: string) {
    const allMigrations = await this.loadMigrations();
    const migration = allMigrations.find(m => m.name === migrationName);

    if (!migration) {
      throw new Error(`Migração ${migrationName} não encontrada`);
    }

    try {
      await migration.down();

      const sql = NeonDatabase.getInstance();
      await sql`
        DELETE FROM migrations WHERE name = ${migrationName}
      `;

      console.log(`✅ Rollback da migração ${migrationName} executado`);
    } catch (error) {
      console.error(`❌ Erro no rollback da migração ${migrationName}:`, error);
      throw error;
    }
  }
}

export { MigrationManager };

