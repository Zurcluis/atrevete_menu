import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const [prato] = await sql`
      SELECT 
        id,
        nome,
        descricao,
        preco_base as preco,
        imagem_card_url as imagem,
        configuracao
      FROM pratos
      WHERE id = ${parseInt(id)}
    `;

        if (!prato) {
            return NextResponse.json(
                { success: false, error: 'Prato não encontrado' },
                { status: 404 }
            );
        }

        // Ensure preco is a number
        const data = {
            ...prato,
            preco: Number(prato.preco)
        };

        return NextResponse.json({
            success: true,
            data: data
        });
    } catch (error) {
        console.error('Erro ao buscar prato:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar prato' },
            { status: 500 }
        );
    }
}
