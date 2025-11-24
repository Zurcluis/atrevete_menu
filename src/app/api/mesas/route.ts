import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

export async function GET() {
  try {
    const mesas = await sql`
      SELECT 
        id,
        codigo,
        zona,
        tipo_mesa,
        estado,
        foto_fundo_url
      FROM mesas
      ORDER BY codigo
    `;

    return NextResponse.json({
      success: true,
      data: mesas,
      total: mesas.length
    });
  } catch (error) {
    console.error('Erro ao buscar mesas:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar mesas' },
      { status: 500 }
    );
  }
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const { codigo, zona, tipo_mesa, foto_fundo_url } = body;

    if (!codigo) {
      return NextResponse.json(
        { success: false, error: 'Código da mesa é obrigatório' },
        { status: 400 }
      );
    }

    const [mesa] = await sql`
      INSERT INTO mesas (codigo, zona, tipo_mesa, foto_fundo_url, estado)
      VALUES (${codigo}, ${zona || null}, ${tipo_mesa || null}, ${foto_fundo_url || null}, 'livre')
      RETURNING *
    `;

    return NextResponse.json({
      success: true,
      data: mesa
    });

  } catch (error) {
    console.error('Erro ao criar mesa:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao criar mesa' },
      { status: 500 }
    );
  }
}


