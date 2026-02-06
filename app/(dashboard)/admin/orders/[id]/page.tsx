"use client";
import { DashboardSidebar } from "@/components";
import {
  formatRupiah,
  isValidEmailAddressFormat,
  isValidNameOrLastname,
} from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { useParams, useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import toast from "react-hot-toast";

interface OrderProduct {
  id: string;
  customerOrderId: string;
  productId: string;
  quantity: number;
  product: {
    id: string;
    slug: string;
    title: string;
    mainImage: string;
    price: number;
    rating: number;
    description: string;
    manufacturer: string;
    inStock: number;
    categoryId: string;
  };
}

const AdminSingleOrder = () => {
  const [orderProducts, setOrderProducts] = useState<OrderProduct[]>();
  const [order, setOrder] = useState<Order>({
    id: "",
    adress: "",
    apartment: "",
    dateTime: "",
    name: "",
    phone: "",
    postalCode: "",
    city: "",
    country: "",
    orderNotice: "",
    shippingMethod: "reguler",
    paymentMethod: "",
    status: "processing",
    shippingCosts: 0,
    serviceFee: 0,
    total: 0,
  });
  const params = useParams<{ id: string }>();

  const router = useRouter();

  useEffect(() => {
    const fetchOrderData = async () => {
      const response = await fetch(
        `http://localhost:3001/api/orders/${params?.id}`
      );
      const data: Order = await response.json();
      setOrder(data);
    };

    const fetchOrderProducts = async () => {
      const response = await fetch(
        `http://localhost:3001/api/order-product/${params?.id}`
      );
      const data: OrderProduct[] = await response.json();
      setOrderProducts(data);
    };

    fetchOrderData();
    fetchOrderProducts();
  }, [params?.id]);

  const updateOrder = async () => {
    if (
      order?.name.length > 0 &&
      order?.phone.length > 0 &&
      order?.adress.length > 0 &&
      order?.apartment.length > 0 &&
      order?.city.length > 0 &&
      order?.country.length > 0 &&
      order?.postalCode.length > 0
    ) {
      if (!isValidNameOrLastname(order?.name)) {
        toast.error("You entered invalid name format");
        return;
      }

      fetch(`http://localhost:3001/api/orders/${order?.id}`, {
        method: "PUT", // or 'PUT'
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(order),
      })
        .then((response) => {
          if (response.status === 200) {
            toast.success("Pesanan berhasil di update");
          } else {
            throw Error("Terjadi kesalahan saat memperbarui pesanan");
          }
        })
        .catch((error) =>
          toast.error("Terjadi kesalahan saat memperbarui pesanan")
        );
    } else {
      toast.error("Harap isi semua form");
    }
  };

  const deleteOrder = async () => {
    const requestOptions = {
      method: "DELETE",
    };

    fetch(
      `http://localhost:3001/api/order-product/${order?.id}`,
      requestOptions
    ).then((response) => {
      fetch(
        `http://localhost:3001/api/orders/${order?.id}`,
        requestOptions
      ).then((response) => {
        toast.success("Pesanan berhasil dihapus");
        router.push("/admin/orders");
      });
    });
  };

  return (
    <div className="bg-white flex justify-start max-w-screen-2xl mx-auto xl:h-full max-xl:flex-col max-xl:gap-y-5 px-5 xl:px-10">
      <DashboardSidebar />
      <div className="flex flex-col gap-y-7 xl:ml-5 w-full max-xl:px-5">
        <h1 className="text-3xl font-semibold">Detail Pesanan</h1>
        <div className="bg-gray-50 p-4 rounded-lg border">
          <label className="w-full">
            <div>
              <span className="text-xl font-bold">ID Pesanan :</span>
              <span className="text-base"> {order?.id}</span>
            </div>
          </label>
        </div>
        {/* Nama dan Nomor telepon */}
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Informasi Pelanggan</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Nama</span>
                </div>
                <input
                  type="text"
                  className="input input-bordered w-full max-w-xs"
                  value={order?.name}
                  onChange={(e) => setOrder({ ...order, name: e.target.value })}
                />
              </label>
            </div>
            <div>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Nomor Telepon</span>
                </div>
                <input
                  type="text"
                  className="input input-bordered w-full max-w-xs"
                  value={order?.phone}
                  onChange={(e) =>
                    setOrder({ ...order, phone: e.target.value })
                  }
                />
              </label>
            </div>
          </div>
        </div>

        {/* Alamat Pengiriman */}
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Alamat Pengiriman</h2>
          <div className="grid grid-cols-1 gap-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text">Alamat</span>
                  </div>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={order?.adress}
                    onChange={(e) =>
                      setOrder({ ...order, adress: e.target.value })
                    }
                  />
                </label>
              </div>
              <div>
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text">
                      Kantor, Rumah(Patakon lainnya)
                    </span>
                  </div>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={order?.apartment}
                    onChange={(e) =>
                      setOrder({ ...order, apartment: e.target.value })
                    }
                  />
                </label>
              </div>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text">Kota</span>
                  </div>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={order?.city}
                    onChange={(e) =>
                      setOrder({ ...order, city: e.target.value })
                    }
                  />
                </label>
              </div>
              <div>
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text">Provinsi</span>
                  </div>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={order?.country}
                    onChange={(e) =>
                      setOrder({ ...order, country: e.target.value })
                    }
                  />
                </label>
              </div>
              <div>
                <label className="form-control w-full">
                  <div className="label">
                    <span className="label-text">Kode Pos</span>
                  </div>
                  <input
                    type="text"
                    className="input input-bordered w-full"
                    value={order?.postalCode}
                    onChange={(e) =>
                      setOrder({ ...order, postalCode: e.target.value })
                    }
                  />
                </label>
              </div>
            </div>
          </div>
        </div>

        {/* Pengiriman & Pembayaran */}
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">
            Pengiriman & Pembayaran
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Pengiriman</span>
                </div>
                <select
                  className="select select-bordered w-full"
                  value={order?.shippingMethod}
                  onChange={(e) =>
                    setOrder({
                      ...order,
                      shippingMethod: e.target.value as "reguler" | "express",
                    })
                  }
                >
                  <option value="reguler">Reguler</option>
                  <option value="express">Express</option>
                </select>
              </label>
            </div>
            <div>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Metode Pembayaran</span>
                </div>
                <input
                  type="text"
                  className="input input-bordered w-full"
                  value={order?.paymentMethod}
                  onChange={(e) =>
                    setOrder({ ...order, paymentMethod: e.target.value })
                  }
                />
              </label>
            </div>
            <div>
              <label className="form-control w-full">
                <div className="label">
                  <span className="label-text">Status Pesanan</span>
                </div>
                <select
                  className="select select-bordered w-full"
                  value={order?.status}
                  onChange={(e) =>
                    setOrder({
                      ...order,
                      status: e.target.value as
                        | "processing"
                        | "delivered"
                        | "canceled",
                    })
                  }
                >
                  <option value="processing">Processing</option>
                  <option value="delivered">Delivered</option>
                  <option value="canceled">Canceled</option>
                </select>
              </label>
            </div>
          </div>
        </div>

        {/* Catatan Pesanan */}
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Catatan Pesanan</h2>
          <div>
            <label className="form-control w-full">
              <textarea
                className="textarea textarea-bordered h-24 w-full"
                value={order?.orderNotice || ""}
                onChange={(e) =>
                  setOrder({ ...order, orderNotice: e.target.value })
                }
                placeholder="Tambahkan catatan untuk pesanan ini..."
              ></textarea>
            </label>
          </div>
        </div>

        {/* Produk Pesanan */}
        <div className="bg-gray-50 p-6 rounded-lg border">
          <h2 className="text-xl font-semibold mb-4">Produk Pesanan</h2>
          <div className="space-y-4">
            {orderProducts?.map((product) => (
              <div
                className="flex items-center gap-x-4 bg-white p-4 rounded-lg border"
                key={product?.id}
              >
                <Image
                  src={
                    product?.product?.mainImage
                      ? `/${product?.product?.mainImage}`
                      : "/product_placeholder.jpg"
                  }
                  alt={product?.product?.title}
                  width={60}
                  height={60}
                  className="w-auto h-auto rounded"
                />
                <div className="flex-1">
                  <Link
                    href={`/product/${product?.product?.slug}`}
                    className="text-blue-600 hover:text-blue-800 font-medium"
                  >
                    {product?.product?.title}
                  </Link>
                  <p className="text-gray-600 mt-1">
                    {formatRupiah(product?.product?.price)} x{" "}
                    {product?.quantity} Item
                  </p>
                </div>
              </div>
            ))}
          </div>

          {/* Ringkasan Biaya */}
          <div className="bg-white p-4 rounded-lg border mt-6">
            <div className="flex flex-col gap-y-2">
              <div className="flex justify-between">
                <span className="text-lg">Subtotal:</span>
                <span className="text-lg">{formatRupiah(order?.total)}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-lg">Biaya Pengiriman:</span>
                <span className="text-lg">
                  {formatRupiah(order?.shippingCosts)}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-lg">Biaya Layanan 1%:</span>
                <span className="text-lg">
                  {formatRupiah(order?.serviceFee)}
                </span>
              </div>
              <hr className="my-2" />
              <div className="flex justify-between">
                <span className="text-2xl font-semibold">Total:</span>
                <span className="text-2xl font-semibold text-gray-900">
                  {formatRupiah(
                    order?.total + order?.shippingCosts + order?.serviceFee
                  )}
                </span>
              </div>
            </div>
          </div>
        </div>
        <div className="flex gap-x-4 max-sm:flex-col">
          <button
            type="button"
            className="uppercase bg-blue-500 p-4 text-sm rounded-lg border border-gray-300 font-bold text-white shadow-sm hover:bg-blue-600 hover:text-white focus:outline-none focus:ring-2"
            onClick={updateOrder}
          >
            Update Pesanan
          </button>
          <button
            type="button"
            className="uppercase bg-red-600 p-4 text-sm rounded-lg border border-gray-300 font-bold text-white shadow-sm hover:bg-red-700 hover:text-white focus:outline-none focus:ring-2"
            onClick={deleteOrder}
          >
            Hapus Pesanan
          </button>
        </div>
      </div>
    </div>
  );
};

export default AdminSingleOrder;
