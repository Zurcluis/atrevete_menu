import { create } from 'zustand';
import { AppState, Category, Dish, Ingredient, Order, Table, OrderItem } from '../types';

// --- MOCK DATA ---
const MOCK_CATEGORIES: Category[] = [
    { id: 'cat_brunch', nome: 'Brunch', ordem: 1 },
    { id: 'cat_tostas', nome: 'Tostas', ordem: 2 },
    { id: 'cat_bowls', nome: 'Bowls', ordem: 3 },
    { id: 'cat_panquecas', nome: 'Panquecas', ordem: 4 },
    { id: 'cat_bebidas', nome: 'Bebidas', ordem: 5 },
    { id: 'cat_sobremesas', nome: 'Sobremesas', ordem: 6 },
];

const MOCK_DISHES: Dish[] = [
    // Menus de Brunch
    {
        id: 'menu_atrevete',
        nome: 'Menu Atreve-te a Escolher',
        descricao: 'Sumo de laranja natural + Escolha (Pão com bacon e ovos / Panquecas / Iogurte com muesli) + Bebida quente',
        precoBase: 11.0,
        categoriaId: 'cat_brunch',
        permitirPersonalizar: true,
        podeMostrarNaMesa: true,
        imagemCardUrl: '/menus/atrevete_a_escolher/completo.png',
        imagemPratoUrl: '/images/menu-atrevete-plate.png',
    },
    {
        id: 'menu_croissant',
        nome: 'Menu Croissant',
        descricao: 'Sumo de laranja + Croissant folhado com bacon, queijo e ovos mexidos + Iogurte com muesli + Bebida quente',
        precoBase: 11.0,
        categoriaId: 'cat_brunch',
        permitirPersonalizar: false,
        podeMostrarNaMesa: true,
        imagemCardUrl: '/images/menu-croissant.jpg',
        imagemPratoUrl: '/images/menu-croissant-plate.png',
    },
    {
        id: 'menu_infantil',
        nome: 'Menu Infantil (até 12 anos)',
        descricao: 'Leite achocolatado ou sumo + Torrada (pão à escolha) + Ovos mexidos + Mini panqueca (topping à escolha)',
        precoBase: 7.0,
        categoriaId: 'cat_brunch',
        permitirPersonalizar: false,
        podeMostrarNaMesa: true,
        imagemCardUrl: '/images/menu-infantil.jpg',
        imagemPratoUrl: '/images/menu-infantil.png',
    },
    // Tostas
    {
        id: 'tosta_abacate',
        nome: 'Tosta de Abacate e Ovo',
        descricao: 'Pão à escolha, abacate esmagado, ovo escalfado e sementes.',
        precoBase: 8.5,
        categoriaId: 'cat_tostas',
        permitirPersonalizar: true,
        podeMostrarNaMesa: true,
        imagemCardUrl: '/images/tosta-abacate.jpg',
        imagemPratoUrl: '/images/tosta-abacate-plate.png',
    },
    // Panquecas
    {
        id: 'panquecas_frutos',
        nome: 'Panquecas',
        descricao: 'Panquecas fofas com topping e fruta à escolha.',
        precoBase: 7.0,
        categoriaId: 'cat_panquecas',
        permitirPersonalizar: true,
        podeMostrarNaMesa: true,
        imagemCardUrl: '/images/panquecas.jpg',
        imagemPratoUrl: '/images/panquecas-plate.png',
    },
    // Bowls
    {
        id: 'bowl_iogurte',
        nome: 'Iogurte com Muesli',
        descricao: 'Iogurte grego, muesli, mel e bagas de goji.',
        precoBase: 6.5,
        categoriaId: 'cat_bowls',
        permitirPersonalizar: true,
        podeMostrarNaMesa: true,
        imagemCardUrl: '/images/bowl-iog.jpg',
    },
];

const MOCK_TABLES: Table[] = [
    { id: 'mesa_1', codigo: 'MESA 1', zona: 'janela', tipoMesa: '4 lugares', fotoFundoUrl: '/images/mesa1-bg.jpg', estado: 'livre' },
    { id: 'mesa_2', codigo: 'MESA 2', zona: 'centro', tipoMesa: '2 lugares', fotoFundoUrl: '/images/mesa2-bg.jpg', estado: 'livre' },
    { id: 'mesa_3', codigo: 'MESA 3', zona: 'varanda', tipoMesa: '4 lugares', fotoFundoUrl: '/images/mesa3-bg.jpg', estado: 'livre' },
];

const MOCK_INGREDIENTS: Ingredient[] = [
    // Pães
    { id: 'pao_chapata', nome: 'Pão Chapata', tipo: 'base', precoExtra: 0, ativo: true },
    { id: 'pao_cereais', nome: 'Pão de Cereais', tipo: 'base', precoExtra: 0, ativo: true },
    { id: 'pao_centeio', nome: 'Pão de Centeio com Amêndoa', tipo: 'base', precoExtra: 0, ativo: true },
    { id: 'pao_noz', nome: 'Pão de Noz', tipo: 'base', precoExtra: 0, ativo: true },
    { id: 'pao_beterraba', nome: 'Pão de Beterraba', tipo: 'base', precoExtra: 0, ativo: true },

    // Proteínas / Extras
    { id: 'ovos_mexidos', nome: 'Ovos Mexidos', tipo: 'proteina', precoExtra: 2.5, ativo: true },
    { id: 'bacon', nome: 'Bacon', tipo: 'proteina', precoExtra: 2.5, ativo: true },

    // Frutas
    { id: 'fruta_abacaxi', nome: 'Abacaxi', tipo: 'topping', precoExtra: 0.5, ativo: true },
    { id: 'fruta_kiwi', nome: 'Kiwi', tipo: 'topping', precoExtra: 0.5, ativo: true },
    { id: 'fruta_banana', nome: 'Banana', tipo: 'topping', precoExtra: 0.5, ativo: true },
    { id: 'fruta_maca', nome: 'Maçã', tipo: 'topping', precoExtra: 0.5, ativo: true },
    { id: 'fruta_morango', nome: 'Morango', tipo: 'topping', precoExtra: 0.8, ativo: true },

    // Toppings
    { id: 'topping_mel', nome: 'Mel', tipo: 'topping', precoExtra: 0.5, ativo: true },
    { id: 'topping_nutella', nome: 'Nutella', tipo: 'topping', precoExtra: 1.0, ativo: true },
    { id: 'topping_lotus', nome: 'Lotus', tipo: 'topping', precoExtra: 1.0, ativo: true },
    { id: 'topping_pistacio', nome: 'Pistáchio', tipo: 'topping', precoExtra: 1.2, ativo: true },
    { id: 'topping_amendoim', nome: 'Manteiga de Amendoim', tipo: 'topping', precoExtra: 1.0, ativo: true },
    { id: 'topping_iogurte', nome: 'Iogurte Grego', tipo: 'topping', precoExtra: 0.8, ativo: true },
    { id: 'topping_granola', nome: 'Granola', tipo: 'topping', precoExtra: 0.8, ativo: true },
    { id: 'topping_frutos_vermelhos', nome: 'Frutos Vermelhos ou Doce', tipo: 'topping', precoExtra: 1.0, ativo: true },
    { id: 'topping_compota', nome: 'Compota de Abóbora', tipo: 'topping', precoExtra: 0.8, ativo: true },

    // Vegetais (para tostas)
    { id: 'abacate', nome: 'Abacate', tipo: 'vegetal', precoExtra: 1.5, ativo: true },
    { id: 'cogumelos', nome: 'Cogumelos Salteados', tipo: 'vegetal', precoExtra: 1.0, ativo: true },
    { id: 'tomate', nome: 'Tomate', tipo: 'vegetal', precoExtra: 0.5, ativo: true },

    // Queijos
    { id: 'queijo_cheddar', nome: 'Queijo Cheddar', tipo: 'queijo', precoExtra: 1.0, ativo: true },
    { id: 'queijo_cabra', nome: 'Queijo de Cabra', tipo: 'queijo', precoExtra: 1.5, ativo: true },

    // Bebidas Quentes (incluídas nos menus, sem custo extra)
    { id: 'bebida_cafe', nome: 'Café', tipo: 'outro', precoExtra: 0, ativo: true },
    { id: 'bebida_abatanado', nome: 'Abatanado', tipo: 'outro', precoExtra: 0, ativo: true },
    { id: 'bebida_cha', nome: 'Chá', tipo: 'outro', precoExtra: 0, ativo: true },
    { id: 'bebida_cevada', nome: 'Cevada', tipo: 'outro', precoExtra: 0, ativo: true },
    { id: 'bebida_leite_choc', nome: 'Leite com Chocolate', tipo: 'outro', precoExtra: 0, ativo: true },
    { id: 'bebida_meia_leite', nome: 'Meia de Leite', tipo: 'outro', precoExtra: 0, ativo: true },
    { id: 'bebida_galao', nome: 'Galão', tipo: 'outro', precoExtra: 0, ativo: true },
];

// --- STORE INTERFACE ---
interface Store extends AppState {
    tables: Table[];
    categories: Category[];
    dishes: Dish[];
    ingredients: Ingredient[];
    orders: Order[];

    // Actions
    setTable: (tableId: string, code: string, seat: number) => void;
    addToOrder: (tableId: string, item: Omit<OrderItem, 'id'>) => void;
    sendOrder: (tableId: string) => void;
    clearOrder: (tableId: string) => void;
    updateOrderItem: (tableId: string, itemId: string, updates: Partial<OrderItem>) => void;
    updateTableStatus: (tableId: string, status: Table['estado']) => void;
    setViewMode: (mode: 'client' | 'staff') => void;
    getCurrentOrder: () => Order | undefined;
}

// --- STORE IMPLEMENTATION ---
export const useStore = create<Store>((set, get) => ({
    // Initial State
    selectedTableId: null,
    seatNumber: null,
    viewMode: 'client',
    tables: MOCK_TABLES,
    categories: MOCK_CATEGORIES,
    dishes: MOCK_DISHES,
    ingredients: MOCK_INGREDIENTS,
    orders: [],

    // Actions
    setTable: (tableId, code, seat) => set({ selectedTableId: tableId, seatNumber: seat }),

    setViewMode: (mode) => set({ viewMode: mode }),

    getCurrentOrder: () => {
        const { orders, selectedTableId } = get();
        if (!selectedTableId) return undefined;
        return orders.find(o => o.mesaId === selectedTableId && o.estado !== 'pago');
    },

    addToOrder: (tableId, item) => set((state) => {
        const existingOrderIndex = state.orders.findIndex(o => o.mesaId === tableId && o.estado === 'rascunho');
        const newItem = { ...item, id: Math.random().toString(36).substr(2, 9) };

        if (existingOrderIndex >= 0) {
            const updatedOrders = [...state.orders];
            const order = updatedOrders[existingOrderIndex];
            order.itens.push(newItem);
            order.total += newItem.precoUnitario * newItem.quantidade;

            const updatedTables = state.tables.map(t =>
                t.id === tableId && t.estado === 'livre' ? { ...t, estado: 'rascunho' as const } : t
            );

            return { orders: updatedOrders, tables: updatedTables };
        } else {
            const newOrder: Order = {
                id: Math.random().toString(36).substr(2, 9),
                mesaId: tableId,
                dataHora: new Date().toISOString(),
                estado: 'rascunho',
                itens: [newItem],
                total: newItem.precoUnitario * newItem.quantidade,
            };

            const updatedTables = state.tables.map(t =>
                t.id === tableId ? { ...t, estado: 'rascunho' as const } : t
            );

            return { orders: [...state.orders, newOrder], tables: updatedTables };
        }
    }),

    sendOrder: (tableId) => set((state) => {
        const updatedOrders = state.orders.map(o =>
            o.mesaId === tableId && o.estado === 'rascunho'
                ? { ...o, estado: 'enviado' as const }
                : o
        );

        const updatedTables = state.tables.map(t =>
            t.id === tableId ? { ...t, estado: 'enviado' as const } : t
        );

        return { orders: updatedOrders, tables: updatedTables };
    }),

    clearOrder: (tableId) => set((state) => {
        const updatedOrders = state.orders.filter(o => !(o.mesaId === tableId && o.estado === 'rascunho'));

        const updatedTables = state.tables.map(t =>
            t.id === tableId && t.estado === 'rascunho' ? { ...t, estado: 'livre' as const } : t
        );

        return { orders: updatedOrders, tables: updatedTables };
    }),

    updateOrderItem: (tableId, itemId, updates) => set((state) => {
        const updatedOrders = state.orders.map(order => {
            if (order.mesaId === tableId && order.estado === 'rascunho') {
                const updatedItems = order.itens.map(item =>
                    item.id === itemId ? { ...item, ...updates } : item
                );

                const newTotal = updatedItems.reduce((acc, item) => acc + (item.precoUnitario * item.quantidade), 0);

                return {
                    ...order,
                    itens: updatedItems,
                    total: newTotal
                };
            }
            return order;
        });
        return { orders: updatedOrders };
    }),

    updateTableStatus: (tableId, status) => set((state) => {
        const updatedTables = state.tables.map(t =>
            t.id === tableId ? { ...t, estado: status } : t
        );
        return { tables: updatedTables };
    }),
}));
