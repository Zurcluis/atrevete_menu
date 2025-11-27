import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

interface PratoUpdateRow {
    id: number;
    nome: string;
}

export async function PATCH(
    request: Request,
    { params }: { params: Promise<{ id: string }> }
) {
    try {
        const { id } = await params;
        const pratoId = parseInt(id);
        const body = await request.json();

        // Verificar se há algo para atualizar
        const hasUpdates = body.nome !== undefined || 
                          body.descricao !== undefined || 
                          body.preco !== undefined || 
                          body.categoria_id !== undefined || 
                          body.imagem !== undefined;

        if (!hasUpdates) {
            return NextResponse.json({
                success: true,
                message: 'Nenhuma alteração necessária'
            });
        }

        // Buscar prato atual para merge dos dados
        const currentPrato = await sql`
            SELECT id, nome, descricao, preco_base, categoria_id, imagem_card_url
            FROM pratos WHERE id = ${pratoId}
        `;

        if (!currentPrato || (currentPrato as unknown[]).length === 0) {
            return NextResponse.json(
                { success: false, error: 'Prato não encontrado' },
                { status: 404 }
            );
        }

        // Usar valores do body ou manter os atuais
        const current = (currentPrato as unknown as { nome: string; descricao: string; preco_base: number; categoria_id: number; imagem_card_url: string }[])[0];
        const nome = body.nome !== undefined ? body.nome : current.nome;
        const descricao = body.descricao !== undefined ? body.descricao : current.descricao;
        const preco = body.preco !== undefined ? body.preco : current.preco_base;
        const categoriaId = body.categoria_id !== undefined ? body.categoria_id : current.categoria_id;
        const imagem = body.imagem !== undefined ? body.imagem : current.imagem_card_url;

        // Atualizar com tagged template literal
        const result = await sql`
            UPDATE pratos 
            SET nome = ${nome},
                descricao = ${descricao},
                preco_base = ${preco},
                categoria_id = ${categoriaId},
                imagem_card_url = ${imagem},
                updated_at = NOW()
            WHERE id = ${pratoId}
            RETURNING id, nome
        `;

        const resultArray = result as unknown as PratoUpdateRow[];

        if (!resultArray || resultArray.length === 0) {
            return NextResponse.json(
                { success: false, error: 'Prato não encontrado' },
                { status: 404 }
            );
        }

        return NextResponse.json({
            success: true,
            data: resultArray[0]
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
        const pratoId = parseInt(id);

        // Primeiro tenta eliminar fisicamente
        try {
            await sql`DELETE FROM pratos WHERE id = ${pratoId}`;
            return NextResponse.json({
                success: true,
                message: 'Prato eliminado permanentemente'
            });
        } catch (deleteError: unknown) {
            // Se falhar por causa de foreign key, faz soft delete
            const error = deleteError as { code?: string };
            if (error.code === '23503') {
                // Foreign key violation - fazer soft delete
                await sql`UPDATE pratos SET ativo = false, updated_at = NOW() WHERE id = ${pratoId}`;
                return NextResponse.json({
                    success: true,
                    message: 'Prato desativado (tem pedidos associados)'
                });
            }
            throw deleteError;
        }
    } catch (error) {
        console.error('Erro ao eliminar prato:', error);
        return NextResponse.json(
            { success: false, error: 'Erro ao eliminar prato' },
            { status: 500 }
        );
    }
}
