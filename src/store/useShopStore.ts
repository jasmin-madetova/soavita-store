import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import type { Product } from "../components/products/types";

export interface CartItem {
  product: Product;
  quantity: number;
}

interface ShopState {
  cart: CartItem[];
  favorites: Product[];

  addToCart: (product: Product) => void;
  removeFromCart: (id: number) => void;
  setQuantity: (id: number, quantity: number) => void;
  toggleFavorite: (product: Product) => void;
  clearCart: () => void;
}

export const useShopStore = create<ShopState>()(
  persist(
    (set) => ({
      cart: [],
      favorites: [],
      addToCart: (product) =>
        set((state) => {
          const existing = state.cart.find(
            (item) => item.product.id === product.id,
          );

          if (existing) {
            return {
              cart: state.cart.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item,
              ),
            };
          }

          return {
            cart: [...state.cart, { product, quantity: 1 }],
          };
        }),

      removeFromCart: (id) =>
        set((state) => ({
          cart: state.cart.filter(
            (item) => item.product.id !== id,
          ),
        })),

      setQuantity: (id, quantity) =>
        set((state) => ({
          cart:
            quantity <= 0
              ? state.cart.filter(
                  (item) => item.product.id !== id,
                )
              : state.cart.map((item) =>
                  item.product.id === id
                    ? { ...item, quantity }
                    : item,
                ),
        })),

      toggleFavorite: (product) =>
        set((state) => {
          const isFavorite = state.favorites.some(
            (item) => item.id === product.id,
          );

          if (isFavorite) {
            return {
              favorites: state.favorites.filter(
                (item) => item.id !== product.id,
              ),
            };
          }

          return {
            favorites: [...state.favorites, product],
          };
        }),

      clearCart: () => set({ cart: [] }),
    }),
    {
      name: "soavi-market-storage-v2",
      storage: createJSONStorage(() => localStorage),
    },
  ),
);

export const selectCartCount = (state: ShopState) => state.cart.length
  // state.cart.reduce((sum, item) => sum + item.quantity, 0);

export const selectCartTotal = (state: ShopState) =>
  state.cart.reduce(
    (sum, item) => sum + item.product.price * item.quantity,0,);