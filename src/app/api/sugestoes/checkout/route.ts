import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface PratoRow {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string | null;
    categoria_nome: string;
}

/**
 * GET /api/sugestoes/checkout
 * Retorna sugestões para o momento de checkout (sobremesas, café, digestivo)
 */
export async function GET() {
    try {
        // Buscar sobremesas (query compatível com ou sem os novos campos)
        const sobremesas = await sql`
            SELECT 
                p.id,
                p.nome,
                p.descricao,
                p.preco_base as preco,
                p.imagem_card_url as imagem,
                c.nome as categoria_nome
            FROM pratos p
            JOIN categorias_menu c ON c.id = p.categoria_id
            WHERE (
                LOWER(c.nome) LIKE '%sobremesa%' 
                OR LOWER(c.nome) LIKE '%doce%'
            )
            AND (p.ativo = true OR p.ativo IS NULL)
            ORDER BY c.ordem ASC, p.nome ASC
            LIMIT 6
        `;

        // Buscar cafés e digestivos
        const cafesDigestivos = await sql`
            SELECT 
                p.id,
                p.nome,
                p.descricao,
                p.preco_base as preco,
                p.imagem_card_url as imagem,
                c.nome as categoria_nome
            FROM pratos p
            JOIN categorias_menu c ON c.id = p.categoria_id
            WHERE (
                LOWER(c.nome) LIKE '%café%'
                OR LOWER(c.nome) LIKE '%cafe%'
                OR LOWER(c.nome) LIKE '%digestivo%'
                OR LOWER(c.nome) LIKE '%bebida quente%'
                OR LOWER(p.nome) LIKE '%café%'
                OR LOWER(p.nome) LIKE '%cafe%'
                OR LOWER(p.nome) LIKE '%expresso%'
                OR LOWER(p.nome) LIKE '%abatanado%'
                OR LOWER(p.nome) LIKE '%galão%'
                OR LOWER(p.nome) LIKE '%chá%'
                OR LOWER(p.nome) LIKE '%licor%'
                OR LOWER(p.nome) LIKE '%aguardente%'
                OR LOWER(p.nome) LIKE '%digestivo%'
            )
            AND (p.ativo = true OR p.ativo IS NULL)
            ORDER BY 
                CASE 
                    WHEN LOWER(p.nome) LIKE '%café%' OR LOWER(p.nome) LIKE '%cafe%' THEN 1
                    WHEN LOWER(p.nome) LIKE '%expresso%' THEN 2
                    ELSE 3
                END,
                p.preco_base ASC
            LIMIT 8
        `;

        const result = {
            sobremesa: (sobremesas as unknown as PratoRow[]).map(p => ({
                ...p,
                preco: Number(p.preco)
            })),
            cafe_digestivo: (cafesDigestivos as unknown as PratoRow[]).map(p => ({
                ...p,
                preco: Number(p.preco)
            }))
        };

        return NextResponse.json({
            success: true,
            data: result
        });
    } catch (error) {
        console.error('Erro ao buscar sugestões de checkout:', error);
        // Retornar estrutura vazia em vez de erro
        return NextResponse.json({
            success: true,
            data: {
                sobremesa: [],
                cafe_digestivo: []
            }
        });
    }
}

