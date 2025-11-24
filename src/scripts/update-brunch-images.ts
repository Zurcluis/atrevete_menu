import 'dotenv/config';
import { NeonDatabase } from '../lib/database';

const sql = NeonDatabase.getInstance();

async function updateImages() {
    console.log('🖼️ Atualizando imagens dos menus brunch...');

    try {
        await sql`
      UPDATE pratos 
      SET imagem_card_url = '/menus/atrevete_a_escolher/completo.png' 
      WHERE nome = 'Menu Atreve-te a Escolher'
    `;

        await sql`
      UPDATE pratos 
      SET imagem_card_url = '/menus/menu_croissant.png' 
      WHERE nome = 'Menu Croissant'
    `;

        console.log('✅ Imagens atualizadas com sucesso!');
    } catch (error) {
        console.error('❌ Erro:', error);
        process.exit(1);
    }
}

updateImages();
