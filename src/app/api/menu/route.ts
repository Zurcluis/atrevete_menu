import { NextResponse } from 'next/server';
import { NeonDatabase } from '@/lib/database';

const sql = NeonDatabase.getInstance();

export async function GET() {
  try {
    const categorias = await sql`
      SELECT 
        c.id,
        c.nome,
        c.ordem,
        COUNT(p.id) as total_pratos
      FROM categorias_menu c
      LEFT JOIN pratos p ON p.categoria_id = c.id
      GROUP BY c.id, c.nome, c.ordem
      ORDER BY c.ordem
    `;

    return NextResponse.json({
      success: true,
      data: categorias,
      total: categorias.length
    });
  } catch (error) {
    console.error('Erro ao buscar categorias:', error);
    return NextResponse.json(
      { success: false, error: 'Erro ao buscar menu' },
      { status: 500 }
    );
  }
}


