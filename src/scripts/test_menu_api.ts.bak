#!/usr/bin/env node
import 'dotenv/config';
import { MenuAPI } from '../lib/menu-api';

async function testMenuAPI() {
    console.log('🧪 Testing Menu API Integration...\n');

    try {
        // Test 1: Get all categories
        console.log('1️⃣  Testing: Get Categories');
        const categories = await MenuAPI.getCategories();
        console.log(`   ✓ Retrieved ${categories.length} categories`);
        console.log(`   First 3: ${categories.slice(0, 3).map(c => c.nome).join(', ')}`);

        // Test 2: Get items by category
        console.log('\n2️⃣  Testing: Get Items by Category');
        const brunchCategory = categories.find(c => c.nome === 'Menus Brunch');
        if (brunchCategory) {
            const brunchItems = await MenuAPI.getItemsByCategory(brunchCategory.id);
            console.log(`   ✓ Retrieved ${brunchItems.length} Brunch items`);
            console.log(`   Sample: ${brunchItems[0]?.nome || 'N/A'}`);
        }

        // Test 3: Get items by category name
        console.log('\n3️⃣  Testing: Get Items by Category Name');
        const hamburguers = await MenuAPI.getItemsByCategoryName('Hambúrgueres');
        console.log(`   ✓ Retrieved ${hamburguers.length} Hambúrgueres`);
        hamburguers.forEach(h => {
            console.log(`   - ${h.nome} (${h.preco_base}€)`);
        });

        // Test 4: Search items
        console.log('\n4️⃣  Testing: Search Items');
        const searchResults = await MenuAPI.searchItems('frango');
        console.log(`   ✓ Found ${searchResults.length} items with "frango"`);
        searchResults.slice(0, 3).forEach((item: any) => {
            console.log(`   - ${item.nome} (${item.categoria_nome})`);
        });

        // Test 5: Get Brunch menus
        console.log('\n5️⃣  Testing: Get Brunch Menus with Configuration');
        const brunchMenus = await MenuAPI.getBrunchMenus();
        console.log(`   ✓ Retrieved ${brunchMenus.length} Brunch menus with configuration`);
        brunchMenus.forEach(menu => {
            const steps = menu.configuracao?.steps?.length || 0;
            console.log(`   - ${menu.nome}: ${steps} steps`);
        });

        // Test 6: Get ingredients by type
        console.log('\n6️⃣  Testing: Get Ingredients by Type');
        const toppings = await MenuAPI.getIngredientsByType('topping');
        console.log(`   ✓ Retrieved ${toppings.length} toppings`);
        console.log(`   Examples: ${toppings.slice(0, 5).map(t => t.nome).join(', ')}`);

        // Test 7: Get all ingredients
        console.log('\n7️⃣  Testing: Get All Ingredients');
        const allIngredients = await MenuAPI.getAllIngredients();
        console.log(`   ✓ Retrieved ${allIngredients.length} total ingredients`);

        // Group by type
        const byType = allIngredients.reduce((acc: any, ing) => {
            acc[ing.tipo] = (acc[ing.tipo] || 0) + 1;
            return acc;
        }, {});
        console.log('   Distribution:');
        Object.entries(byType).forEach(([type, count]) => {
            console.log(`      ${type}: ${count}`);
        });

        // Test 8: Get customizable items
        console.log('\n8️⃣  Testing: Get Customizable Items');
        const customizable = await MenuAPI.getCustomizableItems();
        console.log(`   ✓ Retrieved ${customizable.length} customizable items`);
        customizable.slice(0, 5).forEach((item: any) => {
            console.log(`   - ${item.nome} (${item.categoria_nome})`);
        });

        // Test 9: Get items by price range
        console.log('\n9️⃣  Testing: Get Items by Price Range (5-10€)');
        const priceRange = await MenuAPI.getItemsByPriceRange(5, 10);
        console.log(`   ✓ Retrieved ${priceRange.length} items between 5-10€`);
        console.log(`   Examples: ${priceRange.slice(0, 3).map((i: any) => `${i.nome} (${i.preco_base}€)`).join(', ')}`);

        // Test 10: Get menu statistics
        console.log('\n🔟 Testing: Get Menu Statistics');
        const stats = await MenuAPI.getMenuStats();
        console.log('   Overall Stats:');
        console.log(`      Total items: ${stats.overall.total_items}`);
        console.log(`      Total categories: ${stats.overall.total_categories}`);
        console.log(`      Customizable: ${stats.overall.customizable_items}`);
        console.log(`      With configuration: ${stats.overall.configured_items}`);
        console.log(`      Price range: ${stats.overall.min_price}€ - ${stats.overall.max_price}€`);
        console.log(`      Average price: ${stats.overall.avg_price}€`);

        // Test 11: Get featured items
        console.log('\n1️⃣1️⃣  Testing: Get Featured Items');
        const featured = await MenuAPI.getFeaturedItems(5);
        console.log(`   ✓ Retrieved ${featured.length} random featured items`);
        featured.forEach((item: any) => {
            console.log(`   - ${item.nome} (${item.categoria_nome})`);
        });

        console.log('\n✅ All API tests passed successfully!');
        console.log('\n📊 Summary:');
        console.log(`   - ${categories.length} categories available`);
        console.log(`   - ${stats.overall.total_items} total menu items`);
        console.log(`   - ${allIngredients.length} ingredients for customization`);
        console.log(`   - ${brunchMenus.length} configured Brunch menus`);
        console.log(`   - ${customizable.length} customizable products`);

    } catch (error) {
        console.error('❌ Test failed:', error);
        process.exit(1);
    }
}

testMenuAPI();
