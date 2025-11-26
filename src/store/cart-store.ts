import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface SelectedOption {
    stepId: string;
    stepTitle: string;
    choiceId: string;
    choiceName: string;
    priceExtra: number;
}

export interface CartItem {
    cartItemId: string;
    id: string;
    name: string;
    price: number;
    quantity: number;
    image?: string;
    selectedOptions?: SelectedOption[];
    notes?: string;
    menuConfig?: {
        opcaoPrincipal?: string;
        tipoPao?: string;
        topping?: string;
        fruta?: string;
        bebidaQuente?: string;
    };
}

interface CartStore {
    items: CartItem[];
    orderNotes: string;
    addItem: (item: Omit<CartItem, 'cartItemId'>) => void;
    updateItem: (cartItemId: string, item: Omit<CartItem, 'cartItemId'>) => void;
    removeItem: (cartItemId: string) => void;
    clearCart: () => void;
    getTotal: () => number;
    setOrderNotes: (notes: string) => void;
}

export const useCartStore = create<CartStore>()(
    persist(
        (set, get) => ({
            items: [],
            orderNotes: '',

            addItem: (item) => {
                const cartItemId = Math.random().toString(36).substring(2, 11);
                set((state) => ({
                    items: [...state.items, { ...item, cartItemId }]
                }));
            },

            updateItem: (cartItemId, item) => {
                set((state) => ({
                    items: state.items.map((i) =>
                        i.cartItemId === cartItemId ? { ...item, cartItemId } : i
                    )
                }));
            },

            removeItem: (cartItemId) => {
                set((state) => ({
                    items: state.items.filter((i) => i.cartItemId !== cartItemId)
                }));
            },

            clearCart: () => {
                set({ items: [], orderNotes: '' });
            },

            getTotal: () => {
                const { items } = get();
                return items.reduce((total, item) => total + item.price * item.quantity, 0);
            },

            setOrderNotes: (notes) => {
                set({ orderNotes: notes });
            }
        }),
        {
            name: 'atrevete-cart-storage'
        }
    )
);

