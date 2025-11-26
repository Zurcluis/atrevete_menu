import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface MesaRow {
    id: number;
    codigo: string;
    zona: string;
    estado: string;
    pedido_ativo: {
        id: number;
        total: number;
        itens: number;
        tempo_minutos: number;
    } | null;
}

export async function GET() {
    try {
        const mesas = await sql`
            SELECT 
                m.id,
                m.codigo,
                m.zona,
                m.estado,
                (
                    SELECT json_build_object(
                        'id', p.id,
                        'total', p.total,
                        'itens', (SELECT COUNT(*) FROM itens_pedido WHERE pedido_id = p.id),
                        'tempo_minutos', EXTRACT(EPOCH FROM (NOW() - p.created_at)) / 60
                    )
                    FROM pedidos p
                    WHERE p.mesa_id = m.id 
                    AND p.estado NOT IN ('pago', 'cancelado')
                    ORDER BY p.created_at DESC
                    LIMIT 1
                ) as pedido_ativo
            FROM mesas m
            ORDER BY m.codigo ASC
        `;

        const processedMesas = (mesas as unknown as MesaRow[]).map((mesa) => ({
            ...mesa,
            pedido_ativo: mesa.pedido_ativo ? {
                ...mesa.pedido_ativo,
                tempo_minutos: Math.round(mesa.pedido_ativo.tempo_minutos || 0)
            } : null
        }));

        return NextResponse.json({
            success: true,
            data: processedMesas
        });
    } catch (error) {
        console.error('Erro ao buscar mesas:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar mesas' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { codigo, zona, tipo_mesa } = body;

        const result = await sql`
            INSERT INTO mesas (codigo, zona, tipo_mesa, estado)
            VALUES (${codigo}, ${zona}, ${tipo_mesa || '4 lugares'}, 'livre')
            RETURNING id, codigo, zona, estado
        `;
        const mesa = (result as unknown as { id: number; codigo: string; zona: string; estado: string }[])[0];

        return NextResponse.json({
            success: true,
            data: mesa
        });
    } catch (error) {
        console.error('Erro ao criar mesa:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao criar mesa' },
            { status: 500 }
        );
    }
}

