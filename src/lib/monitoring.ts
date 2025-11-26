import { NeonDatabase } from './database';

interface QueryMetrics {
  query: string;
  duration: number;
  timestamp: Date;
  success: boolean;
  error?: string;
}

interface ConnectionStats {
  active_connections: number;
}

class DatabaseMonitor {
  private metrics: QueryMetrics[] = [];
  private slowQueryThreshold = 1000;

  async logQuery(query: string, duration: number, success: boolean, error?: string) {
    const metric: QueryMetrics = {
      query: query.length > 100 ? query.substring(0, 100) + '...' : query,
      duration,
      timestamp: new Date(),
      success,
      error,
    };

    this.metrics.push(metric);

    if (this.metrics.length > 1000) {
      this.metrics.shift();
    }

    if (duration > this.slowQueryThreshold) {
      console.warn(`🐌 Query lenta (${duration}ms): ${metric.query}`);
    }

    if (!success && error) {
      console.error(`❌ Query falhou: ${metric.query} - ${error}`);
    }
  }

  getMetrics() {
    if (this.metrics.length === 0) {
      return {
        totalQueries: 0,
        averageQueryTime: 0,
        slowQueries: 0,
        errorRate: 0,
        recentQueries: [],
      };
    }

    return {
      totalQueries: this.metrics.length,
      averageQueryTime: this.metrics.reduce((sum, m) => sum + m.duration, 0) / this.metrics.length,
      slowQueries: this.metrics.filter(m => m.duration > this.slowQueryThreshold).length,
      errorRate: this.metrics.filter(m => !m.success).length / this.metrics.length,
      recentQueries: this.metrics.slice(-10),
    };
  }

  async getDatabaseStats() {
    const sql = NeonDatabase.getInstance();
    
    const connections = await sql`
      SELECT count(*) as active_connections
      FROM pg_stat_activity 
      WHERE state = 'active'
    `;

    let tableStats: unknown[] = [];
    try {
      const result = await sql`
        SELECT 
          schemaname,
          relname as table_name,
          n_tup_ins as inserts,
          n_tup_upd as updates,
          n_tup_del as deletes,
          n_live_tup as live_tuples,
          n_dead_tup as dead_tuples,
          last_vacuum,
          last_autovacuum,
          last_analyze,
          last_autoanalyze
        FROM pg_stat_user_tables
        ORDER BY n_live_tup DESC
        LIMIT 20
      `;
      tableStats = result as unknown as unknown[];
    } catch {
      tableStats = [];
    }

    let indexStats: unknown[] = [];
    try {
      const result = await sql`
        SELECT 
          schemaname,
          tablename,
          indexname,
          idx_scan as scans,
          idx_tup_read as tuples_read,
          idx_tup_fetch as tuples_fetched
        FROM pg_stat_user_indexes
        WHERE idx_scan > 0
        ORDER BY idx_scan DESC
        LIMIT 20
      `;
      indexStats = result as unknown as unknown[];
    } catch {
      indexStats = [];
    }

    const connectionsArray = connections as unknown as ConnectionStats[];
    return {
      connections: connectionsArray[0],
      tables: tableStats,
      indexes: indexStats,
    };
  }

  async getSlowQueries() {
    const sql = NeonDatabase.getInstance();
    
    try {
      const slowQueries = await sql`
        SELECT 
          query,
          calls,
          total_time,
          mean_time,
          min_time,
          max_time,
          stddev_time
        FROM pg_stat_statements
        ORDER BY mean_time DESC
        LIMIT 20
      `;
      
      return slowQueries;
    } catch {
      console.warn('pg_stat_statements não disponível');
      return [];
    }
  }
}

export { DatabaseMonitor };

