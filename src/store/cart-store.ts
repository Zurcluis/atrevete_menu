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
  id: string;
  name: string;
  price: number;
  quantity: number;
  image: string;
  selectedOptions?: SelectedOption[];
}

interface CartStore {
  items: CartItem[];
  addItem: (item: CartItem) => void;
  removeItem: (id: string, selectedOptions?: SelectedOption[]) => void;
  updateQuantity: (id: string, quantity: number, selectedOptions?: SelectedOption[]) => void;
  clearCart: () => void;
  getTotal: () => number;
}

export const useCartStore = create<CartStore>()(
  persist(
    (set, get) => ({
      items: [],

      addItem: (item) =>
        set((state) => {
          const existingItemIndex = state.items.findIndex(
            (i) =>
              i.id === item.id &&
              JSON.stringify(i.selectedOptions) === JSON.stringify(item.selectedOptions)
          );

          if (existingItemIndex > -1) {
            const newItems = [...state.items];
            newItems[existingItemIndex].quantity += item.quantity;
            return { items: newItems };
          }
          return { items: [...state.items, item] };
        }),

      removeItem: (id, selectedOptions) =>
        set((state) => ({
          items: state.items.filter(
            (item) =>
              !(
                item.id === id &&
                JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
              )
          ),
        })),

      updateQuantity: (id, quantity, selectedOptions) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.id === id &&
              JSON.stringify(item.selectedOptions) === JSON.stringify(selectedOptions)
              ? { ...item, quantity }
              : item
          ),
        })),

      clearCart: () => set({ items: [] }),

      getTotal: () => {
        const { items } = get();
        return items.reduce((total, item) => total + item.price * item.quantity, 0);
      },
    }),
    {
      name: 'cart-storage',
    }
  )
);


