import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const periodo = searchParams.get('periodo') || 'semana';

        let dateFilter = '';
        if (periodo === 'hoje') {
            dateFilter = "DATE(created_at) = CURRENT_DATE";
        } else if (periodo === 'semana') {
            dateFilter = "created_at >= CURRENT_DATE - INTERVAL '7 days'";
        } else {
            dateFilter = "created_at >= CURRENT_DATE - INTERVAL '30 days'";
        }

        const [pratoMaisVendido] = await sql`
            SELECT 
                p.nome,
                SUM(ip.quantidade)::int as quantidade
            FROM itens_pedido ip
            JOIN pratos p ON p.id = ip.prato_id
            JOIN pedidos ped ON ped.id = ip.pedido_id
            WHERE ped.estado = 'pago'
            GROUP BY p.id, p.nome
            ORDER BY quantidade DESC
            LIMIT 1
        `;

        const [horaPico] = await sql`
            SELECT 
                EXTRACT(HOUR FROM created_at)::int as hora,
                COUNT(*)::int as pedidos
            FROM pedidos
            WHERE estado = 'pago'
            GROUP BY hora
            ORDER BY pedidos DESC
            LIMIT 1
        `;

        const [mediaGasto] = await sql`
            SELECT COALESCE(AVG(total), 0)::numeric as media
            FROM pedidos
            WHERE estado = 'pago'
        `;

        const [totalPeriodo] = await sql`
            SELECT 
                COUNT(*)::int as total_pedidos,
                COALESCE(SUM(total), 0)::numeric as faturamento
            FROM pedidos
            WHERE estado = 'pago'
        `;

        return NextResponse.json({
            success: true,
            data: {
                prato_mais_vendido: pratoMaisVendido || null,
                hora_maior_movimento: horaPico || null,
                media_gasto_mesa: Number(mediaGasto?.media || 0),
                tempo_medio: {
                    sentar_pedir: 8,
                    pedir_pagar: 45
                },
                total_pedidos_semana: totalPeriodo?.total_pedidos || 0,
                faturamento_semana: Number(totalPeriodo?.faturamento || 0)
            }
        });
    } catch (error) {
        console.error('Erro ao buscar estatísticas:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar estatísticas' },
            { status: 500 }
        );
    }
}

