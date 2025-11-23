#!/usr/bin/env node

import 'dotenv/config';
import { NeonDatabase } from '../lib/database';

const sql = NeonDatabase.getInstance();

async function seedMenuCompleto() {
  console.log('🌱 Iniciando seed do menu completo...\n');

  try {
    await sql`BEGIN`;

    console.log('📋 Criando categorias...');
    
    const categorias = [
      { nome: 'Menus Brunch', ordem: 1 },
      { nome: 'Entradas', ordem: 2 },
      { nome: 'Pratos', ordem: 3 },
      { nome: 'Carnes', ordem: 4 },
      { nome: 'Saladas', ordem: 5 },
      { nome: 'Cachorros', ordem: 6 },
      { nome: 'Sandes no Pão', ordem: 7 },
      { nome: 'Francesinhas', ordem: 8 },
      { nome: 'Hambúrgueres', ordem: 9 },
      { nome: 'Sobremesas', ordem: 10 },
      { nome: 'Panquecas & Waffles', ordem: 11 },
      { nome: 'Torradas & Tostas', ordem: 12 },
      { nome: 'Bowls', ordem: 13 },
      { nome: 'Infantil', ordem: 14 },
      { nome: 'Extras', ordem: 15 },
      { nome: 'Cervejas & Cidras', ordem: 16 },
      { nome: 'Vinhos', ordem: 17 },
      { nome: 'Digestivos & Gins', ordem: 18 },
      { nome: 'Sangrias', ordem: 19 },
    ];

    for (const cat of categorias) {
      const existing = await sql`
        SELECT id FROM categorias_menu WHERE nome = ${cat.nome}
      `;
      
      if (existing.length === 0) {
        await sql`
          INSERT INTO categorias_menu (nome, ordem)
          VALUES (${cat.nome}, ${cat.ordem})
        `;
      }
    }

    const catResult = await sql`SELECT id, nome FROM categorias_menu`;
    const catMap: Record<string, number> = Object.fromEntries(
      catResult.map((c) => [c.nome, c.id])
    );

    console.log(`✅ ${Object.keys(catMap).length} categorias criadas/atualizadas`);

    console.log('\n🍽️ Inserindo produtos do menu...');

    await sql`COMMIT`;
    console.log('\n✅ Seed do menu completo finalizado com sucesso!');

  } catch (error) {
    await sql`ROLLBACK`;
    console.error('\n❌ Erro ao fazer seed:', error);
    process.exit(1);
  }
}

seedMenuCompleto();

