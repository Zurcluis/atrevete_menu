import { NextResponse } from 'next/server';
import { MenuAPI } from '@/lib/menu-api';

/**
 * GET /api/menu/ingredients?type=<type>
 * Get ingredients, optionally filtered by type
 */
export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const type = searchParams.get('type');
        const grouped = searchParams.get('grouped') === 'true';

        let ingredients;

        if (grouped) {
            ingredients = await MenuAPI.getIngredientsByTypeGrouped();
        } else if (type) {
            ingredients = await MenuAPI.getIngredientsByType(type);
        } else {
            ingredients = await MenuAPI.getAllIngredients();
        }

        return NextResponse.json({
            success: true,
            data: ingredients
        });
    } catch (error) {
        console.error('Error fetching ingredients:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch ingredients' },
            { status: 500 }
        );
    }
}
