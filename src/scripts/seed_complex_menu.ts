import 'dotenv/config';
import { NeonDatabase } from '../lib/database';

const sql = NeonDatabase.getInstance();

async function seed() {
    console.log('🌱 Iniciando seed do menu complexo...');

    try {
        await sql`BEGIN`;

        // 1. Limpar dados existentes (opcional, mas bom para garantir estado limpo)
        console.log('🧹 Limpando dados antigos...');
        await sql`DELETE FROM itens_pedido_ingredientes`;
        await sql`DELETE FROM itens_pedido`;
        await sql`DELETE FROM pedidos`;
        await sql`DELETE FROM pratos`;
        await sql`DELETE FROM categorias_menu`;

        // 2. Inserir Categorias
        console.log('📂 Inserindo categorias...');
        const categorias = [
            { nome: 'Brunch', ordem: 1 },
            { nome: 'Entradas', ordem: 2 },
            { nome: 'Carnes', ordem: 3 },
            { nome: 'Francesinhas', ordem: 4 },
            { nome: 'Cachorros', ordem: 5 },
            { nome: 'Hambúrgueres', ordem: 6 },
            { nome: 'Sandes no Pão', ordem: 7 },
            { nome: 'Pratos', ordem: 8 },
            { nome: 'Saladas', ordem: 9 },
            { nome: 'Sobremesas', ordem: 10 },
            { nome: 'Extras', ordem: 11 },
            { nome: 'Bebidas', ordem: 12 }, // Vinhos, Sangria, etc. agrupados ou separados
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

        // 3. Inserir Pratos com Configuração Complexa

        // --- BRUNCH ---
        const brunchId = catMap.get('Brunch');

        // Menu Atreve-te a Escolher
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao, imagem_card_url)
      VALUES (
        'Menu Atreve-te a Escolher',
        'O nosso menu completo de brunch com várias etapas deliciosas.',
        11.00,
        ${brunchId},
        ${JSON.stringify({
            steps: [
                {
                    id: 'step_sumo',
                    title: 'Sumo Natural',
                    type: 'single',
                    required: true,
                    options: [
                        { id: 'sumo_laranja', name: 'Sumo de Laranja Natural', description: 'Incluído no menu' }
                    ]
                },
                {
                    id: 'step_principal',
                    title: 'Escolha o Prato Principal',
                    type: 'single',
                    required: true,
                    options: [
                        {
                            id: 'opt_a',
                            name: 'Opção A: Pão + Filadélfia + Ovos + Salada',
                            description: 'Pão à escolha, Filadélfia, ovos mexidos, alface e tomate cherry'
                        },
                        {
                            id: 'opt_b',
                            name: 'Opção B: Torrada 3 Sabores',
                            description: 'Torrada com 3 toppings'
                        },
                        {
                            id: 'opt_c',
                            name: 'Opção C: Pão + Ovos Mexidos + Guacamole',
                            description: 'Pão à escolha, ovos mexidos e guacamole'
                        },
                        {
                            id: 'opt_d',
                            name: 'Opção D: Pão + Bacon + Ovos Mexidos',
                            description: 'Pão à escolha, bacon e ovos mexidos'
                        }
                    ]
                },
                {
                    id: 'step_pao',
                    title: 'Escolha o Pão',
                    type: 'single',
                    required: true,
                    condition: { stepId: 'step_principal', values: ['opt_a', 'opt_b', 'opt_c', 'opt_d'] },
                    options: [
                        { id: 'pao_chapata', name: 'Chapata' },
                        { id: 'pao_cereais', name: 'Cereais' },
                        { id: 'pao_centeio', name: 'Centeio com amêndoa' },
                        { id: 'pao_noz', name: 'Noz' },
                        { id: 'pao_beterraba', name: 'Beterraba' }
                    ]
                },
                {
                    id: 'step_panqueca_topping',
                    title: 'Topping da Panqueca',
                    type: 'single',
                    required: true,
                    options: [
                        { id: 'top_mel', name: 'Mel' },
                        { id: 'top_nutella', name: 'Nutella' },
                        { id: 'top_kinder', name: 'Kinder' },
                        { id: 'top_pistachio', name: 'Pistachio' },
                        { id: 'top_amendoim', name: 'Manteiga de Amendoim' },
                        { id: 'top_lottus', name: 'Lottus' },
                        { id: 'top_frutos', name: 'Compota Frutos Vermelhos' },
                        { id: 'top_abobora', name: 'Compota Abóbora' }
                    ]
                },
                {
                    id: 'step_panqueca_fruta',
                    title: 'Fruta da Panqueca',
                    type: 'single',
                    required: true,
                    options: [
                        { id: 'fruta_abacaxi', name: 'Abacaxi' },
                        { id: 'fruta_kiwi', name: 'Kiwi' },
                        { id: 'fruta_banana', name: 'Banana' },
                        { id: 'fruta_maca', name: 'Maçã' },
                        { id: 'fruta_morango', name: 'Morango' }
                    ]
                },
                {
                    id: 'step_iogurte',
                    title: 'Iogurte',
                    type: 'single',
                    required: true,
                    options: [
                        { id: 'iogurte_muesli', name: 'Iogurte com Muesli', description: 'Com mel e bagas de goji' }
                    ]
                },
                {
                    id: 'step_bebida',
                    title: 'Bebida Quente',
                    type: 'single',
                    required: true,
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
        })},
        '/menus/atrevete_a_escolher/completo.jpg'
      )
    `;

        // Menu Croissant
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao, imagem_card_url)
      VALUES (
        'Menu Croissant',
        'Croissant recheado e acompanhamentos.',
        11.00,
        ${brunchId},
        ${JSON.stringify({
            steps: [
                { id: 'step_sumo', title: 'Sumo Natural', type: 'info', description: 'Sumo de laranja natural incluído' },
                { id: 'step_croissant', title: 'Prato Principal', type: 'info', description: 'Croissant com bacon, queijo e ovos mexidos' },
                { id: 'step_iogurte', title: 'Iogurte', type: 'info', description: 'Iogurte com muesli, mel e goji incluído' },
                {
                    id: 'step_bebida',
                    title: 'Bebida Quente',
                    type: 'single',
                    required: true,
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
        })},
        '/menus/menu_croissant.png'
      )
    `;

        // Menu Infantil Brunch
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao, imagem_card_url)
      VALUES (
        'Menu Infantil Brunch',
        'Para os mais pequenos.',
        7.00,
        ${brunchId},
        ${JSON.stringify({
            steps: [
                {
                    id: 'step_bebida_infantil',
                    title: 'Bebida',
                    type: 'single',
                    required: true,
                    options: [
                        { id: 'beb_leite_choc', name: 'Leite Achocolatado' },
                        { id: 'beb_sumo', name: 'Sumo de Laranja Natural' },
                        { id: 'beb_leite', name: 'Copo de Leite' }
                    ]
                },
                {
                    id: 'step_pao',
                    title: 'Pão (para torrada)',
                    type: 'single',
                    required: true,
                    options: [
                        { id: 'pao_chapata', name: 'Chapata' },
                        { id: 'pao_cereais', name: 'Cereais' },
                        { id: 'pao_centeio', name: 'Centeio' }
                    ]
                },
                { id: 'step_ovos', title: 'Ovos', type: 'info', description: 'Ovos mexidos incluídos' },
                {
                    id: 'step_topping',
                    title: 'Topping da Mini Panqueca',
                    type: 'single',
                    required: true,
                    options: [
                        { id: 'top_mel', name: 'Mel' },
                        { id: 'top_nutella', name: 'Nutella' },
                        { id: 'top_kinder', name: 'Kinder' }
                    ]
                }
            ]
        })},
        '/menus/atrevete_a_escolher/inicio.png'
      )
    `;

        // --- CARNES ---
        const carnesId = catMap.get('Carnes');
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
      VALUES 
      ('Tomahawk Maturado (2 pax)', 'Acompanha arroz e batata frita.', 55.00, ${carnesId}, NULL),
      ('T-Bone Maturado (2 pax)', 'Acompanha arroz e batata frita.', 55.00, ${carnesId}, NULL),
      ('Bife do Vazio (250g)', 'Grelhado no ponto.', 20.00, ${carnesId}, NULL),
      ('Bife de Alcatra (250g)', 'Suculento e saboroso.', 15.00, ${carnesId}, NULL)
    `;

        // --- ENTRADAS ---
        const entradasId = catMap.get('Entradas');
        await sql`
        INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
        VALUES
        ('Pão de Alho', 'Pão torrado com manteiga de alho e ervas.', 3.50, ${entradasId}, NULL),
        ('Tábua de Queijos', 'Seleção de queijos nacionais.', 12.00, ${entradasId}, NULL),
        ('Azeitonas Marinadas', 'Azeitonas com ervas e azeite.', 2.00, ${entradasId}, NULL)
        `;

        // --- FRANCESINHAS ---
        const francesinhasId = catMap.get('Francesinhas');
        await sql`
        INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
        VALUES
        ('Francesinha Especial', 'Com ovo e batata frita.', 14.00, ${francesinhasId}, NULL),
        ('Francesinha Normal', 'Sem batata.', 12.00, ${francesinhasId}, NULL)
        `;

        // --- CACHORROS ---
        const cachorrosId = catMap.get('Cachorros');
        await sql`
        INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
        VALUES
        ('Cachorro Especial', 'Com molho especial e batata palha.', 8.50, ${cachorrosId}, NULL),
        ('Cachorro Simples', 'Salsicha, queijo e molho.', 6.00, ${cachorrosId}, NULL)
        `;

        // --- SANDES NO PÃO ---
        const sandesId = catMap.get('Sandes no Pão');
        await sql`
        INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
        VALUES
        ('Sandes de Presunto', 'Presunto serrano em pão rústico.', 5.50, ${sandesId}, NULL),
        ('Sandes de Queijo', 'Queijo da serra.', 4.50, ${sandesId}, NULL),
        ('Tosta Mista', 'Clássica tosta de queijo e fiambre.', 4.00, ${sandesId}, NULL)
        `;

        // --- PRATOS ---
        const pratosId = catMap.get('Pratos');
        await sql`
        INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
        VALUES
        ('Bitoque', 'Bife com ovo, arroz e batata frita.', 12.50, ${pratosId}, NULL),
        ('Alheira de Mirandela', 'Com ovo estrelado e grelos.', 11.00, ${pratosId}, NULL)
        `;

        // --- SALADAS ---
        const saladasId = catMap.get('Saladas');
        await sql`
        INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
        VALUES
        ('Salada César', 'Frango, croutons, parmesão e molho César.', 9.50, ${saladasId}, NULL),
        ('Salada de Atum', 'Atum, feijão frade e ovo cozido.', 8.50, ${saladasId}, NULL)
        `;

        // --- SOBREMESAS ---
        const sobremesasId = catMap.get('Sobremesas');
        await sql`
        INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
        VALUES
        ('Cheesecake de Frutos Vermelhos', 'Caseiro e delicioso.', 4.50, ${sobremesasId}, NULL),
        ('Mousse de Chocolate', 'Receita da avó.', 3.50, ${sobremesasId}, NULL),
        ('Petit Gâteau', 'Com bola de gelado.', 5.50, ${sobremesasId}, NULL)
        `;

        // --- EXTRAS ---
        const extrasId = catMap.get('Extras');
        await sql`
        INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
        VALUES
        ('Dose de Batata Frita', 'Batatas caseiras.', 3.00, ${extrasId}, NULL),
        ('Ovo Estrelado', 'Ovo extra.', 1.00, ${extrasId}, NULL),
        ('Arroz', 'Dose de arroz branco.', 2.50, ${extrasId}, NULL)
        `;

        // --- BEBIDAS ---
        const bebidasId = catMap.get('Bebidas');
        await sql`
        INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
        VALUES
        ('Coca-Cola', 'Lata 33cl.', 2.00, ${bebidasId}, NULL),
        ('Água 50cl', 'Garrafa.', 1.50, ${bebidasId}, NULL),
        ('Vinho Verde (Copo)', 'Da casa.', 3.50, ${bebidasId}, NULL),
        ('Sangria Tinta (Jarro)', '1L de sangria fresca.', 14.00, ${bebidasId}, NULL)
        `;

        // --- HAMBÚRGUERES ---
        const burguerId = catMap.get('Hambúrgueres');

        // Hambúrguer Atreve-te
        await sql`
      INSERT INTO pratos (nome, descricao, preco_base, categoria_id, configuracao)
      VALUES (
        'Hambúrguer Atreve-te',
        'O nosso especial.',
        10.50,
        ${burguerId},
        ${JSON.stringify({
            steps: [
                {
                    id: 'step_carne',
                    title: 'Quantidade de Carne',
                    type: 'single',
                    required: true,
                    options: [
                        { id: 'carne_1', name: '1 Carne', price_extra: 0 },
                        { id: 'carne_2', name: '2 Carnes', price_extra: 2.50 }
                    ]
                }
            ]
        })}
      )
    `;

        console.log('✅ Seed concluído com sucesso!');
        await sql`COMMIT`;
    } catch (error) {
        await sql`ROLLBACK`;
        console.error('❌ Erro no seed:', error);
        process.exit(1);
    }
}

seed();
