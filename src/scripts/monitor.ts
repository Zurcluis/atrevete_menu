#!/usr/bin/env node

import 'dotenv/config';
import { DatabaseMonitor } from '../lib/monitoring';

async function main() {
  const monitor = new DatabaseMonitor();
  
  try {
    const metrics = monitor.getMetrics();
    const dbStats = await monitor.getDatabaseStats();
    const slowQueries = await monitor.getSlowQueries();
    
    console.log('\n📊 Métricas de Performance:\n');
    console.log(JSON.stringify(metrics, null, 2));
    
    console.log('\n📈 Estatísticas do Banco:\n');
    console.log(JSON.stringify(dbStats, null, 2));
    
    const slowQueriesArray = slowQueries as unknown as unknown[];
    if (slowQueriesArray.length > 0) {
      console.log('\n🐌 Queries Lentas:\n');
      console.log(JSON.stringify(slowQueriesArray, null, 2));
    }
  } catch (error) {
    console.error('❌ Erro:', error);
    process.exit(1);
  }
}

main();

