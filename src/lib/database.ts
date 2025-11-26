import { neon, NeonQueryFunction } from '@neondatabase/serverless';

interface NeonConfig {
  databaseUrl: string;
  maxConnections?: number;
  idleTimeout?: number;
  connectionTimeout?: number;
}

class NeonDatabase {
  private static instance: NeonQueryFunction<boolean, boolean>;
  private static config: NeonConfig;

  static configure(config: NeonConfig) {
    this.config = config;
    this.instance = neon(config.databaseUrl);
  }

  static getInstance() {
    if (!this.instance) {
      if (!process.env.DATABASE_URL) {
        throw new Error('Database not configured. Call configure() first or set DATABASE_URL environment variable.');
      }
      this.instance = neon(process.env.DATABASE_URL);
    }
    return this.instance;
  }

  static async query(sqlString: string, params: unknown[] = []) {
    const db = this.getInstance();
    let retries = 3;
    
    while (retries > 0) {
      try {
        if (params.length === 0) {
          return await db.call(null, [sqlString] as unknown as TemplateStringsArray);
        }
        const templateStrings = [sqlString] as unknown as TemplateStringsArray;
        return await db(templateStrings, ...params);
      } catch (error) {
        retries--;
        if (retries === 0) throw error;
        
        await new Promise(resolve => setTimeout(resolve, 1000));
      }
    }
  }

  static async transaction(queries: Array<{ sql: string; params?: unknown[] }>) {
    const db = this.getInstance();
    
    await db`BEGIN`;
    try {
      const results = [];
      for (const query of queries) {
        const result = await this.query(query.sql, query.params || []);
        results.push(result);
      }
      await db`COMMIT`;
      return results;
    } catch (error) {
      await db`ROLLBACK`;
      throw error;
    }
  }
}

if (process.env.DATABASE_URL) {
  NeonDatabase.configure({
    databaseUrl: process.env.DATABASE_URL,
    maxConnections: 20,
    idleTimeout: 60000,
    connectionTimeout: 15000,
  });
}

export { NeonDatabase };

