import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { mesa_id, itens } = body;

    if (!mesa_id || !itens || itens.length === 0) {
      return NextResponse.json(
        { success: false, error: 'Dados inválidos' },
        { status: 400 }
      );
    }

    await sql`BEGIN`;

    const [pedido] = await sql`
      INSERT INTO pedidos (mesa_id, estado, total)
      VALUES (${mesa_id}, 'rascunho', 0)
      RETURNING id
    `;

    let total = 0;

    for (const item of itens) {
      const { prato_id, quantidade, observacoes, opcoes } = item;

      const [prato] = await sql`
        SELECT preco_base FROM pratos WHERE id = ${prato_id}
      `;

      let preco_unitario = parseFloat(prato.preco_base as string);

      // Calculate extras from options
      if (opcoes && Array.isArray(opcoes)) {
        for (const opcao of opcoes) {
          if (opcao.priceExtra) {
            preco_unitario += parseFloat(opcao.priceExtra);
          }
        }
      }

      const subtotal = preco_unitario * quantidade;
      total += subtotal;

      await sql`
        INSERT INTO itens_pedido (
          pedido_id, 
          prato_id, 
          quantidade, 
          preco_unitario, 
          subtotal, 
          observacoes,
          opcoes
        )
        VALUES (
          ${pedido.id}, 
          ${prato_id}, 
          ${quantidade}, 
          ${preco_unitario}, 
          ${subtotal}, 
          ${observacoes || null},
          ${opcoes ? JSON.stringify(opcoes) : null}
        )
      `;
    }

    await sql`
      UPDATE pedidos 
      SET total = ${total}
      WHERE id = ${pedido.id}
    `;

    await sql`COMMIT`;

    return NextResponse.json({
      success: true,
      data: {
        pedido_id: pedido.id,
        total,
        itens: itens.length
      }
    });

  } catch (error) {
    await sql`ROLLBACK`;
    console.error('Erro ao criar pedido:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao criar pedido' },
      { status: 500 }
    );
  }
}

export async function GET(request: Request) {
  try {
    const { searchParams } = new URL(request.url);
    const mesa_id = searchParams.get('mesa_id');

    let query;
    if (mesa_id) {
      query = sql`
        SELECT 
          p.*,
          m.codigo as mesa_codigo
        FROM pedidos p
        LEFT JOIN mesas m ON m.id = p.mesa_id
        WHERE p.mesa_id = ${parseInt(mesa_id)}
        ORDER BY p.created_at DESC
      `;
    } else {
      query = sql`
        SELECT 
          p.*,
          m.codigo as mesa_codigo
        FROM pedidos p
        LEFT JOIN mesas m ON m.id = p.mesa_id
        ORDER BY p.created_at DESC
        LIMIT 50
      `;
    }

    const pedidos = await query;

    return NextResponse.json({
      success: true,
      data: pedidos,
      total: pedidos.length
    });

  } catch (error) {
    console.error('Erro ao buscar pedidos:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar pedidos' },
      { status: 500 }
    );
  }
}


