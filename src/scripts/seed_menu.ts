#!/usr/bin/env node
import 'dotenv/config';
import fs from 'fs';
import path from 'path';
import { NeonDatabase } from '../lib/database';

const MENU_DATA_PATH = path.join(process.cwd(), 'menu_data.json');

interface Product {
    name: string;
    description: string;
    price: number;
    category: string;
    subcategory?: string;
    configuracao?: any;
}

async function seedMenu() {
    try {
        console.log('📋 Reading menu data...');
        const menuData: Product[] = JSON.parse(fs.readFileSync(MENU_DATA_PATH, 'utf-8'));

        const sql = NeonDatabase.getInstance();

        console.log('🗑️  Cleaning existing menu data...');
        await sql`DELETE FROM ingredientes`;
        await sql`DELETE FROM pratos`;
        await sql`DELETE FROM categorias_menu`;

        // Extract unique categories and create them
        const categories = Array.from(new Set(menuData.map(p => p.category)));
        console.log(`\n📂 Creating ${categories.length} categories...`);

        const categoryMap: { [name: string]: number } = {};

        for (let i = 0; i < categories.length; i++) {
            const categoryName = categories[i];
            const result = await sql`
        INSERT INTO categorias_menu (nome, ordem)
        VALUES (${categoryName}, ${i + 1})
        RETURNING id
      `;
            categoryMap[categoryName] = result[0].id;
            console.log(`   ✓ ${categoryName} (${i + 1})`);
        }

        // Insert products
        console.log(`\n🍽️  Creating ${menuData.length} products...`);
        let inserted = 0;

        for (const product of menuData) {
            const categoryId = categoryMap[product.category];

            if (!categoryId) {
                console.warn(`   ⚠️  Skipping "${product.name}" - category not found: ${product.category}`);
                continue;
            }

            try {
                await sql`
          INSERT INTO pratos (
            nome,
            descricao,
            preco_base,
            categoria_id,
            permitir_personalizar,
            pode_mostrar_na_mesa,
            imagem_card_url,
            configuracao
          ) VALUES (
            ${product.name},
            ${product.description || ''},
            ${product.price},
            ${categoryId},
            ${false},
            ${true},
            ${null},
            ${product.configuracao ? JSON.stringify(product.configuracao) : null}
          )
        `;
                inserted++;
                if (inserted % 20 === 0) {
                    console.log(`   ... ${inserted} products inserted`);
                }
            } catch (error) {
                console.error(`   ❌ Error inserting "${product.name}":`, error);
            }
        }

        console.log(`\n✅ Menu seeding complete!`);
        console.log(`   📊 ${categories.length} categories created`);
        console.log(`   🍽️  ${inserted} products inserted`);

        // Show some stats
        const stats = await sql`
      SELECT 
        c.nome as categoria,
        COUNT(p.id) as total_pratos
      FROM categorias_menu c
      LEFT JOIN pratos p ON p.categoria_id = c.id
      GROUP BY c.id, c.nome
      ORDER BY c.ordem
    `;

        console.log('\n📈 Final distribution:');
        stats.forEach((row: any) => {
            console.log(`   ${row.categoria}: ${row.total_pratos} pratos`);
        });

    } catch (error) {
        console.error('❌ Error seeding menu:', error);
        process.exit(1);
    }
}

seedMenu();
