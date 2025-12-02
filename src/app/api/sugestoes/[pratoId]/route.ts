import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface SugestaoRow {
    id: number;
    nome: string;
    descricao: string;
    preco: number;
    imagem: string | null;
    tipo_sugestao: string;
    mensagem_sugestao: string | null;
}

// Verificar se as tabelas de sugestões existem
let hasSuggestionTables: boolean | null = null;

async function checkSuggestionTables(): Promise<boolean> {
    if (hasSuggestionTables !== null) return hasSuggestionTables;
    
    try {
        await sql`SELECT 1 FROM prato_sugestoes LIMIT 1`;
        hasSuggestionTables = true;
    } catch {
        hasSuggestionTables = false;
    }
    return hasSuggestionTables;
}

/**
 * GET /api/sugestoes/[pratoId]
 * Retorna sugestões de extras/acompanhamentos para um prato específico
 * 
 * Query params:
 * - momento: 'ao_selecionar' | 'antes_checkout' (default: 'ao_selecionar')
 */
export async function GET(
    request: Request,
    { params }: { params: Promise<{ pratoId: string }> }
) {
    try {
        const { pratoId } = await params;
        const { searchParams } = new URL(request.url);
        const momento = searchParams.get('momento') || 'ao_selecionar';

        const hasTables = await checkSuggestionTables();
        let sugestoes: SugestaoRow[] = [];

        if (hasTables) {
            // Buscar sugestões configuradas para este prato
            const sugestoesDiretas = await sql`
                SELECT 
                    p.id,
                    p.nome,
                    p.descricao,
                    p.preco_base as preco,
                    p.imagem_card_url as imagem,
                    ps.tipo_sugestao,
                    ps.mensagem_sugestao
                FROM prato_sugestoes ps
                JOIN pratos p ON p.id = ps.prato_sugestao_id
                WHERE ps.prato_origem_id = ${parseInt(pratoId)}
                AND (p.ativo = true OR p.ativo IS NULL)
                ORDER BY ps.ordem ASC, ps.tipo_sugestao ASC
            `;

            sugestoes = sugestoesDiretas as unknown as SugestaoRow[];

            if (sugestoes.length === 0) {
                // Buscar categoria do prato
                const pratoResult = await sql`
                    SELECT categoria_id FROM pratos WHERE id = ${parseInt(pratoId)}
                `;
                
                const pratoRows = pratoResult as unknown as { categoria_id: number }[];
                if (pratoRows && pratoRows.length > 0) {
                    const categoriaId = pratoRows[0].categoria_id;
                    
                    // Buscar sugestões por categoria
                    try {
                        const sugestoesPorCategoria = await sql`
                            SELECT 
                                p.id,
                                p.nome,
                                p.descricao,
                                p.preco_base as preco,
                                p.imagem_card_url as imagem,
                                cs.momento as tipo_sugestao,
                                cs.mensagem as mensagem_sugestao
                            FROM categoria_sugestoes cs
                            JOIN categorias_menu cat_sug ON cat_sug.id = cs.categoria_sugestao_id
                            JOIN pratos p ON p.categoria_id = cat_sug.id
                            WHERE cs.categoria_origem_id = ${categoriaId}
                            AND cs.momento = ${momento}
                            AND cs.ativo = true
                            AND (p.ativo = true OR p.ativo IS NULL)
                            ORDER BY cs.ordem ASC
                            LIMIT 6
                        `;
                        
                        sugestoes = sugestoesPorCategoria as unknown as SugestaoRow[];
                    } catch {
                        // Tabela categoria_sugestoes pode não existir
                    }
                }
            }
        }

        // Se ainda não houver sugestões, buscar entradas/acompanhamentos populares
        if (sugestoes.length === 0 && momento === 'ao_selecionar') {
            const sugestoesPopulares = await sql`
                SELECT 
                    p.id,
                    p.nome,
                    p.descricao,
                    p.preco_base as preco,
                    p.imagem_card_url as imagem,
                    CASE 
                        WHEN LOWER(c.nome) LIKE '%entrada%' THEN 'entrada'
                        WHEN LOWER(c.nome) LIKE '%acompanhamento%' THEN 'acompanhamento'
                        WHEN LOWER(c.nome) LIKE '%bebida%' THEN 'bebida'
                        ELSE 'extra'
                    END as tipo_sugestao,
                    NULL as mensagem_sugestao
                FROM pratos p
                JOIN categorias_menu c ON c.id = p.categoria_id
                WHERE (
                    LOWER(c.nome) LIKE '%entrada%' 
                    OR LOWER(c.nome) LIKE '%acompanhamento%'
                )
                AND (p.ativo = true OR p.ativo IS NULL)
                AND p.id != ${parseInt(pratoId)}
                ORDER BY RANDOM()
                LIMIT 6
            `;
            
            sugestoes = sugestoesPopulares as unknown as SugestaoRow[];
        }

        return NextResponse.json({
            success: true,
            data: sugestoes.map(s => ({
                ...s,
                preco: Number(s.preco)
            }))
        });
    } catch (error) {
        console.error('Erro ao buscar sugestões:', error);
        return NextResponse.json({
            success: true,
            data: [] // Retornar array vazio em vez de erro
        });
    }
}

