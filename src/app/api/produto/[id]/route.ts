import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface PratoRow {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string;
    configuracao: unknown;
}

export async function GET(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;

        const result = await sql`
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
        const prato = (result as unknown as PratoRow[])[0];

        if (!prato) {
            return NextResponse.json(
                { success: false, error: 'Prato não encontrado' },
                { status: 404 }
            );
        }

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
