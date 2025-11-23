import { NextResponse } from 'next/server';
import { MenuAPI } from '@/lib/menu-api';

/**
 * GET /api/menu/categories
 * Get all menu categories
 */
export async function GET() {
    try {
        const categories = await MenuAPI.getCategories();
        return NextResponse.json({
            success: true,
            data: categories
        });
    } catch (error) {
        console.error('Error fetching categories:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch categories' },
            { status: 500 }
        );
    }
}
