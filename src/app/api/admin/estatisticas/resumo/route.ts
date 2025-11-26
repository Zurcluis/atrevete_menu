import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

export async function GET() {
    try {
        let mesas_livres = 0;
        let mesas_ocupadas = 0;
        let pedidos_hoje = 0;
        let faturamento_hoje = 0;

        try {
            const mesasStatsResult = await sql`
                SELECT 
                    COUNT(*) FILTER (WHERE estado = 'livre')::int as livres,
                    COUNT(*) FILTER (WHERE estado != 'livre')::int as ocupadas
                FROM mesas
            `;
            const mesasStats = (mesasStatsResult as unknown as { livres: number; ocupadas: number }[])[0];
            mesas_livres = mesasStats?.livres || 0;
            mesas_ocupadas = mesasStats?.ocupadas || 0;
        } catch {
            // Tabela mesas pode não existir
        }

        try {
            const pedidosStatsResult = await sql`
                SELECT 
                    COUNT(*)::int as total,
                    COALESCE(SUM(CASE WHEN estado = 'pago' THEN total ELSE 0 END), 0)::numeric as faturamento
                FROM pedidos
                WHERE DATE(created_at) = CURRENT_DATE
            `;
            const pedidosStats = (pedidosStatsResult as unknown as { total: number; faturamento: number }[])[0];
            pedidos_hoje = pedidosStats?.total || 0;
            faturamento_hoje = Number(pedidosStats?.faturamento) || 0;
        } catch {
            // Tabela pedidos pode não existir
        }

        return NextResponse.json({
            success: true,
            data: {
                mesas_livres,
                mesas_ocupadas,
                pedidos_hoje,
                faturamento_hoje
            }
        });
    } catch (error) {
        console.error('Erro ao buscar estatísticas:', error);
        return NextResponse.json({
            success: true,
            data: {
                mesas_livres: 0,
                mesas_ocupadas: 0,
                pedidos_hoje: 0,
                faturamento_hoje: 0
            }
        });
    }
}
