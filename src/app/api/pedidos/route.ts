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

interface PedidoInsertRow {
    id: number;
}

export async function GET() {
    try {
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
            WHERE p.estado NOT IN ('pago', 'cancelado')
            ORDER BY 
                CASE p.estado 
                    WHEN 'enviado' THEN 1 
                    WHEN 'preparando' THEN 2 
                    WHEN 'pronto' THEN 3 
                    WHEN 'entregue' THEN 4 
                    ELSE 5 
                END,
                p.created_at DESC
        `;

        const processedPedidos = await Promise.all((pedidos as unknown as PedidoRow[]).map(async (pedido) => {
            const itens = await sql`
                SELECT 
                    ip.id,
                    ip.quantidade,
                    ip.preco_unitario as preco,
                    ip.observacoes,
                    pr.nome as prato_nome
                FROM itens_pedido ip
                LEFT JOIN pratos pr ON pr.id = ip.prato_id
                WHERE ip.pedido_id = ${pedido.id}
            `;

            const itensProcessados = (itens as unknown as ItemRow[]).map((item) => {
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

            return {
                ...pedido,
                total: Number(pedido.total),
                tempo_minutos: Math.round(Number(pedido.tempo_minutos) || 0),
                pagamento_pedido: pedido.pagamento_pedido || false,
                itens: itensProcessados
            };
        }));

        return NextResponse.json({
            success: true,
            data: processedPedidos
        });
    } catch (error) {
        console.error('Erro ao buscar pedidos:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar pedidos' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { itens, total, mesa_id, mesa_codigo } = body;

        // Resolver o ID da mesa
        let resolvedMesaId = mesa_id || null;
        
        // Se temos um mesa_id numérico, tentar buscar a mesa pelo código "Mesa X"
        if (mesa_id && typeof mesa_id === 'number') {
            const mesaResult = await sql`
                SELECT id FROM mesas WHERE codigo = ${'Mesa ' + mesa_id} OR id = ${mesa_id} LIMIT 1
            `;
            if (mesaResult && (mesaResult as unknown[]).length > 0) {
                resolvedMesaId = (mesaResult as unknown as { id: number }[])[0].id;
            } else {
                // Mesa não existe, criar automaticamente
                const novaMesa = await sql`
                    INSERT INTO mesas (codigo, zona, tipo_mesa, estado)
                    VALUES (${'Mesa ' + mesa_id}, 'sala', '4 lugares', 'enviado')
                    ON CONFLICT (codigo) DO UPDATE SET estado = 'enviado'
                    RETURNING id
                `;
                if (novaMesa && (novaMesa as unknown[]).length > 0) {
                    resolvedMesaId = (novaMesa as unknown as { id: number }[])[0].id;
                }
            }
        } else if (mesa_codigo) {
            // Buscar pelo código se passado
            const mesaResult = await sql`
                SELECT id FROM mesas WHERE codigo = ${mesa_codigo} LIMIT 1
            `;
            if (mesaResult && (mesaResult as unknown[]).length > 0) {
                resolvedMesaId = (mesaResult as unknown as { id: number }[])[0].id;
            }
        }

        const pedidoResult = await sql`
            INSERT INTO pedidos (mesa_id, estado, total)
            VALUES (${resolvedMesaId}, 'enviado', ${total})
            RETURNING id
        `;
        const pedido = (pedidoResult as unknown as PedidoInsertRow[])[0];

        for (const item of itens) {
            let pratoId = null;

            if (item.prato_id) {
                const parsed = parseInt(item.prato_id);
                if (!isNaN(parsed)) {
                    pratoId = parsed;
                }
            }

            const subtotal = item.preco_unitario * item.quantidade;

            let observacoes = item.nome || 'Item';

            if (item.opcoes && item.opcoes.length > 0) {
                const opcoesText = item.opcoes.map((o: { choiceName: string }) => o.choiceName).join(', ');
                observacoes = `${observacoes} | ${opcoesText}`;
            }

            if (item.notas) {
                observacoes = `${observacoes} | Nota: ${item.notas}`;
            }

            await sql`
                INSERT INTO itens_pedido (
                    pedido_id, 
                    prato_id, 
                    quantidade, 
                    preco_unitario,
                    subtotal,
                    observacoes
                )
                VALUES (
                    ${pedido.id},
                    ${pratoId},
                    ${item.quantidade},
                    ${item.preco_unitario},
                    ${subtotal},
                    ${observacoes}
                )
            `;
        }

        return NextResponse.json({
            success: true,
            data: { pedido_id: pedido.id }
        });
    } catch (error) {
        console.error('Erro ao criar pedido:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao criar pedido: ' + (error as Error).message },
            { status: 500 }
        );
    }
}
