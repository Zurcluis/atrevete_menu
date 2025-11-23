import fs from 'fs';
import path from 'path';

const MENU_FILE_PATH = path.join(process.cwd(), 'menu_completo.md');
const OUTPUT_FILE_PATH = path.join(process.cwd(), 'menu_data.json');

interface Product {
    name: string;
    description: string;
    price: number;
    category: string;
    subcategory?: string;
    configuracao?: any;
}

const categoriaMap: { [key: string]: string } = {
    'BRUNCH': 'Menus Brunch',
    'ENTRADAS': 'Entradas',
    'PRATOS': 'Pratos',
    'CARNES': 'Carnes',
    'SALADAS': 'Saladas',
    'MENU INFANTIL': 'Infantil',
    'EXTRAS': 'Extras',
    'CACHORROS': 'Cachorros',
    'SANDES NO PÃO': 'Sandes no Pão',
    'FRANCESINHAS': 'Francesinhas',
    'HAMBÚRGUERES': 'Hambúrgueres',
    'SOBREMESAS': 'Sobremesas',
    'PANQUECAS & WAFFLES': 'Panquecas / Waffles',
    'TORRADAS & TOSTAS': 'Torradas / Tostas',
    'BOWLS': 'Bowls',
    'CERVEJAS & CIDRAS': 'Cervejas & Sidras',
    'DIGESTIVOS': 'Digestivos & Gins',
    'VINHOS': 'Vinhos',
    'SANGRIAS': 'Sangrias'
};

function parsePrice(text: string): number {
    const match = text.match(/(\d+[,.]\d{2})\s*€/);
    if (match) {
        return parseFloat(match[1].replace(',', '.'));
    }
    const simpleMatch = text.match(/(\d+)\s*€/);
    if (simpleMatch) {
        return parseFloat(simpleMatch[1]);
    }
    return 0;
}

function cleanName(name: string): string {
    return name.replace(/\*\*/g, '').replace(/^[🍽️🥞🍺🥃🍷🍹🥩🥗👶🍟🌭🥪🧀🍔🍰🧇🍞🥣]+\s*/, '').trim();
}

function cleanCategory(cat: string): string {
    const cleaned = cat.replace(/\*\*/g, '').replace(/^[🍽️🥞🍺🥃🍷🍹🥩🥗👶🍟🌭🥪🧀🍔🍰🧇🍞🥣]+\s*/, '').trim();
    for (const [key, value] of Object.entries(categoriaMap)) {
        if (cleaned.includes(key)) {
            return value;
        }
    }
    return cleaned;
}

function parseMenu() {
    const content = fs.readFileSync(MENU_FILE_PATH, 'utf-8');
    const lines = content.split('\n');

    const products: Product[] = [];
    let currentCategory = '';
    let currentSubcategory = '';
    let descriptionBuffer: string[] = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();

        if (!line || line.startsWith('---') || line.startsWith('#') && line.includes('MENU COMPLETO')) continue;

        // H1 - Main category
        if (line.match(/^# [🍽️🥞🍺🥃🍷🍹🥩🥗👶🍟🌭🥪🧀🍔🍰🧇🍞🥣]/)) {
            currentCategory = cleanCategory(line.replace('# ', ''));
            currentSubcategory = '';
            descriptionBuffer = [];
            continue;
        }

        // H2 - Subcategory or Menu item
        if (line.startsWith('## ')) {
            const text = line.replace('## ', '');
            const price = parsePrice(text);

            // Brunch menus (they're products, not subcategories)
            if (text.includes('MENU') && price > 0) {
                const name = cleanName(text.split('—')[0].trim());
                products.push({
                    name: name,
                    description: '',
                    price: price,
                    category: currentCategory,
                    subcategory: 'Menus',
                    configuracao: { steps: [], options: {} }
                });
            } else {
                currentSubcategory = cleanName(text);
            }
            descriptionBuffer = [];
            continue;
        }

        // H3 - Product or subsection
        if (line.startsWith('### ')) {
            const text = line.replace('### ', '');
            const price = parsePrice(text);
            const namePart = text.split('—')[0].split('–')[0].trim();
            const name = cleanName(namePart);

            // Check if it's a product or a list header (like "PANQUECAS")
            if (name && (price > 0 || text.includes('€/kg') || currentCategory !== 'Panquecas / Waffles')) {
                products.push({
                    name: name,
                    description: '',
                    price: price,
                    category: currentCategory,
                    subcategory: currentSubcategory || undefined
                });
            } else if (name) {
                currentSubcategory = name;
            }
            descriptionBuffer = [];
            continue;
        }

        // List items (could be products or descriptions)
        if (line.startsWith('* ') || line.startsWith('- ')) {
            const item = line.substring(2).trim();
            const price = parsePrice(item);

            // If it has a price and dash/hyphen separator, it's a product
            if (price > 0 && (item.includes('–') || item.includes('—') || item.includes('-'))) {
                const parts = item.split(/[–—-]/);
                if (parts.length >= 2) {
                    const name = cleanName(parts[0].trim());
                    if (name && name.length > 2) {
                        products.push({
                            name: name,
                            description: '',
                            price: price,
                            category: currentCategory,
                            subcategory: currentSubcategory || undefined
                        });
                    }
                }
            } else {
                // It's part of a description
                descriptionBuffer.push(item);
                if (products.length > 0) {
                    const lastProduct = products[products.length - 1];
                    if (lastProduct.category === currentCategory) {
                        lastProduct.description = descriptionBuffer.join(', ');
                    }
                }
            }
            continue;
        }

        // Regular description text
        if (line && !line.startsWith('#')) {
            descriptionBuffer.push(line);
            if (products.length > 0) {
                const lastProduct = products[products.length - 1];
                if (lastProduct.category === currentCategory && lastProduct.description.length < 500) {
                    lastProduct.description = (lastProduct.description + ' ' + line).trim();
                }
            }
        }
    }

    // Manual fixes for special cases after parsing
    const fixedProducts = products.map(p => {
        // Fix category for salads (price is in category name)
        if (p.category.includes('8,50€')) {
            p.price = p.price || 8.5;
            p.category = 'Saladas';
        }

        // Fix €/kg products
        if (p.name.includes('Tomahawk') || p.name.includes('T-Bone')) {
            p.price = 55; // per kg
            p.description = (p.description + ' 55€/kg').trim();
        }

        // Clean up description
        p.description = p.description
            .replace(/---/g, '')
            .replace(/\*\*/g, '')
            .replace(/\n+/g, ' ')
            .trim();

        return p;
    });

    fs.writeFileSync(OUTPUT_FILE_PATH, JSON.stringify(fixedProducts, null, 2));
    console.log(`✅ Parsed ${fixedProducts.length} products across ${new Set(fixedProducts.map(p => p.category)).size} categories.`);

    // Log category distribution
    const categoryCount: { [key: string]: number } = {};
    fixedProducts.forEach(p => {
        categoryCount[p.category] = (categoryCount[p.category] || 0) + 1;
    });
    console.log('\n📊 Distribution:');
    Object.entries(categoryCount).forEach(([cat, count]) => {
        console.log(`   ${cat}: ${count}`);
    });
}

parseMenu();
