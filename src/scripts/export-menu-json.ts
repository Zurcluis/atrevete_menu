#!/usr/bin/env node

import 'dotenv/config';
import { NeonDatabase } from '../lib/database';
import { writeFileSync } from 'fs';

const sql = NeonDatabase.getInstance();

async function exportMenuJSON() {
  console.log('📦 Exportando menu completo para JSON...\n');

  try {
    const categorias = await sql`
      SELECT id, nome, ordem
      FROM categorias_menu
      ORDER BY ordem
    `;

    const menuCompleto = [];

    for (const categoria of categorias) {
      const pratos = await sql`
        SELECT id, nome, descricao, preco_base as preco, imagem_card_url as imagem
        FROM pratos
        WHERE categoria_id = ${categoria.id}
        ORDER BY nome
      `;

      menuCompleto.push({
        id: categoria.id,
        nome: categoria.nome,
        ordem: categoria.ordem,
        total_pratos: pratos.length,
        pratos: pratos.map(p => ({
          id: p.id,
          nome: p.nome,
          descricao: p.descricao,
          preco: parseFloat(p.preco as string),
          imagem: p.imagem
        }))
      });
    }

    const output = {
      versao: '1.0',
      data_exportacao: new Date().toISOString(),
      total_categorias: categorias.length,
      total_produtos: menuCompleto.reduce((sum, cat) => sum + cat.total_pratos, 0),
      categorias: menuCompleto
    };

    writeFileSync('menu_exportado.json', JSON.stringify(output, null, 2));
    
    console.log('✅ Menu exportado com sucesso!');
    console.log(`📊 Total: ${output.total_categorias} categorias, ${output.total_produtos} produtos`);
    console.log('📄 Arquivo: menu_exportado.json\n');

    console.log('📋 Resumo por categoria:');
    for (const cat of menuCompleto) {
      console.log(`   ${cat.nome}: ${cat.total_pratos} produtos`);
    }

  } catch (error) {
    console.error('❌ Erro ao exportar:', error);
    process.exit(1);
  }
}

exportMenuJSON();


