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
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const hasDetails = await checkDetailColumns();

        let result;
        
        if (hasDetails) {
            result = await sql`
                SELECT 
                    id,
                    nome,
                    descricao,
                    preco_base as preco,
                    imagem_card_url as imagem,
                    configuracao,
                    ingredientes_principais,
                    alergenios,
                    tags_dieteticas,
                    bebida_sugerida,
                    tempo_preparacao_min,
                    calorias,
                    destaque
                FROM pratos
                WHERE id = ${parseInt(id)}
            `;
        } else {
            result = await sql`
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
        }
        
        const prato = (result as unknown as PratoRow[])[0];

        if (!prato) {
            return NextResponse.json(
                { success: false, error: 'Prato não encontrado' },
                { status: 404 }
            );
        }

        const data = {
            ...prato,
            preco: Number(prato.preco),
            tempo_preparacao_min: prato.tempo_preparacao_min ? Number(prato.tempo_preparacao_min) : null,
            calorias: prato.calorias ? Number(prato.calorias) : null,
            ingredientes_principais: prato.ingredientes_principais || null,
            alergenios: prato.alergenios || null,
            tags_dieteticas: prato.tags_dieteticas || null,
            bebida_sugerida: prato.bebida_sugerida || null,
            destaque: prato.destaque || false,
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
