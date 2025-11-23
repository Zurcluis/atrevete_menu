import { NextResponse } from 'next/server';
import { MenuAPI } from '@/lib/menu-api';

/**
 * GET /api/menu/items?category=<categoryId>
 * Get menu items, optionally filtered by category
 */
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const categoryId = searchParams.get('category');
        const categoryName = searchParams.get('categoryName');
        const search = searchParams.get('search');
        const minPrice = searchParams.get('minPrice');
        const maxPrice = searchParams.get('maxPrice');

        let items;

        if (search) {
            items = await MenuAPI.searchItems(search);
        } else if (categoryId) {
            items = await MenuAPI.getItemsByCategory(parseInt(categoryId));
        } else if (categoryName) {
            items = await MenuAPI.getItemsByCategoryName(categoryName);
        } else if (minPrice && maxPrice) {
            items = await MenuAPI.getItemsByPriceRange(parseFloat(minPrice), parseFloat(maxPrice));
        } else {
            // Return error - need at least one filter
            return NextResponse.json(
                { success: false, error: 'Please provide category, categoryName, search, or price range' },
                { status: 400 }
            );
        }

        return NextResponse.json({
            success: true,
            data: items,
            count: items.length
        });
    } catch (error) {
        console.error('Error fetching menu items:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch menu items' },
            { status: 500 }
        );
    }
}
