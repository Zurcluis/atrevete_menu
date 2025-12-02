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
    ingredientes_principais?: string | null;
    alergenios?: string[] | null;
    tags_dieteticas?: string[] | null;
    bebida_sugerida?: string | null;
    tempo_preparacao_min?: number | null;
    calorias?: number | null;
    destaque?: boolean | null;
}

// Verificar se as colunas de detalhes existem
let hasDetailColumns: boolean | null = null;

async function checkDetailColumns(): Promise<boolean> {
    if (hasDetailColumns !== null) return hasDetailColumns;
    
    try {
        await sql`SELECT ingredientes_principais FROM pratos LIMIT 1`;
        hasDetailColumns = true;
    } catch {
        hasDetailColumns = false;
    }
    return hasDetailColumns;
}

export async function GET(
    request: Request,
    { params }: { params: Promise<{ categoriaId: string }> }
) {
    try {
        const { categoriaId } = await params;
        const hasDetails = await checkDetailColumns();

        let pratos;
        
        if (hasDetails) {
            // Query com os novos campos de detalhes
            pratos = await sql`
                SELECT 
                    id,
                    nome,
                    descricao,
                    preco_base as preco,
                    imagem_card_url as imagem,
                    permitir_personalizar,
                    pode_mostrar_na_mesa,
                    configuracao,
                    ingredientes_principais,
                    alergenios,
                    tags_dieteticas,
                    bebida_sugerida,
                    tempo_preparacao_min,
                    calorias,
                    destaque
                FROM pratos
                WHERE categoria_id = ${parseInt(categoriaId)}
                  AND (ativo = true OR ativo IS NULL)
                ORDER BY destaque DESC NULLS LAST, nome ASC
            `;
        } else {
            // Query básica sem os novos campos
            pratos = await sql`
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
        }

        const processedPratos = (pratos as unknown as PratoRow[]).map((prato) => ({
            ...prato,
            preco: Number(prato.preco),
            tempo_preparacao_min: prato.tempo_preparacao_min ? Number(prato.tempo_preparacao_min) : null,
            calorias: prato.calorias ? Number(prato.calorias) : null,
            // Garantir que campos opcionais existem
            ingredientes_principais: prato.ingredientes_principais || null,
            alergenios: prato.alergenios || null,
            tags_dieteticas: prato.tags_dieteticas || null,
            bebida_sugerida: prato.bebida_sugerida || null,
            destaque: prato.destaque || false,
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

