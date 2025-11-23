#!/usr/bin/env node
import 'dotenv/config';
import { NeonDatabase } from '../lib/database';

// Products that should allow customization
const customizableProducts = [
    // Hamburguers - can add/remove ingredients
    { name: 'Hambúrguer Atreve-te', category: 'Hambúrgueres' },
    { name: 'Hambúrguer Campestre', category: 'Hambúrgueres' },
    { name: 'Hambúrguer Especial', category: 'Hambúrgueres' },

    // Francesinhas
    { name: 'Francesinha Especial Atreve-te', category: 'Francesinhas' },
    { name: 'Francesinha Especial de Frango', category: 'Francesinhas' },
    { name: 'Francesinha Vegetariana', category: 'Francesinhas' },

    // Saladas - can customize ingredients
    { name: 'Salada de Presunto', category: 'Saladas' },
    { name: 'Salada de Atum', category: 'Saladas' },
    { name: 'Salada de Frango', category: 'Saladas' },

    // Panquecas e Waffles - already have topping customization
    { name: 'Clássica (mel)', category: 'Panquecas / Waffles' },
    { name: 'Nutella', category: 'Panquecas / Waffles' },
    { name: 'Kinder Bueno', category: 'Panquecas / Waffles' },
    { name: 'Lottus', category: 'Panquecas / Waffles' },
    { name: 'Pistachio', category: 'Panquecas / Waffles' },
];

// Ingredients to populate the ingredientes table
const ingredients = [
    // Proteins
    { nome: 'Bacon', tipo: 'proteina', preco_extra: 2.50 },
    { nome: 'Presunto', tipo: 'proteina', preco_extra: 2.00 },
    { nome: 'Chouriço', tipo: 'proteina', preco_extra: 2.00 },
    { nome: 'Paio', tipo: 'proteina', preco_extra: 2.00 },
    { nome: 'Linguiça', tipo: 'proteina', preco_extra: 2.00 },
    { nome: 'Fiambre', tipo: 'proteina', preco_extra: 1.50 },
    { nome: 'Frango grelhado', tipo: 'proteina', preco_extra: 3.00 },
    { nome: 'Atum', tipo: 'proteina', preco_extra: 2.50 },
    { nome: 'Ovo', tipo: 'proteina', preco_extra: 1.00 },

    // Cheese
    { nome: 'Queijo Cheddar', tipo: 'queijo', preco_extra: 1.50 },
    { nome: 'Queijo Brie', tipo: 'queijo', preco_extra: 2.00 },
    { nome: 'Mozzarella', tipo: 'queijo', preco_extra: 1.50 },
    { nome: 'Filadélfia', tipo: 'queijo', preco_extra: 1.50 },

    // Vegetables
    { nome: 'Alface', tipo: 'vegetal', preco_extra: 0.50 },
    { nome: 'Tomate', tipo: 'vegetal', preco_extra: 0.50 },
    { nome: 'Tomate Cherry', tipo: 'vegetal', preco_extra: 0.75 },
    { nome: 'Cebola frita', tipo: 'vegetal', preco_extra: 1.00 },
    { nome: 'Cebola caramelizada', tipo: 'vegetal', preco_extra: 1.00 },
    { nome: 'Guacamole', tipo: 'vegetal', preco_extra: 2.50 },
    { nome: 'Abacate', tipo: 'vegetal', preco_extra: 2.00 },
    { nome: 'Cogumelos', tipo: 'vegetal', preco_extra: 1.50 },

    // Toppings (for pancakes, waffles, toasts)
    { nome: 'Mel', tipo: 'topping', preco_extra: 0.50 },
    { nome: 'Nutella', tipo: 'topping', preco_extra: 1.00 },
    { nome: 'Kinder Bueno', tipo: 'topping', preco_extra: 1.50 },
    { nome: 'Pistachio', tipo: 'topping', preco_extra: 2.00 },
    { nome: 'Manteiga de amendoim', tipo: 'topping', preco_extra: 1.50 },
    { nome: 'Lottus', tipo: 'topping', preco_extra: 1.50 },
    { nome: 'Compota de frutos vermelhos', tipo: 'topping', preco_extra: 1.00 },
    { nome: 'Compota de abóbora', tipo: 'topping', preco_extra: 1.00 },

    // Sauces
    { nome: 'Ketchup', tipo: 'molho', preco_extra: 0.00 },
    { nome: 'Maionese', tipo: 'molho', preco_extra: 0.00 },
    { nome: 'Mostarda', tipo: 'molho', preco_extra: 0.00 },
    { nome: 'BBQ', tipo: 'molho', preco_extra: 0.50 },
    { nome: 'Molho especial', tipo: 'molho', preco_extra: 0.50 },
    { nome: 'Maionese de alho', tipo: 'molho', preco_extra: 0.50 },

    // Fruits
    { nome: 'Abacaxi', tipo: 'outro', preco_extra: 1.00 },
    { nome: 'Kiwi', tipo: 'outro', preco_extra: 1.00 },
    { nome: 'Banana', tipo: 'outro', preco_extra: 0.75 },
    { nome: 'Maçã', tipo: 'outro', preco_extra: 0.75 },
    { nome: 'Morango', tipo: 'outro', preco_extra: 1.50 },

    // Other
    { nome: 'Bola de gelado', tipo: 'outro', preco_extra: 1.00 },
    { nome: 'Muesli', tipo: 'outro', preco_extra: 0.50 },
    { nome: 'Granola', tipo: 'outro', preco_extra: 0.50 },
];

async function enableCustomization() {
    try {
        const sql = NeonDatabase.getInstance();

        console.log('🔧 Enabling product customization...\n');

        // 1. Enable customization for specific products
        let updated = 0;
        for (const product of customizableProducts) {
            const result = await sql`
        UPDATE pratos p
        SET permitir_personalizar = true
        FROM categorias_menu c
        WHERE p.categoria_id = c.id
        AND c.nome = ${product.category}
        AND p.nome LIKE ${`%${product.name}%`}
      `;
            updated += result.length;
        }
        console.log(`   ✓ Enabled customization for ${updated} products`);

        // 2. Populate ingredients table
        console.log('\n🥘 Populating ingredients...');
        let inserted = 0;
        for (const ingredient of ingredients) {
            try {
                await sql`
          INSERT INTO ingredientes (nome, tipo, preco_extra, ativo)
          VALUES (${ingredient.nome}, ${ingredient.tipo}, ${ingredient.preco_extra}, true)
          ON CONFLICT DO NOTHING
        `;
                inserted++;
            } catch (error) {
                console.warn(`   ⚠️  Could not insert "${ingredient.nome}"`);
            }
        }
        console.log(`   ✓ Inserted ${inserted} ingredients`);

        // 3. Statistics
        console.log('\n📊 Summary:');

        const customizable = await sql`
      SELECT COUNT(*) as total
      FROM pratos
      WHERE permitir_personalizar = true
    `;
        console.log(`   Customizable products: ${customizable[0].total}`);

        const ingredientCount = await sql`
      SELECT tipo, COUNT(*) as total
      FROM ingredientes
      WHERE ativo = true
      GROUP BY tipo
      ORDER BY tipo
    `;
        console.log('   Ingredients by type:');
        ingredientCount.forEach((row: any) => {
            console.log(`      ${row.tipo}: ${row.total}`);
        });

        // 4. Sample customizable products
        console.log('\n🍔 Customizable products:');
        const samples = await sql`
      SELECT p.nome, c.nome as categoria
      FROM pratos p
      JOIN categorias_menu c ON c.id = p.categoria_id
      WHERE p.permitir_personalizar = true
      ORDER BY c.ordem, p.nome
      LIMIT 10
    `;
        samples.forEach((item: any) => {
            console.log(`   - ${item.nome} (${item.categoria})`);
        });

        console.log('\n✅ Customization setup complete!');

    } catch (error) {
        console.error('❌ Error enabling customization:', error);
        process.exit(1);
    }
}

enableCustomization();
