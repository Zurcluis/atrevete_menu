import { NextResponse } from 'next/server';
import { MenuAPI } from '@/lib/menu-api';

/**
 * GET /api/menu/stats
 * Get menu statistics
 */
export async function GET() {
    try {
        const stats = await MenuAPI.getMenuStats();

        return NextResponse.json({
            success: true,
            data: stats
        });
    } catch (error) {
        console.error('Error fetching menu stats:', error);
        return NextResponse.json(
            { success: false, error: 'Failed to fetch menu statistics' },
            { status: 500 }
        );
    }
}
