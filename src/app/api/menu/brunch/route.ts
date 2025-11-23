import { NextResponse } from 'next/server';
import { MenuAPI } from '@/lib/menu-api';

/**
 * GET /api/menu/brunch
 * Get all Brunch menus with their step-by-step configurations
 */
export async function GET() {
    try {
        const brunchMenus = await MenuAPI.getBrunchMenus();

        return NextResponse.json({
            success: true,
            data: brunchMenus,
            count: brunchMenus.length
        });
    } catch (error) {
        console.error('Error fetching brunch menus:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch brunch menus' },
            { status: 500 }
        );
    }
}
