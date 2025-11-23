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

interface Category {
    name: string;
    products: Product[];
}

function parsePrice(line: string): number | null {
    const priceMatch = line.match(/(\d+[,.]\d{2})€?/);
    if (priceMatch) {
        return parseFloat(priceMatch[1].replace(',', '.'));
    }
    return null;
}

function parseMenu() {
    const content = fs.readFileSync(MENU_FILE_PATH, 'utf-8');
    const lines = content.split('\n');

    const products: Product[] = [];
    let currentCategory = '';
    let currentSubcategory = '';
    let currentProduct: Product | null = null;

    // Brunch specific parsing state
    let isBrunch = false;
    let brunchSteps: any[] = [];

    for (let i = 0; i < lines.length; i++) {
        const line = lines[i].trim();

        if (!line) continue;

        // Category detection (H1)
        if (line.startsWith('# ') && !line.startsWith('# MENU COMPLETO')) {
            const categoryName = line.replace('# ', '').replace(/^[^\w]+/, '').trim(); // Remove emojis
            currentCategory = categoryName;
            currentSubcategory = '';
            isBrunch = categoryName.includes('BRUNCH');
            continue;
        }

        // Subcategory detection (H2)
        if (line.startsWith('## ')) {
            currentSubcategory = line.replace('## ', '').trim();

            // Special handling for Brunch Menus which are products themselves but listed as H2
            if (isBrunch && (currentSubcategory.includes('MENU') || currentSubcategory.includes('ESCOLHER'))) {
                const price = parsePrice(currentSubcategory);
                const name = currentSubcategory.split('—')[0].trim();

                currentProduct = {
                    name: name,
                    description: '',
                    price: price || 0,
                    category: currentCategory,
                    subcategory: 'Menus',
                    configuracao: { steps: [] }
                };
                products.push(currentProduct);
                continue;
            }
            continue;
        }

        // Product detection (H3)
        if (line.startsWith('### ')) {
            const text = line.replace('### ', '').trim();

            // If inside a brunch menu product, these might be steps
            if (isBrunch && currentProduct && currentProduct.subcategory === 'Menus') {
                // Logic to parse brunch steps...
                // This is complex because the markdown structure for brunch steps varies
                // For now, let's treat them as part of the description or configuration
                // We might need a more robust state machine for brunch

                // Simplified: Add to description for now, or try to parse steps
                if (text.match(/^\d+\./)) {
                    currentProduct.configuracao.steps.push({
                        step: text,
                        options: []
                    });
                }
                continue;
            }

            const price = parsePrice(text);
            if (price !== null || (!isBrunch && text.length > 3)) {
                const nameParts = text.split('—');
                const name = nameParts[0].trim();

                currentProduct = {
                    name: name,
                    description: '',
                    price: price || 0,
                    category: currentCategory,
                    subcategory: currentSubcategory
                };
                products.push(currentProduct);
            }
            continue;
        }

        // Description or extra info
        if (currentProduct) {
            // If it's a bullet point
            if (line.startsWith('* ') || line.startsWith('- ')) {
                const item = line.replace(/^[*|-] /, '').trim();
                // Check if it's a price item (like in lists of drinks or extras)
                const price = parsePrice(item);
                if (price !== null && !currentProduct.name) {
                    // It's actually a product in a list (like drinks)
                    const nameParts = item.split('–'); // Note: different dash might be used
                    const name = nameParts[0].trim();
                    products.push({
                        name: name,
                        description: '',
                        price: price,
                        category: currentCategory,
                        subcategory: currentSubcategory
                    });
                } else {
                    currentProduct.description += (currentProduct.description ? '\n' : '') + line;
                }
            } else {
                // Regular text description
                currentProduct.description += (currentProduct.description ? '\n' : '') + line;
            }
        } else if (line.startsWith('* ') || line.startsWith('- ')) {
            // List item without a current product header - likely a list of products (Drinks, Extras)
            const item = line.replace(/^[*|-] /, '').trim();
            const price = parsePrice(item);
            if (price !== null) {
                // Split by common separators
                const parts = item.split(/[-–—]/);
                const name = parts[0].trim();
                products.push({
                    name: name,
                    description: '',
                    price: price,
                    category: currentCategory,
                    subcategory: currentSubcategory
                });
            }
        }
    }

    fs.writeFileSync(OUTPUT_FILE_PATH, JSON.stringify(products, null, 2));
    console.log(`Parsed ${products.length} products.`);
}

parseMenu();
