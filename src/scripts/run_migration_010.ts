import 'dotenv/config';
import { up } from '../migrations/010_add_prato_ativo';

async function main() {
    try {
        console.log('🚀 Iniciando migração 010...');
        await up();
        console.log('✨ Migração 010 concluída com sucesso!');
        process.exit(0);
    } catch (error) {
        console.error('❌ Erro na migração:', error);
        process.exit(1);
    }
}

main();

