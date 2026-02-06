import { create } from "zustand";

export type State = {
  wishlist: ProductInWishlist[];
  wishQuantity: number;
};

export type Actions = {
  addToWishlist: (product: ProductInWishlist) => void;
  removeFromWishlist: (id: string) => void;
  setWishlist: (wishlist: ProductInWishlist[]) => void;
};

export const useWishlistStore = create<State & Actions>((set) => ({
  wishlist: [],
  wishQuantity: 0,

  addToWishlist: (product) => {
    set((state) => {
      const alreadyExists = state.wishlist.some(
        (item) => item.id === product.id
      );
      if (alreadyExists) return state;

      const updatedWishlist = [...state.wishlist, product];
      return {
        wishlist: updatedWishlist,
        wishQuantity: updatedWishlist.length,
      };
    });
  },

  removeFromWishlist: (id) => {
    set((state) => {
      const updatedWishlist = state.wishlist.filter((item) => item.id !== id);
      return {
        wishlist: updatedWishlist,
        wishQuantity: updatedWishlist.length,
      };
    });
  },

  setWishlist: (wishlist) => {
    set({
      wishlist,
      wishQuantity: wishlist.length,
    });
  },
}));
