import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface PratoRow {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string;
    permitir_personalizar: boolean;
    pode_mostrar_na_mesa: boolean;
    configuracao: unknown;
}

export async function GET(
    request: Request,
    { params }: { params: Promise<{ categoriaId: string }> }
) {
    try {
        const { categoriaId } = await params;

        const pratos = await sql`
            SELECT 
                id,
                nome,
                descricao,
                preco_base as preco,
                imagem_card_url as imagem,
                permitir_personalizar,
                pode_mostrar_na_mesa,
                configuracao
            FROM pratos
            WHERE categoria_id = ${parseInt(categoriaId)}
              AND (ativo = true OR ativo IS NULL)
            ORDER BY nome ASC
        `;

        const processedPratos = (pratos as unknown as PratoRow[]).map((prato) => ({
            ...prato,
            preco: Number(prato.preco)
        }));

        return NextResponse.json({
            success: true,
            data: processedPratos
        });
    } catch (error) {
        console.error('Erro ao buscar pratos da categoria:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar pratos' },
            { status: 500 }
        );
    }
}

