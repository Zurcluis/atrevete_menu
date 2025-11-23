#!/usr/bin/env node
import 'dotenv/config';
import { NeonDatabase } from '../lib/database';

// Brunch menu configuration structure
const brunchConfigs = {
    'MENU ATREVE-TE A ESCOLHER': {
        price: 11.00,
        steps: [
            {
                step: 1,
                title: 'Sumo de Laranja Natural',
                type: 'included',
                description: 'Incluído no menu'
            },
            {
                step: 2,
                title: 'Escolher 1 opção principal',
                type: 'choice',
                required: true,
                options: [
                    {
                        id: 'A',
                        name: 'Opção A',
                        description: 'Pão à escolha + Filadélfia + Ovos Mexidos + Alface + Tomate Cherry',
                        details: 'Combinação clássica de brunch, com ovos mexidos cremosos, queijo creme e legumes frescos',
                        requiresPaoChoice: true
                    },
                    {
                        id: 'B',
                        name: 'Opção B',
                        description: 'Torrada 3 Sabores + Panquecas + Pão à Escolha',
                        details: 'Torrada 3 Sabores inclui: mel, Nutella, compota de abóbora, compota de frutos vermelhos',
                        requiresPaoChoice: true
                    },
                    {
                        id: 'C',
                        name: 'Opção C',
                        description: 'Pão à escolha + Ovos Mexidos + Guacamole',
                        details: 'Brunch leve, com guacamole fresco e ovos macios',
                        requiresPaoChoice: true
                    },
                    {
                        id: 'D',
                        name: 'Opção D',
                        description: 'Pão à escolha + Bacon + Ovos Mexidos',
                        details: 'Clássico americano com bacon crocante e ovos mexidos',
                        requiresPaoChoice: true
                    }
                ]
            },
            {
                step: 3,
                title: 'Panquecas',
                type: 'customization',
                required: true,
                description: 'Escolher topping e fruta para as panquecas',
                selections: [
                    {
                        name: 'topping',
                        title: 'Escolher 1 topping',
                        required: true,
                        options: ['Mel', 'Nutella', 'Kinder', 'Pistachio', 'Manteiga de amendoim', 'Lottus', 'Compota de frutos vermelhos', 'Compota de abóbora']
                    },
                    {
                        name: 'fruta',
                        title: 'Escolher 1 fruta',
                        required: true,
                        options: ['Abacaxi', 'Kiwi', 'Banana', 'Maçã', 'Morango']
                    }
                ]
            },
            {
                step: 4,
                title: 'Iogurte com muesli, mel e bagas de goji',
                type: 'included',
                description: 'Incluído no menu'
            },
            {
                step: 5,
                title: 'Bebida quente',
                type: 'choice',
                required: true,
                description: 'Escolher 1 bebida',
                options: ['Café', 'Abatanado', 'Chá', 'Cevada', 'Leite com chocolate', 'Meia de leite', 'Galão']
            }
        ],
        choices: {
            paes: ['Chapata', 'Cereais', 'Centeio com amêndoa', 'Noz', 'Beterraba'],
            toppings: ['Mel', 'Nutella', 'Kinder', 'Pistachio', 'Manteiga de amendoim', 'Lottus', 'Compota de frutos vermelhos', 'Compota de abóbora'],
            frutas: ['Abacaxi', 'Kiwi', 'Banana', 'Maçã', 'Morango'],
            bebidasQuentes: ['Café', 'Abatanado', 'Chá', 'Cevada', 'Leite com chocolate', 'Meia de leite', 'Galão']
        }
    },
    'MENU CROISSANT': {
        price: 11.00,
        steps: [
            {
                step: 1,
                title: 'Sumo natural',
                type: 'included',
                description: 'Incluído no menu'
            },
            {
                step: 2,
                title: 'Croissant folhado',
                type: 'included',
                description: 'Croissant folhado com bacon, queijo e ovos mexidos'
            },
            {
                step: 3,
                title: 'Iogurte com muesli, mel e bagas de goji',
                type: 'included',
                description: 'Incluído no menu'
            },
            {
                step: 4,
                title: 'Bebida quente',
                type: 'choice',
                required: true,
                description: 'Escolher 1 bebida',
                options: ['Café', 'Abatanado', 'Chá', 'Cevada', 'Leite com chocolate', 'Meia de leite', 'Galão']
            }
        ]
    },
    'MENU INFANTIL BRUNCH': {
        price: 7.00,
        steps: [
            {
                step: 1,
                title: 'Bebida',
                type: 'choice',
                required: true,
                description: 'Escolher 1 bebida',
                options: ['Leite achocolatado', 'Sumo natural', 'Copo de leite']
            },
            {
                step: 2,
                title: 'Torrada',
                type: 'customization',
                required: true,
                description: 'Pão à escolha',
                selections: [
                    {
                        name: 'pao',
                        title: 'Escolher 1 pão',
                        required: true,
                        options: ['Chapata', 'Cereais', 'Centeio com amêndoa', 'Noz', 'Beterraba']
                    }
                ]
            },
            {
                step: 3,
                title: 'Ovos mexidos',
                type: 'included',
                description: 'Incluído no menu'
            },
            {
                step: 4,
                title: 'Mini panqueca',
                type: 'customization',
                required: true,
                description: 'Topping à escolha',
                selections: [
                    {
                        name: 'topping',
                        title: 'Escolher 1 topping',
                        required: true,
                        options: ['Mel', 'Nutella', 'Kinder', 'Pistachio', 'Manteiga de amendoim', 'Lottus']
                    }
                ]
            }
        ]
    }
};

async function updateBrunchConfigurations() {
    try {
        const sql = NeonDatabase.getInstance();

        console.log('🥞 Updating Brunch menu configurations...\n');

        for (const [menuName, config] of Object.entries(brunchConfigs)) {
            console.log(`   Updating: ${menuName}`);

            const result = await sql`
        UPDATE pratos
        SET configuracao = ${JSON.stringify(config)}
        WHERE nome = ${menuName}
        AND categoria_id IN (SELECT id FROM categorias_menu WHERE nome = 'Menus Brunch')
        RETURNING id, nome
      `;

            if (result.length > 0) {
                console.log(`   ✓ Updated configuration for "${result[0].nome}" (ID: ${result[0].id})`);
            } else {
                console.log(`   ⚠️  Menu "${menuName}" not found`);
            }
        }

        console.log('\n✅ Brunch menu configurations updated!');

        // Verify
        console.log('\n📋 Verification:');
        const menus = await sql`
      SELECT nome, configuracao
      FROM pratos
      WHERE categoria_id IN (SELECT id FROM categorias_menu WHERE nome = 'Menus Brunch')
      AND configuracao IS NOT NULL
    `;

        menus.forEach((menu: any) => {
            const config = menu.configuracao;
            const stepCount = config.steps ? config.steps.length : 0;
            console.log(`   ${menu.nome}: ${stepCount} steps configured`);
        });

    } catch (error) {
        console.error('❌ Error updating configurations:', error);
        process.exit(1);
    }
}

updateBrunchConfigurations();
