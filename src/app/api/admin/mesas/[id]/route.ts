import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface MesaUpdateRow {
    id: number;
    codigo: string;
    estado: string;
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const body = await request.json();
        const { estado } = body;

        const result = await sql`
            UPDATE mesas 
            SET estado = ${estado}, updated_at = NOW()
            WHERE id = ${parseInt(id)}
            RETURNING id, codigo, estado
        `;
        const mesa = (result as unknown as MesaUpdateRow[])[0];

        if (!mesa) {
            return NextResponse.json(
                { success: false, error: 'Mesa não encontrada' },
                { status: 404 }
            );
        }

        if (estado === 'pago' || estado === 'livre') {
            await sql`
                UPDATE pedidos 
                SET estado = 'pago', updated_at = NOW()
                WHERE mesa_id = ${parseInt(id)} 
                AND estado NOT IN ('pago', 'cancelado')
            `;
        }

        return NextResponse.json({
            success: true,
            data: mesa
        });
    } catch (error) {
        console.error('Erro ao atualizar mesa:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao atualizar mesa' },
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

        await sql`DELETE FROM mesas WHERE id = ${parseInt(id)}`;

        return NextResponse.json({
            success: true,
            message: 'Mesa eliminada'
        });
    } catch (error) {
        console.error('Erro ao eliminar mesa:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao eliminar mesa' },
            { status: 500 }
        );
    }
}

