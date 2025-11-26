import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface PratoVendido {
    nome: string;
    quantidade: number;
}

interface HoraPico {
    hora: number;
    pedidos: number;
}

interface MediaGasto {
    media: number;
}

interface TotalPeriodo {
    total_pedidos: number;
    faturamento: number;
}

export async function GET() {
    try {
        const pratoMaisVendidoResult = await sql`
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
        const pratoMaisVendido = (pratoMaisVendidoResult as unknown as PratoVendido[])[0];

        const horaPicoResult = await sql`
            SELECT 
                EXTRACT(HOUR FROM created_at)::int as hora,
                COUNT(*)::int as pedidos
            FROM pedidos
            WHERE estado = 'pago'
            GROUP BY hora
            ORDER BY pedidos DESC
            LIMIT 1
        `;
        const horaPico = (horaPicoResult as unknown as HoraPico[])[0];

        const mediaGastoResult = await sql`
            SELECT COALESCE(AVG(total), 0)::numeric as media
            FROM pedidos
            WHERE estado = 'pago'
        `;
        const mediaGasto = (mediaGastoResult as unknown as MediaGasto[])[0];

        const totalPeriodoResult = await sql`
            SELECT 
                COUNT(*)::int as total_pedidos,
                COALESCE(SUM(total), 0)::numeric as faturamento
            FROM pedidos
            WHERE estado = 'pago'
        `;
        const totalPeriodo = (totalPeriodoResult as unknown as TotalPeriodo[])[0];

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

