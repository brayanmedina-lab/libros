import { create } from 'zustand';
import { persist } from 'zustand/middleware';

const useCartStore = create(
  persist(
    (set, get) => ({
      items: [],
      
      addItem: (book) => {
        const items = get().items;
        const existing = items.find(item => item.id === book.id);
        
        if (existing) {
          set({
            items: items.map(item =>
              item.id === book.id
                ? { ...item, cantidad: item.cantidad + 1 }
                : item
            )
          });
        } else {
          set({ items: [...items, { ...book, cantidad: 1 }] });
        }
      },
      
      removeItem: (id) => {
        set({ items: get().items.filter(item => item.id !== id) });
      },
      
      updateQuantity: (id, cantidad) => {
        if (cantidad <= 0) {
          get().removeItem(id);
          return;
        }
        set({
          items: get().items.map(item =>
            item.id === id ? { ...item, cantidad } : item
          )
        });
      },
      
      clearCart: () => set({ items: [] }),
      
      getTotal: () => {
        return get().items.reduce(
          (total, item) => total + item.precio * item.cantidad,
          0
        );
      },
      
      getItemCount: () => {
        return get().items.reduce((count, item) => count + item.cantidad, 0);
      }
    }),
    {
      name: 'cart-storage'
    }
  )
);

export default useCartStore;
