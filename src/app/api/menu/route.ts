import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

export async function GET() {
    try {
        const categorias = await sql`
            SELECT 
                c.id,
                c.nome,
                c.ordem,
                COUNT(p.id)::int as total_pratos
            FROM categorias_menu c
            LEFT JOIN pratos p ON p.categoria_id = c.id AND (p.ativo = true OR p.ativo IS NULL)
            GROUP BY c.id, c.nome, c.ordem
            ORDER BY c.ordem ASC
        `;

        return NextResponse.json({
            success: true,
            data: categorias
        });
    } catch (error) {
        console.error('Erro ao buscar menu:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar menu' },
            { status: 500 }
        );
    }
}

