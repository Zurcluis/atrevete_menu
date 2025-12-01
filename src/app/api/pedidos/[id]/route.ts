import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface PedidoRow {
    id: number;
    mesa_id: number;
    mesa_codigo: string;
    estado: string;
    total: number;
    created_at: string;
    tempo_minutos: number;
    pagamento_pedido: boolean;
}

interface ItemRow {
    id: number;
    quantidade: number;
    preco: number;
    observacoes: string;
    prato_nome: string;
}

interface PedidoUpdateRow {
    id: number;
    estado: string;
}

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const pedidoId = parseInt(id);

        if (isNaN(pedidoId)) {
            return NextResponse.json(
                { success: false, error: 'ID inválido' },
                { status: 400 }
            );
        }

        const pedidos = await sql`
            SELECT 
                p.id,
                p.mesa_id,
                m.codigo as mesa_codigo,
                p.estado,
                p.total,
                p.created_at,
                p.pagamento_pedido,
                EXTRACT(EPOCH FROM (NOW() - p.created_at)) / 60 as tempo_minutos
            FROM pedidos p
            LEFT JOIN mesas m ON m.id = p.mesa_id
            WHERE p.id = ${pedidoId}
        `;

        const pedidosArray = pedidos as unknown as PedidoRow[];
        if (!pedidosArray || pedidosArray.length === 0) {
            return NextResponse.json(
                { success: false, error: 'Pedido não encontrado' },
                { status: 404 }
            );
        }

        const pedido = pedidosArray[0];

        let itensArray: ItemRow[] = [];
        try {
            const itens = await sql`
                SELECT 
                    ip.id,
                    ip.quantidade,
                    ip.preco_unitario as preco,
                    ip.observacoes,
                    pr.nome as prato_nome
                FROM itens_pedido ip
                LEFT JOIN pratos pr ON pr.id = ip.prato_id
                WHERE ip.pedido_id = ${pedidoId}
            `;
            itensArray = itens as unknown as ItemRow[];
        } catch {
            // Ignore se falhar
        }

        const itensProcessados = itensArray.map((item) => {
            let nome = item.prato_nome as string;
            let notas = null;

            if (!nome && item.observacoes) {
                const obs = item.observacoes as string;
                const parts = obs.split(' | ');
                nome = parts[0];
                if (parts.length > 1) {
                    notas = parts.slice(1).join(' | ');
                }
            }

            return {
                id: item.id,
                nome: nome || 'Item',
                quantidade: item.quantidade,
                preco: Number(item.preco),
                notas: notas
            };
        });

        return NextResponse.json({
            success: true,
            data: {
                id: pedido.id,
                mesa_id: pedido.mesa_id,
                mesa_codigo: pedido.mesa_codigo,
                estado: pedido.estado,
                total: Number(pedido.total),
                created_at: pedido.created_at,
                tempo_minutos: Math.round(Number(pedido.tempo_minutos) || 0),
                tempo_estimado: 15,
                pagamento_pedido: pedido.pagamento_pedido || false,
                itens: itensProcessados
            }
        });
    } catch (error) {
        console.error('Erro ao buscar pedido:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar pedido: ' + (error as Error).message },
            { status: 500 }
        );
    }
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const pedidoId = parseInt(id);

        if (isNaN(pedidoId)) {
            return NextResponse.json(
                { success: false, error: 'ID inválido' },
                { status: 400 }
            );
        }

        const body = await request.json();
        const { estado, pagamento_pedido } = body;

        if (estado === undefined && pagamento_pedido === undefined) {
            return NextResponse.json(
                { success: false, error: 'Nenhum campo para atualizar' },
                { status: 400 }
            );
        }

        // Build dynamic SQL update
        let result;
        if (estado !== undefined && pagamento_pedido !== undefined) {
            result = await sql`
                UPDATE pedidos 
                SET estado = ${estado}, pagamento_pedido = ${pagamento_pedido}
                WHERE id = ${pedidoId}
                RETURNING id, estado, pagamento_pedido
            `;
        } else if (estado !== undefined) {
            result = await sql`
                UPDATE pedidos 
                SET estado = ${estado}
                WHERE id = ${pedidoId}
                RETURNING id, estado, pagamento_pedido
            `;
        } else {
            result = await sql`
                UPDATE pedidos 
                SET pagamento_pedido = ${pagamento_pedido}
                WHERE id = ${pedidoId}
                RETURNING id, estado, pagamento_pedido
            `;
        }

        const resultArray = result as unknown as PedidoUpdateRow[];
        if (!resultArray || resultArray.length === 0) {
            return NextResponse.json(
                { success: false, error: 'Pedido não encontrado' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: resultArray[0]
        });
    } catch (error) {
        console.error('Erro ao atualizar pedido:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao atualizar pedido: ' + (error as Error).message },
            { status: 500 }
        );
    }
}

export async function DELETE(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const pedidoId = parseInt(id);

        if (isNaN(pedidoId)) {
            return NextResponse.json(
                { success: false, error: 'ID inválido' },
                { status: 400 }
            );
        }

        await sql`DELETE FROM itens_pedido WHERE pedido_id = ${pedidoId}`;
        await sql`DELETE FROM pedidos WHERE id = ${pedidoId}`;

        return NextResponse.json({
            success: true,
            message: 'Pedido eliminado'
        });
    } catch (error) {
        console.error('Erro ao eliminar pedido:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao eliminar pedido: ' + (error as Error).message },
            { status: 500 }
        );
    }
}
