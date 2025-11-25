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
  cartItemId: string; // Unique ID for the item in the cart
  id: string; // Product ID
  name: string;
  price: number;
  quantity: number;
  image: string;
  selectedOptions?: SelectedOption[];
  notes?: string; // Item-specific notes
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  menuConfig?: any; // For complex menus state restoration
}

interface CartStore {
  items: CartItem[];
  orderNotes: string; // General order notes
  addItem: (item: Omit<CartItem, 'cartItemId'>) => void;
  updateItem: (cartItemId: string, updates: Partial<CartItem>) => void;
  removeItem: (cartItemId: string) => void;
  updateQuantity: (cartItemId: string, quantity: number) => void;
  setOrderNotes: (notes: string) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],
      orderNotes: '',

      addItem: (item) =>
        set((state) => {
          // Generate a simple unique ID
          const cartItemId = Math.random().toString(36).substring(2, 15);
          return { items: [...state.items, { ...item, cartItemId }] };
        }),

      updateItem: (cartItemId, updates) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.cartItemId === cartItemId ? { ...item, ...updates } : item
          ),
        })),

      removeItem: (cartItemId) =>
        set((state) => ({
          items: state.items.filter((item) => item.cartItemId !== cartItemId),
        })),

      updateQuantity: (cartItemId, quantity) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.cartItemId === cartItemId ? { ...item, quantity } : item
          ),
        })),

      setOrderNotes: (notes) => set({ orderNotes: notes }),

      clearCart: () => set({ items: [], orderNotes: '' }),

      getTotal: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
      version: 1,
      // eslint-disable-next-line @typescript-eslint/no-explicit-any
      migrate: (persistedState: any, version: number) => {
        if (version === 0) {
          const state = persistedState as CartStore;
          return {
            ...state,
            items: state.items.map((item) => ({
              ...item,
              cartItemId: item.cartItemId || Math.random().toString(36).substring(2, 15),
            })),
          };
        }
        return persistedState as CartStore;
      },
    }
  )
);


