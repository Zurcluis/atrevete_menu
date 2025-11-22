export const neonConfig = {
  databaseUrl: process.env.DATABASE_URL || '',
  maxConnections: parseInt(process.env.MAX_CONNECTIONS || '20'),
  idleTimeout: parseInt(process.env.IDLE_TIMEOUT || '60000'),
  connectionTimeout: parseInt(process.env.CONNECTION_TIMEOUT || '15000'),
  apiKey: process.env.NEON_API_KEY || '',
  projectId: process.env.NEON_PROJECT_ID || '',
};

