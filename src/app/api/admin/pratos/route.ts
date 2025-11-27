import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface PratoRow {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string;
    categoria_id: number;
    categoria_nome: string;
}

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const categoriaId = searchParams.get('categoria');

        let pratos;

        if (categoriaId) {
            pratos = await sql`
                SELECT 
                    p.id,
                    p.nome,
                    p.descricao,
                    p.preco_base as preco,
                    p.imagem_card_url as imagem,
                    p.categoria_id,
                    c.nome as categoria_nome
                FROM pratos p
                LEFT JOIN categorias_menu c ON c.id = p.categoria_id
                WHERE p.categoria_id = ${parseInt(categoriaId)}
                  AND (p.ativo = true OR p.ativo IS NULL)
                ORDER BY p.nome ASC
            `;
        } else {
            pratos = await sql`
                SELECT 
                    p.id,
                    p.nome,
                    p.descricao,
                    p.preco_base as preco,
                    p.imagem_card_url as imagem,
                    p.categoria_id,
                    c.nome as categoria_nome
                FROM pratos p
                LEFT JOIN categorias_menu c ON c.id = p.categoria_id
                WHERE p.ativo = true OR p.ativo IS NULL
                ORDER BY c.ordem ASC, p.nome ASC
            `;
        }

        const processedPratos = (pratos as unknown as PratoRow[]).map((prato) => ({
            ...prato,
            preco: Number(prato.preco),
            esgotado: false,
            especial_dia: false,
            promocao: false
        }));

        return NextResponse.json({
            success: true,
            data: processedPratos
        });
    } catch (error) {
        console.error('Erro ao buscar pratos:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao buscar pratos' },
            { status: 500 }
        );
    }
}

export async function POST(request: Request) {
    try {
        const body = await request.json();
        const { nome, descricao, preco, categoria_id, imagem } = body;

        const result = await sql`
            INSERT INTO pratos (nome, descricao, preco_base, categoria_id, imagem_card_url)
            VALUES (${nome}, ${descricao}, ${preco}, ${categoria_id}, ${imagem})
            RETURNING id, nome, preco_base as preco
        `;
        const prato = (result as unknown as { id: number; nome: string; preco: number }[])[0];

        return NextResponse.json({
            success: true,
            data: prato
        });
    } catch (error) {
        console.error('Erro ao criar prato:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao criar prato' },
            { status: 500 }
        );
    }
}
