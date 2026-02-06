"use client";

import {
  CustomButton,
  QuantityInput,
  QuantityInputCart,
  SectionTitle,
} from "@/components";
import Image from "next/image";
import React from "react";
import { FaCheck, FaClock, FaCircleQuestion, FaXmark } from "react-icons/fa6";
import { useProductStore } from "../_zustand/store";
import Link from "next/link";
import toast from "react-hot-toast";
import { formatRupiah } from "@/lib/utils";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { FaShoppingCart } from "react-icons/fa";

const CartPage = () => {
  const { products, removeFromCart, calculateTotals, total } =
    useProductStore();

  const handleRemoveItem = (id: string) => {
    removeFromCart(id);
    calculateTotals();
    toast.success("Product removed from the cart");
  };

  // Empty cart state
  if (products.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        {/* Header Section */}
        <div className="bg-white shadow-sm">
          <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
            <div className="text-start">
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Keranjang Belanja
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                Kelola produk yang ingin Anda beli
              </p>
            </div>
          </div>
        </div>

        {/* Empty State */}
        <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="mx-auto h-24 w-24 rounded-full bg-gray-100 flex items-center justify-center mb-6">
              <FaShoppingCart className="h-12 w-12 text-gray-400" />
            </div>
            <h2 className="text-2xl font-semibold text-gray-900 mb-2">
              Keranjang Anda Kosong
            </h2>
            <p className="text-gray-600 mb-8 max-w-md mx-auto">
              Belum ada produk yang ditambahkan ke keranjang. Mulai berbelanja
              sekarang!
            </p>
            <Link
              href="/shop"
              className="inline-flex items-center px-6 py-3 bg-blue-600 text-white font-semibold rounded-lg hover:bg-blue-700 transition-colors duration-200"
            >
              Mulai Berbelanja
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
                Keranjang Belanja
              </h1>
              <p className="mt-2 text-sm text-gray-600">
                {products.length} produk dalam keranjang Anda
              </p>
            </div>
            <div className="hidden sm:block">
              <div className="flex items-center space-x-2 text-sm text-gray-500">
                <FaShoppingCart className="h-5 w-5" />
                <span>
                  {products.length} item{products.length > 1 ? "s" : ""}
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Main */}
      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Cart Items - Left Side */}
          <div className="lg:col-span-8">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              {/* Cart Header */}
              <div className="px-6 py-4 border-b border-gray-200">
                <h2 className="text-lg font-semibold text-gray-900">
                  Produk dalam Keranjang
                </h2>
              </div>

              {/* Cart Items List */}
              <div className="divide-y divide-gray-200">
                {products.map((product, index) => (
                  <div key={product.id} className="p-6">
                    <div className="flex items-start space-x-4">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <div className="relative">
                          <Image
                            width={120}
                            height={120}
                            src={
                              product?.image
                                ? `/${product.image}`
                                : "/product_placeholder.jpg"
                            }
                            alt={product.title}
                            className="h-24 w-24 sm:h-28 sm:w-28 rounded-lg object-cover object-center border border-gray-200"
                          />
                        </div>
                      </div>

                      {/* Product Details */}
                      <div className="flex-1 min-w-0">
                        <div className="flex items-start justify-between">
                          <div className="flex-1 pr-4">
                            <h3 className="text-base font-semibold text-gray-900 mb-1">
                              <Link
                                href={`#`}
                                className="hover:text-blue-600 transition-colors duration-200"
                              >
                                {product.title}
                              </Link>
                            </h3>

                            <div className="flex items-center space-x-4 mb-3">
                              <p className="text-lg font-bold text-gray-900">
                                {formatRupiah(product.price)}
                              </p>
                            </div>

                            {/* Quantity and Remove */}
                            <div className="flex items-center justify-between">
                              <div className="flex items-center space-x-4">
                                <div>
                                  <label className="block text-sm font-medium text-gray-700 mb-1">
                                    Jumlah
                                  </label>
                                  <QuantityInputCart product={product} />
                                </div>
                              </div>

                              <div className="text-right">
                                <p className="text-sm text-gray-600 mb-1">
                                  Subtotal
                                </p>
                                <p className="text-lg font-bold text-gray-900">
                                  {formatRupiah(product.price * product.amount)}
                                </p>
                              </div>
                            </div>
                          </div>

                          {/* Remove Button */}
                          <button
                            onClick={() => handleRemoveItem(product.id)}
                            type="button"
                            className="flex-shrink-0 p-2 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-lg transition-colors duration-200"
                            title="Hapus dari keranjang"
                          >
                            <span className="sr-only">Remove</span>
                            <FaXmark className="h-5 w-5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
                <Link
                  href="/shop"
                  className="inline-flex items-center text-sm font-medium text-blue-600 hover:text-blue-700 transition-colors duration-200"
                >
                  ← Lanjut Berbelanja
                </Link>
              </div>
            </div>
          </div>

          {/* Order Summary - Right Side */}
          <div className="mt-8 lg:col-span-4 lg:mt-0">
            <div className="sticky top-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Ringkasan Belanja
                  </h2>

                  {/* Order Details */}
                  <div className="space-y-4 mb-6">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">
                        Subtotal ({products.length} produk)
                      </span>
                      <span className="font-medium text-gray-900">
                        {formatRupiah(total)}
                      </span>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-gray-900">
                          Total
                        </span>
                        <span className="text-xl font-bold text-gray-900">
                          {formatRupiah(total)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Checkout Button */}
                  <div className="space-y-4">
                    <Link
                      href="/checkout"
                      className="block w-full bg-blue-600 text-white text-center font-semibold py-4 px-6 rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                    >
                      Checkout
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CartPage;
