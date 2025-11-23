#!/usr/bin/env node
import 'dotenv/config';
import { NeonDatabase } from '../lib/database';

async function verifyMenu() {
    try {
        const sql = NeonDatabase.getInstance();

        console.log('🔍 Verifying menu database...\n');

        // 1. Check categories
        console.log('📂 Categories:');
        const categories = await sql`
      SELECT id, nome, ordem
      FROM categorias_menu
      ORDER BY ordem
    `;
        console.log(`   Total: ${categories.length} categories`);
        categories.forEach((cat: any) => {
            console.log(`   ${cat.ordem}. ${cat.nome} (ID: ${cat.id})`);
        });

        // 2. Check products count per category
        console.log('\n🍽️  Products per category:');
        const productCount = await sql`
      SELECT 
        c.nome as categoria,
        COUNT(p.id) as total
      FROM categorias_menu c
      LEFT JOIN pratos p ON p.categoria_id = c.id
      GROUP BY c.id, c.nome
      ORDER BY c.ordem
    `;
        productCount.forEach((row: any) => {
            console.log(`   ${row.categoria}: ${row.total} items`);
        });

        // 3. Sample products from each major category
        console.log('\n📋 Sample products:');
        const samples = await sql`
      SELECT 
        c.nome as categoria,
        p.nome,
        p.preco_base,
        LENGTH(p.descricao) as desc_length
      FROM pratos p
      JOIN categorias_menu c ON c.id = p.categoria_id
      WHERE c.nome IN ('Menus Brunch', 'Entradas', 'Pratos', 'Hambúrgueres', 'Sobremesas', 'Cervejas & Sidras')
      ORDER BY c.ordem, p.id
      LIMIT 12
    `;
        samples.forEach((item: any) => {
            console.log(`   ${item.categoria} → ${item.nome} (${item.preco_base}€) [desc: ${item.desc_length} chars]`);
        });

        // 4. Check for products with configuracao
        console.log('\n⚙️  Products with configuration:');
        const withConfig = await sql`
      SELECT 
        p.nome,
        p.configuracao
      FROM pratos p
      WHERE p.configuracao IS NOT NULL
      LIMIT 5
    `;
        console.log(`   Total with config: ${withConfig.length}`);
        withConfig.forEach((item: any) => {
            console.log(`   - ${item.nome}`);
        });

        // 5. Price statistics
        console.log('\n💰 Price statistics:');
        const priceStats = await sql`
      SELECT 
        MIN(preco_base) as min_price,
        MAX(preco_base) as max_price,
        ROUND(AVG(preco_base)::numeric, 2) as avg_price,
        COUNT(*) as total_products
      FROM pratos
      WHERE preco_base > 0
    `;
        const stats = priceStats[0];
        console.log(`   Products with price: ${stats.total_products}`);
        console.log(`   Min price: ${stats.min_price}€`);
        console.log(`   Max price: ${stats.max_price}€`);
        console.log(`   Avg price: ${stats.avg_price}€`);

        // 6. Search test
        console.log('\n🔎 Search test (products with "frango"):');
        const searchResults = await sql`
      SELECT nome, preco_base
      FROM pratos
      WHERE LOWER(nome) LIKE '%frango%' OR LOWER(descricao) LIKE '%frango%'
      LIMIT 5
    `;
        searchResults.forEach((item: any) => {
            console.log(`   - ${item.nome} (${item.preco_base}€)`);
        });

        console.log('\n✅ Verification complete!');

    } catch (error) {
        console.error('❌ Verification failed:', error);
        process.exit(1);
    }
}

verifyMenu();
