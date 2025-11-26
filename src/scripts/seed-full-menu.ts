import 'dotenv/config';
import { NeonDatabase } from '../lib/database';

const sql = NeonDatabase.getInstance();

async function seedMenuCompleto() {
    console.log('🌱 Iniciando seed do menu completo...\n');

    try {
        await sql`BEGIN`;

        console.log('🧹 Limpando dados antigos...');
        await sql`DELETE FROM itens_pedido_ingredientes`;
        await sql`DELETE FROM itens_pedido`;
        await sql`DELETE FROM pedidos`;
        await sql`DELETE FROM pratos`;
        await sql`DELETE FROM categorias_menu`;

        console.log('📂 Inserindo categorias...');
        const categorias = [
            { nome: 'Brunch', ordem: 1 },
            { nome: 'Entradas', ordem: 2 },
            { nome: 'Pratos', ordem: 3 },
            { nome: 'Carnes', ordem: 4 },
            { nome: 'Saladas', ordem: 5 },
            { nome: 'Cachorros', ordem: 6 },
            { nome: 'Sandes no Pão', ordem: 7 },
            { nome: 'Francesinhas', ordem: 8 },
            { nome: 'Hambúrgueres', ordem: 9 },
            { nome: 'Sobremesas', ordem: 10 },
            { nome: 'Panquecas & Waffles', ordem: 11 },
            { nome: 'Torradas & Tostas', ordem: 12 },
            { nome: 'Bowls', ordem: 13 },
            { nome: 'Extras', ordem: 14 },
            { nome: 'Cervejas & Cidras', ordem: 15 },
            { nome: 'Vinhos', ordem: 16 },
            { nome: 'Digestivos', ordem: 17 },
            { nome: 'Sangria', ordem: 18 },
        ];

        const catMap = new Map();
        for (const cat of categorias) {
            const result = await sql`
        INSERT INTO categorias_menu (nome, ordem) 
        VALUES (${cat.nome}, ${cat.ordem}) 
        RETURNING id, nome
      `;
            const res = (result as unknown as { id: number; nome: string }[])[0];
            catMap.set(res.nome, res.id);
        }

        console.log('🍽️ Inserindo pratos...\n');

        // BRUNCH
        const brunchId = catMap.get('Brunch');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
      VALUES 
      ('Menu Atreve-te a Escolher', 'Sumo natural + opção principal + panquecas + iogurte + bebida quente', 11.00, ${brunchId}, ${JSON.stringify({
            steps: [
                { id: 'step_sumo', title: 'Sumo Natural', type: 'info', description: 'Sumo de laranja natural incluído' },
                {
                    id: 'step_principal', title: 'Escolha o Prato Principal', type: 'single', required: true,
                    options: [
                        { id: 'opt_a', name: 'Opção A: Pão + Filadélfia + Ovos + Salada' },
                        { id: 'opt_b', name: 'Opção B: Torrada 3 Sabores + Panquecas' },
                        { id: 'opt_c', name: 'Opção C: Pão + Ovos Mexidos + Guacamole' },
                        { id: 'opt_d', name: 'Opção D: Pão + Bacon + Ovos Mexidos' }
                    ]
                },
                {
                    id: 'step_pao', title: 'Escolha o Pão', type: 'single', required: true,
                    condition: { stepId: 'step_principal', values: ['opt_a', 'opt_c', 'opt_d'] },
                    options: [
                        { id: 'pao_chapata', name: 'Chapata' },
                        { id: 'pao_cereais', name: 'Cereais' },
                        { id: 'pao_centeio', name: 'Centeio com amêndoa' },
                        { id: 'pao_noz', name: 'Noz' },
                        { id: 'pao_beterraba', name: 'Beterraba' }
                    ]
                },
                {
                    id: 'step_topping', title: 'Topping da Panqueca', type: 'single', required: true,
                    options: [
                        { id: 'top_mel', name: 'Mel' },
                        { id: 'top_nutella', name: 'Nutella' },
                        { id: 'top_kinder', name: 'Kinder' },
                        { id: 'top_pistachio', name: 'Pistachio' },
                        { id: 'top_amendoim', name: 'Manteiga de Amendoim' },
                        { id: 'top_lottus', name: 'Lottus' }
                    ]
                },
                {
                    id: 'step_fruta', title: 'Fruta da Panqueca', type: 'single', required: true,
                    options: [
                        { id: 'fruta_abacaxi', name: 'Abacaxi' },
                        { id: 'fruta_kiwi', name: 'Kiwi' },
                        { id: 'fruta_banana', name: 'Banana' },
                        { id: 'fruta_maca', name: 'Maçã' },
                        { id: 'fruta_morango', name: 'Morango' }
                    ]
                },
                { id: 'step_iogurte', title: 'Iogurte', type: 'info', description: 'Iogurte com muesli, mel e bagas de goji' },
                {
                    id: 'step_bebida', title: 'Bebida Quente', type: 'single', required: true,
                    options: [
                        { id: 'beb_cafe', name: 'Café' },
                        { id: 'beb_abatanado', name: 'Abatanado' },
                        { id: 'beb_cha', name: 'Chá' },
                        { id: 'beb_cevada', name: 'Cevada' },
                        { id: 'beb_leite_choc', name: 'Leite com Chocolate' },
                        { id: 'beb_meia_leite', name: 'Meia de Leite' },
                        { id: 'beb_galao', name: 'Galão' }
                    ]
                }
            ]
        })}),
      ('Menu Croissant', 'Sumo + croissant recheado + iogurte + bebida quente', 11.00, ${brunchId}, ${JSON.stringify({
            steps: [
                { id: 'step_sumo', title: 'Sumo Natural', type: 'info' },
                { id: 'step_croissant', title: 'Croissant', type: 'info', description: 'Croissant com bacon, queijo e ovos mexidos' },
                { id: 'step_iogurte', title: 'Iogurte', type: 'info' },
                {
                    id: 'step_bebida', title: 'Bebida Quente', type: 'single', required: true,
                    options: [
                        { id: 'beb_cafe', name: 'Café' },
                        { id: 'beb_cha', name: 'Chá' },
                        { id: 'beb_galao', name: 'Galão' }
                    ]
                }
            ]
        })}),
      ('Menu Infantil Brunch', 'Bebida + torrada + ovos + mini panqueca', 7.00, ${brunchId}, NULL)
    `;

        // ENTRADAS
        const entradasId = catMap.get('Entradas');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Couvert', 'Pão, manteiga, paté de atum, azeitonas', 4.00, ${entradasId}),
      ('Ovos Rotos', 'Batatas fritas, presunto, cebola frita e ovos', 7.00, ${entradasId}),
      ('Batata com Cheddar e Bacon', '', 7.00, ${entradasId}),
      ('Batata com Cheddar, Bacon e Cebola Frita', '', 8.00, ${entradasId}),
      ('Pão D''Alho', '', 4.00, ${entradasId}),
      ('Pão D''Alho com Queijo', '', 5.00, ${entradasId}),
      ('Pão D''Alho com Queijo e Bacon', '', 6.00, ${entradasId}),
      ('Camarão Panado (5 unidades)', '', 5.00, ${entradasId})
    `;

        // PRATOS
        const pratosId = catMap.get('Pratos');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Alheira no Prato', 'Alheira, arroz branco, batata frita, ovo e salada', 10.00, ${pratosId}),
      ('Panado/Bife no Prato', 'Panado ou bife de frango, arroz, batata frita e salada', 10.00, ${pratosId}),
      ('Omelete Mista', 'Ovos, queijo, fiambre, arroz, batata frita e salada', 9.00, ${pratosId})
    `;

        // CARNES
        const carnesId = catMap.get('Carnes');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Tomahawk Maturado (2 pessoas)', 'Acompanha arroz branco e batata frita - 55€/kg', 55.00, ${carnesId}),
      ('T-Bone Maturado (2 pessoas)', 'Acompanha arroz e batata frita - 55€/kg', 55.00, ${carnesId}),
      ('Bife de Vazio 250g', '', 20.00, ${carnesId}),
      ('Bife de Alcatra 250g', '', 15.00, ${carnesId})
    `;

        // SALADAS
        const saladasId = catMap.get('Saladas');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Salada de Presunto', 'Alface, presunto, tomate cherry, mozzarella, croutones, molho da casa', 8.50, ${saladasId}),
      ('Salada de Atum', 'Alface, pasta de atum, ovo cozido, mozzarella, azeitonas, croutones, molho', 8.50, ${saladasId}),
      ('Salada de Frango', 'Alface, bife de frango, tomate cherry, mozzarella, croutones, molho', 8.50, ${saladasId})
    `;

        // CACHORROS
        const cachorrosId = catMap.get('Cachorros');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Cachorro Especial', 'Pão, fiambre, queijo, chouriço, paio, salsicha, molhos especiais', 9.00, ${cachorrosId}),
      ('Cachorro Normal', 'Pão, fiambre, queijo, chouriço, paio, salsicha (sem batata)', 7.00, ${cachorrosId})
    `;

        // SANDES NO PÃO
        const sandesId = catMap.get('Sandes no Pão');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Prego no Pão', 'Pão do caco, bife de alcatra, fiambre, molhos', 5.50, ${sandesId}),
      ('Prego Atreve-te', 'Pão do caco, bife, bacon, queijo, fiambre, molhos', 7.00, ${sandesId}),
      ('Francesinha no Pão', '', 5.00, ${sandesId}),
      ('Panado no Pão', 'Pão d''água, panado de frango, alface, molhos', 5.00, ${sandesId})
    `;

        // FRANCESINHAS
        const francesinhasId = catMap.get('Francesinhas');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Francesinha Especial Atreve-te', 'Pão, fiambre, chouriço, paio, bacon, linguiça, bife, queijo, ovo, molho', 11.00, ${francesinhasId}),
      ('½ Francesinha Especial Atreve-te', '', 8.50, ${francesinhasId}),
      ('Francesinha Especial de Frango', '', 11.00, ${francesinhasId}),
      ('½ Francesinha Especial de Frango', '', 8.50, ${francesinhasId}),
      ('Francesinha Vegetariana', 'Pão, tomate, courgette, hambúrguer vegetariano, cebola, ovo, molho', 11.00, ${francesinhasId})
    `;

        // HAMBÚRGUERES
        const hamburgueresId = catMap.get('Hambúrgueres');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Hambúrguer Atreve-te', 'Pão brioche, alface, tomate, molhos, cebola frita, hambúrguer 150g, cheddar, bacon', 10.50, ${hamburgueresId}),
      ('Hambúrguer Atreve-te (2 carnes)', '', 13.00, ${hamburgueresId}),
      ('Hambúrguer Campestre', 'Pão do caco, maionese alho, cebola caramelizada, salada, hambúrguer 150g, brie, mel', 10.50, ${hamburgueresId}),
      ('Hambúrguer Campestre (2 carnes)', '', 13.00, ${hamburgueresId}),
      ('Hambúrguer Especial', 'Pão, fiambre, chouriço, paio, bacon, hambúrguer 150g, queijo, ovo, molho', 11.00, ${hamburgueresId})
    `;

        // SOBREMESAS
        const sobremesasId = catMap.get('Sobremesas');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Brownie com bola de gelado', '', 6.00, ${sobremesasId}),
      ('Cheesecake frutos vermelhos', '', 4.50, ${sobremesasId}),
      ('Cheesecake maracujá', '', 4.50, ${sobremesasId}),
      ('Petit gâteau com bola de gelado', '', 5.00, ${sobremesasId}),
      ('Mousse de chocolate', '', 4.00, ${sobremesasId}),
      ('Tábua de fruta', '', 4.00, ${sobremesasId}),
      ('2 bolas de gelado', '', 3.50, ${sobremesasId})
    `;

        // PANQUECAS & WAFFLES
        const panquecasId = catMap.get('Panquecas & Waffles');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Panqueca Clássica (mel)', '', 4.00, ${panquecasId}),
      ('Panqueca Nutella', '', 5.00, ${panquecasId}),
      ('Panqueca Kinder Bueno', '', 5.00, ${panquecasId}),
      ('Panqueca Lottus', '', 5.50, ${panquecasId}),
      ('Panqueca Pistachio', '', 6.00, ${panquecasId}),
      ('Waffle Clássica', '', 5.00, ${panquecasId}),
      ('Waffle Nutella', '', 6.00, ${panquecasId}),
      ('Waffle Kinder Bueno', '', 6.00, ${panquecasId}),
      ('Waffle Lottus', '', 6.50, ${panquecasId}),
      ('Waffle Pistachio', '', 7.00, ${panquecasId})
    `;

        // TORRADAS & TOSTAS
        const torradasId = catMap.get('Torradas & Tostas');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Torrada 3 Sabores', '', 3.25, ${torradasId}),
      ('½ Torrada 3 Sabores', '', 2.25, ${torradasId}),
      ('Pão de forma', '', 1.60, ${torradasId}),
      ('½ Pão de forma', '', 1.00, ${torradasId}),
      ('Torrada Especial', '', 2.70, ${torradasId}),
      ('½ Torrada Especial', '', 1.70, ${torradasId}),
      ('Tosta Mista', '', 2.70, ${torradasId}),
      ('Tosta Mista Especial', '', 5.00, ${torradasId}),
      ('Tosta Americana', '', 6.00, ${torradasId}),
      ('Tosta de Atum', '', 6.00, ${torradasId}),
      ('Tosta Philadelphia', '', 7.50, ${torradasId}),
      ('Tosta de Abacate', '', 7.50, ${torradasId}),
      ('Tosta de Bacon', '', 7.50, ${torradasId})
    `;

        // BOWLS
        const bowlsId = catMap.get('Bowls');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Papas de aveia com topping, muesli e fruta', '', 5.00, ${bowlsId}),
      ('Iogurte natural com topping, muesli e fruta', '', 5.00, ${bowlsId}),
      ('Iogurte pequeno (granola, mel, goji)', '', 3.50, ${bowlsId})
    `;

        // EXTRAS
        const extrasId = catMap.get('Extras');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Arroz', '', 3.50, ${extrasId}),
      ('Salada', '', 3.50, ${extrasId}),
      ('Bola de gelado (extra)', '', 1.00, ${extrasId}),
      ('Dose de batata', '', 3.50, ${extrasId}),
      ('½ dose de batata', '', 2.00, ${extrasId}),
      ('Ovo frito', '', 1.00, ${extrasId}),
      ('Ovos mexidos (extra brunch)', '', 2.50, ${extrasId}),
      ('Bacon (extra brunch)', '', 2.50, ${extrasId})
    `;

        // CERVEJAS & CIDRAS
        const cervejasId = catMap.get('Cervejas & Cidras');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Caneca Fino', '', 3.00, ${cervejasId}),
      ('Caneca Panache', '', 3.00, ${cervejasId}),
      ('Tango', '', 1.50, ${cervejasId}),
      ('Super Bock 0,33L', '', 1.40, ${cervejasId}),
      ('Super Bock Mini', '', 1.10, ${cervejasId}),
      ('Super Bock Stout', '', 1.60, ${cervejasId}),
      ('Super Bock 1927', '', 3.50, ${cervejasId}),
      ('Super Bock sem álcool', '', 1.60, ${cervejasId}),
      ('Sagres 0,33L', '', 1.50, ${cervejasId}),
      ('Sagres Mini', '', 1.20, ${cervejasId}),
      ('3 Monts 0,33L', '', 4.00, ${cervejasId}),
      ('3 Monts 0,75L', '', 10.00, ${cervejasId}),
      ('Gulden Draak Brewmaster', '', 16.50, ${cervejasId}),
      ('Gulden Draak 0,33L', '', 5.50, ${cervejasId}),
      ('Gulden Draak 0,75L', '', 13.50, ${cervejasId}),
      ('Chimay Reserva 0,33L', '', 5.50, ${cervejasId}),
      ('Chimay Reserva 0,75L', '', 13.50, ${cervejasId}),
      ('Erdinger 0,5L', '', 4.50, ${cervejasId}),
      ('Kwak 0,33L', '', 5.50, ${cervejasId}),
      ('Kwak 0,75L', '', 13.00, ${cervejasId}),
      ('Heineken', '', 1.50, ${cervejasId}),
      ('Somersby', '', 2.50, ${cervejasId}),
      ('La Trappe 0,33L', '', 5.00, ${cervejasId})
    `;

        // VINHOS
        const vinhosId = catMap.get('Vinhos');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Porto Tinto (copo)', '', 1.50, ${vinhosId}),
      ('Porto Branco (copo)', '', 1.50, ${vinhosId}),
      ('Piano Maduro Branco 0,75L', '', 9.00, ${vinhosId}),
      ('Piano Maduro Tinto 0,75L', '', 9.00, ${vinhosId}),
      ('Quinta Amares Verde Branco 0,75L', '', 8.00, ${vinhosId}),
      ('Barão do Vilar 0,75L', '', 14.00, ${vinhosId})
    `;

        // DIGESTIVOS
        const digestivosId = catMap.get('Digestivos');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Gin Gordon''s', '', 7.00, ${digestivosId}),
      ('Whisky Bushmills', '', 3.00, ${digestivosId}),
      ('Whisky Jameson', '', 3.00, ${digestivosId}),
      ('Gin Bulldog', '', 9.00, ${digestivosId}),
      ('Gin Tanqueray', '', 8.00, ${digestivosId}),
      ('Gin Beefeater', '', 10.00, ${digestivosId}),
      ('Martini', '', 1.30, ${digestivosId}),
      ('Licor Beirão', '', 2.50, ${digestivosId}),
      ('Macieira', '', 3.00, ${digestivosId}),
      ('Martini com cerveja', '', 1.70, ${digestivosId}),
      ('Ricard', '', 2.00, ${digestivosId}),
      ('Aldeia Velha', '', 1.50, ${digestivosId}),
      ('Alhambra 0,33L', '', 3.00, ${digestivosId}),
      ('Amêndoa amarga', '', 2.00, ${digestivosId}),
      ('Favaios', '', 1.30, ${digestivosId}),
      ('Favaios com cerveja', '', 1.70, ${digestivosId})
    `;

        // SANGRIA
        const sangriaId = catMap.get('Sangria');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id)
      VALUES 
      ('Sangria Frutos Vermelhos (jarro)', '', 19.00, ${sangriaId}),
      ('Sangria Maçã Verde (jarro)', '', 19.00, ${sangriaId}),
      ('Sangria Maracujá (jarro)', '', 19.00, ${sangriaId})
    `;

        await sql`COMMIT`;
        console.log('\n✅ Seed do menu completo finalizado com sucesso!');
        console.log('📊 Total de categorias: 18');
        console.log('📊 Total de pratos: ~120');

    } catch (error) {
        await sql`ROLLBACK`;
        console.error('\n❌ Erro ao fazer seed:', error);
        process.exit(1);
    }
}

seedMenuCompleto();
