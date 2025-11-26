import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface VendaRow {
    data: string;
    pedidos: number;
    faturamento: number;
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const periodo = searchParams.get('periodo') || 'semana';

        let dias = 7;
        if (periodo === 'hoje') {
            dias = 1;
        } else if (periodo === 'mes') {
            dias = 30;
        }

        const vendas = await sql`
            SELECT 
                DATE(created_at) as data,
                COUNT(*)::int as pedidos,
                COALESCE(SUM(total), 0)::numeric as faturamento
            FROM pedidos
            WHERE estado = 'pago'
            AND created_at >= CURRENT_DATE - ${dias}::int
            GROUP BY DATE(created_at)
            ORDER BY data ASC
        `;

        const processedVendas = (vendas as unknown as VendaRow[]).map((v) => ({
            data: v.data,
            pedidos: v.pedidos,
            faturamento: Number(v.faturamento)
        }));

        return NextResponse.json({
            success: true,
            data: processedVendas
        });
    } catch (error) {
        console.error('Erro ao buscar vendas:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar vendas' },
            { status: 500 }
        );
    }
}

