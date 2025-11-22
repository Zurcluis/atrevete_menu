#!/usr/bin/env node

import 'dotenv/config';
import { NeonDatabase } from '../lib/database';

async function main() {
  console.log('🔍 Verificando configuração do Neon Database...\n');

  try {
    if (!process.env.DATABASE_URL) {
      console.error('❌ DATABASE_URL não configurada');
      process.exit(1);
    }

    console.log('✅ DATABASE_URL configurada');
    console.log(`   ${process.env.DATABASE_URL.substring(0, 30)}...`);

    const sql = NeonDatabase.getInstance();

    console.log('\n🔄 Testando conexão...');
    const result = await sql`SELECT version()`;
    console.log(`✅ Conexão estabelecida`);
    console.log(`   PostgreSQL: ${(result[0] as { version: string }).version}`);

    console.log('\n📊 Verificando tabelas...');
    const tables = await sql`
      SELECT tablename 
      FROM pg_tables 
      WHERE schemaname = 'public'
      ORDER BY tablename
    `;

    if (tables.length === 0) {
      console.log('⚠️  Nenhuma tabela encontrada. Execute as migrações: npm run migrate:up');
    } else {
      console.log(`✅ ${tables.length} tabela(s) encontrada(s):`);
      tables.forEach(table => {
        console.log(`   - ${table.tablename}`);
      });
    }

    console.log('\n✅ Verificação concluída com sucesso!');
  } catch (error) {
    console.error('\n❌ Erro na verificação:', error);
    process.exit(1);
  }
}

main();

