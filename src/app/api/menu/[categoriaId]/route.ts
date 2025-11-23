import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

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
        pode_mostrar_na_mesa
      FROM pratos
      WHERE categoria_id = ${parseInt(categoriaId)}
      ORDER BY nome
    `;

    return NextResponse.json({
      success: true,
      data: pratos,
      total: pratos.length
    });
  } catch (error) {
    console.error('Erro ao buscar pratos:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar pratos' },
      { status: 500 }
    );
  }
}

