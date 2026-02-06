"use client";

import { useWishlistStore } from "@/app/_zustand/wishlistStore";
import { useSession } from "next-auth/react";
import toast from "react-hot-toast";
import { FaHeart, FaHeartCrack } from "react-icons/fa6";
import React from "react";

interface AddToWishlistBtnProps {
  product: Product;
  slug: string;
}

const AddToWishlistBtn = ({ product }: AddToWishlistBtnProps) => {
  const { data: session } = useSession();
  const { addToWishlist, removeFromWishlist, wishlist } = useWishlistStore();

  const isInWishlist = wishlist.some((item) => item.id === product.id);

  const getUserIdByEmail = async (): Promise<string | null> => {
    if (!session?.user?.email) return null;
    try {
      const res = await fetch(
        `http://localhost:3001/api/users/email/${session.user.email}`,
        {
          cache: "no-store",
        }
      );
      const data = await res.json();
      return data?.id || null;
    } catch (error) {
      console.error("Failed to get user:", error);
      return null;
    }
  };

  const addToWishlistFun = async () => {
    if (!session?.user?.email) {
      toast.error("You need to be logged in to add a product to the wishlist");
      return;
    }

    const userId = await getUserIdByEmail();
    if (!userId) return;

    const res = await fetch("http://localhost:3001/api/wishlist", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ productId: product.id, userId }),
    });

    if (res.ok) {
      addToWishlist({
        id: product.id,
        title: product.title,
        price: product.price,
        image: product.mainImage,
        slug: product.slug,
        stockAvailabillity: product.inStock,
      });
      toast.success("Tersimpan di wishlist");
    } else {
      toast.error("Failed to add to wishlist");
    }
  };

  const removeFromWishlistFun = async () => {
    const userId = await getUserIdByEmail();
    if (!userId) return;

    const res = await fetch(
      `http://localhost:3001/api/wishlist/${userId}/${product.id}`,
      {
        method: "DELETE",
      }
    );

    if (res.ok) {
      removeFromWishlist(product.id);
      toast.success("Terhapus dari wishlist");
    } else {
      toast.error("Failed to remove from wishlist");
    }
  };

  return isInWishlist ? (
    <p
      className="flex items-center gap-x-2 cursor-pointer"
      onClick={removeFromWishlistFun}
    >
      <FaHeartCrack className="text-xl text-custom-black" />
      <span className="text-lg">Hapus dari wishlist</span>
    </p>
  ) : (
    <p
      className="flex items-center gap-x-2 cursor-pointer"
      onClick={addToWishlistFun}
    >
      <FaHeart className="text-xl text-custom-black" />
      <span className="text-lg">Wishlist</span>
    </p>
  );
};

export default AddToWishlistBtn;
