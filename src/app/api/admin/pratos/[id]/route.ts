import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();

        const setClauses: string[] = [];
        const values: unknown[] = [];
        let paramIndex = 1;

        if (body.nome !== undefined) {
            setClauses.push(`nome = $${paramIndex++}`);
            values.push(body.nome);
        }
        if (body.descricao !== undefined) {
            setClauses.push(`descricao = $${paramIndex++}`);
            values.push(body.descricao);
        }
        if (body.preco !== undefined) {
            setClauses.push(`preco_base = $${paramIndex++}`);
            values.push(body.preco);
        }
        if (body.categoria_id !== undefined) {
            setClauses.push(`categoria_id = $${paramIndex++}`);
            values.push(body.categoria_id);
        }
        if (body.imagem !== undefined) {
            setClauses.push(`imagem_card_url = $${paramIndex++}`);
            values.push(body.imagem);
        }

        if (setClauses.length === 0) {
            return NextResponse.json({
                success: true,
                message: 'Nenhuma alteração necessária'
            });
        }

        setClauses.push('updated_at = NOW()');
        values.push(parseInt(id));

        const query = `
            UPDATE pratos 
            SET ${setClauses.join(', ')}
            WHERE id = $${paramIndex}
            RETURNING id, nome
        `;

        const result = await sql.query(query, values);

        if (!result || result.length === 0) {
            return NextResponse.json(
                { success: false, error: 'Prato não encontrado' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: result[0]
        });
    } catch (error) {
        console.error('Erro ao atualizar prato:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao atualizar prato' },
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

        await sql`DELETE FROM pratos WHERE id = ${parseInt(id)}`;

        return NextResponse.json({
            success: true,
            message: 'Prato eliminado'
        });
    } catch (error) {
        console.error('Erro ao eliminar prato:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao eliminar prato' },
            { status: 500 }
        );
    }
}
