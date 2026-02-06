"use client";
import { SectionTitle } from "@/components";
import { useProductStore } from "../_zustand/store";
import Image from "next/image";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import { useRouter } from "next/navigation";
import {
  formatRupiah,
  isValidCardNumber,
  isValidCreditCardCVVOrCVC,
  isValidCreditCardExpirationDate,
  isValidEmailAddressFormat,
  isValidNameOrLastname,
} from "@/lib/utils";
import { FaCircle, FaCircleQuestion, FaRegCircle } from "react-icons/fa6";
import { Tooltip } from "react-tooltip";
import "react-tooltip/dist/react-tooltip.css";
import { FaCheckCircle, FaTimes } from "react-icons/fa";

const CheckoutPage = () => {
  const [checkoutForm, setCheckoutForm] = useState({
    name: "",
    phone: "",
    adress: "",
    apartment: "",
    city: "",
    country: "",
    postalCode: "",
    orderNotice: "",
    shippingMethod: "",
    paymentMethod: "",
  });

  // Modal states
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [showPaymentInstructionModal, setShowPaymentInstructionModal] =
    useState(false);

  const [paymentData, setPaymentData] = useState({
    virtualAccount: "",
    orderId: "",
    expiryTime: "",
  });

  const [finalTotal, setFinalTotal] = useState(0);

  const { products, total, clearCart } = useProductStore();
  const router = useRouter();

  useEffect(() => {
    if (showConfirmModal || showPaymentInstructionModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showConfirmModal, showPaymentInstructionModal]);

  const handlePayNowClick = () => {
    // Validasi form terlebih dahulu
    if (
      checkoutForm.name.length > 0 &&
      checkoutForm.phone.length > 0 &&
      checkoutForm.adress.length > 0 &&
      checkoutForm.apartment.length > 0 &&
      checkoutForm.city.length > 0 &&
      checkoutForm.country.length > 0 &&
      checkoutForm.postalCode.length > 0 &&
      selectedPaymentMethod.length > 0 &&
      checkoutForm.shippingMethod.length > 0
    ) {
      if (!isValidNameOrLastname(checkoutForm.name)) {
        toast.error("Format nama tidak valid");
        return;
      }
      // Tampilkan modal konfirmasi
      setShowConfirmModal(true);
    } else {
      toast.error("Mohon lengkapi semua form");
    }
  };

  const makePurchase = async () => {
    const calculatedTotal = total + shippingCosts + serviceFee;
    setFinalTotal(calculatedTotal);

    setCheckoutForm({
      ...checkoutForm,
      paymentMethod: selectedPaymentMethod,
    });

    // Generate Virtual Account number (simulasi)
    const generateVA = () => {
      const bankCode =
        selectedPaymentMethod === "bri-va"
          ? "002"
          : selectedPaymentMethod === "bca-va"
          ? "014"
          : "008";
      const randomNum = Math.floor(Math.random() * 1000000000000)
        .toString()
        .padStart(12, "0");
      return bankCode + randomNum;
    };

    // Generate Order ID
    const orderId = "ORD" + Date.now();

    // Set expiry time (24 hours from now)
    const expiryTime = new Date();
    expiryTime.setHours(expiryTime.getHours() + 24);

    // sending API request for creating a order
    const response = fetch("http://localhost:3001/api/orders", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: checkoutForm.name,
        phone: checkoutForm.phone,
        adress: checkoutForm.adress,
        apartment: checkoutForm.apartment,
        postalCode: checkoutForm.postalCode,
        status: "processing",
        total: total,
        city: checkoutForm.city,
        country: checkoutForm.country,
        orderNotice: checkoutForm.orderNotice,
        shippingMethod: checkoutForm.shippingMethod,
        paymentMethod: selectedPaymentMethod,
        shippingCosts: shippingCosts,
        serviceFee: serviceFee,
        orderId: orderId,
        virtualAccount: generateVA(),
        expiryTime: expiryTime.toISOString(),
      }),
    })
      .then((res) => res.json())
      .then((data) => {
        const orderId: string = data.id;
        // for every product in the order we are calling addOrderProduct function that adds fields to the customer_order_product table
        for (let i = 0; i < products.length; i++) {
          const productId: string = products[i].id;
          addOrderProduct(orderId, products[i].id, products[i].amount);
        }

        // Set payment data untuk modal
        setPaymentData({
          virtualAccount: generateVA(),
          orderId: orderId,
          expiryTime: expiryTime.toLocaleString("id-ID", {
            day: "2-digit",
            month: "2-digit",
            year: "numeric",
            hour: "2-digit",
            minute: "2-digit",
          }),
        });
      })
      .then(() => {
        setShowConfirmModal(false);
        setShowPaymentInstructionModal(true);
        setTimeout(() => {
          setCheckoutForm({
            name: "",
            phone: "",
            adress: "",
            apartment: "",
            city: "",
            country: "",
            postalCode: "",
            orderNotice: "",
            shippingMethod: "",
            paymentMethod: "",
          });
          clearCart();
        }, 100);
      })
      .catch((error) => {
        toast.error("Terjadi kesalahan saat memproses pesanan");
        setShowConfirmModal(false);
      });
  };

  const addOrderProduct = async (
    orderId: string,
    productId: string,
    productQuantity: number
  ) => {
    // sending API POST request for the table customer_order_product that does many to many relatioship for order and product
    const response = await fetch("http://localhost:3001/api/order-product", {
      method: "POST", // or 'PUT'
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        customerOrderId: orderId,
        productId: productId,
        quantity: productQuantity,
      }),
    });
  };

  const handleConfirmPayment = () => {
    makePurchase();
  };

  const handleCancelPayment = () => {
    setShowConfirmModal(false);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard
      .writeText(text)
      .then(() => {
        toast.success("Nomor Virtual Account berhasil disalin!");
      })
      .catch(() => {
        toast.error("Gagal menyalin nomor Virtual Account");
      });
  };

  const getBankName = (paymentMethod: string) => {
    switch (paymentMethod) {
      case "bri-va":
        return "BRI";
      case "bca-va":
        return "BCA";
      case "mandiri-va":
        return "Mandiri";
      default:
        return "";
    }
  };

  const handleClosePaymentInstruction = () => {
    setShowPaymentInstructionModal(false);
    router.push("/");
  };

  useEffect(() => {
    if (products.length === 0) {
      toast.error("You don't have items in your cart");
      router.push("/cart");
    }
  }, []);

  const shippingCosts =
    checkoutForm.shippingMethod === "express" ? 40000 : 20000;
  const serviceFee = Math.round(total * 0.01);

  const [selectedPaymentMethod, setSelectedPaymentMethod] = useState("");

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="text-start">
            <h1 className="text-3xl font-bold tracking-tight text-gray-900 sm:text-4xl">
              Checkout
            </h1>
            <p className="mt-2 text-sm text-gray-600">
              Lengkapi informasi di bawah untuk menyelesaikan pesanan Anda
            </p>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="lg:grid lg:grid-cols-12 lg:gap-8">
          {/* Form Section - Left Side */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-lg shadow-sm border border-gray-200">
              <div className="px-6 py-6">
                {/* Alamat Pengiriman */}
                <section className="mb-8">
                  <div className="border-b border-gray-200 pb-4 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Alamat Pengiriman
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                      Masukkan alamat lengkap untuk pengiriman produk
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="name-input"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Nama Lengkap
                      </label>
                      <input
                        value={checkoutForm.name}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            name: e.target.value,
                          })
                        }
                        type="text"
                        id="name-input"
                        name="name-input"
                        autoComplete="name"
                        placeholder="Masukkan nama lengkap"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="phone-input"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Nomor Telepon
                      </label>
                      <input
                        value={checkoutForm.phone}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            phone: e.target.value,
                          })
                        }
                        type="tel"
                        id="phone-input"
                        name="phone-input"
                        autoComplete="tel"
                        placeholder="Masukkan nomor telepon"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="address"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Alamat Lengkap
                      </label>
                      <input
                        type="text"
                        id="address"
                        name="address"
                        autoComplete="street-address"
                        placeholder="Jalan, nomor rumah, RT/RW"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        value={checkoutForm.adress}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            adress: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="apartment"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Detail Alamat (Opsional)
                      </label>
                      <input
                        type="text"
                        id="apartment"
                        name="apartment"
                        placeholder="Apartemen, unit, gedung, patokan"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        value={checkoutForm.apartment}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            apartment: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="city"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Kota
                      </label>
                      <input
                        type="text"
                        id="city"
                        name="city"
                        autoComplete="address-level2"
                        placeholder="Masukkan kota"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        value={checkoutForm.city}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            city: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="region"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Provinsi
                      </label>
                      <input
                        type="text"
                        id="region"
                        name="region"
                        autoComplete="address-level1"
                        placeholder="Masukkan provinsi"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        value={checkoutForm.country}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            country: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="postal-code"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Kode Pos
                      </label>
                      <input
                        type="text"
                        id="postal-code"
                        name="postal-code"
                        autoComplete="postal-code"
                        placeholder="Masukkan kode pos"
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        value={checkoutForm.postalCode}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            postalCode: e.target.value,
                          })
                        }
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="order-notice"
                        className="block text-sm font-medium text-gray-700 mb-2"
                      >
                        Pesan untuk Penjual (Opsional)
                      </label>
                      <textarea
                        rows={3}
                        className="block w-full rounded-md border-gray-300 shadow-sm focus:border-blue-500 focus:ring-blue-500 sm:text-sm"
                        id="order-notice"
                        name="order-notice"
                        placeholder="Tambahkan catatan khusus untuk pesanan Anda"
                        value={checkoutForm.orderNotice}
                        onChange={(e) =>
                          setCheckoutForm({
                            ...checkoutForm,
                            orderNotice: e.target.value,
                          })
                        }
                      />
                    </div>
                  </div>
                </section>

                {/* Metode Pengiriman */}
                <section className="mb-8">
                  <div className="border-b border-gray-200 pb-4 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Metode Pengiriman
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                      Pilih metode pengiriman yang sesuai dengan kebutuhan Anda
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div
                      onClick={() =>
                        setCheckoutForm({
                          ...checkoutForm,
                          shippingMethod: "reguler",
                        })
                      }
                      className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all duration-200 hover:shadow-md ${
                        checkoutForm.shippingMethod === "reguler"
                          ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500 ring-opacity-50"
                          : "border-gray-200 bg-white hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-start">
                        <div className="flex h-5 items-center">
                          {checkoutForm.shippingMethod === "reguler" ? (
                            <FaCircle className="h-4 w-4 text-blue-500" />
                          ) : (
                            <FaRegCircle className="h-4 w-4 text-gray-400" />
                          )}
                        </div>
                        <div className="ml-3 flex-1">
                          <h3 className="text-base font-semibold text-gray-900">
                            Pengiriman Reguler
                          </h3>
                          <p className="mt-1 text-sm text-gray-600">
                            Estimasi 7–8 hari kerja
                          </p>
                          <p className="mt-2 text-lg font-semibold text-gray-900">
                            Rp 20.000
                          </p>
                        </div>
                      </div>
                    </div>

                    <div
                      onClick={() =>
                        setCheckoutForm({
                          ...checkoutForm,
                          shippingMethod: "express",
                        })
                      }
                      className={`relative cursor-pointer rounded-lg border-2 p-4 transition-all duration-200 hover:shadow-md ${
                        checkoutForm.shippingMethod === "express"
                          ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500 ring-opacity-50"
                          : "border-gray-200 bg-white hover:border-gray-300"
                      }`}
                    >
                      <div className="flex items-start">
                        <div className="flex h-5 items-center">
                          {checkoutForm.shippingMethod === "express" ? (
                            <FaCircle className="h-4 w-4 text-blue-500" />
                          ) : (
                            <FaRegCircle className="h-4 w-4 text-gray-400" />
                          )}
                        </div>
                        <div className="ml-3 flex-1">
                          <h3 className="text-base font-semibold text-gray-900">
                            Pengiriman Express
                          </h3>
                          <p className="mt-1 text-sm text-gray-600">
                            Estimasi 3–4 hari kerja
                          </p>
                          <p className="mt-2 text-lg font-semibold text-gray-900">
                            Rp 40.000
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </section>

                <section>
                  <div className="border-b border-gray-200 pb-4 mb-6">
                    <h2 className="text-xl font-semibold text-gray-900">
                      Metode Pembayaran
                    </h2>
                    <p className="mt-1 text-sm text-gray-600">
                      Pilih metode pembayaran yang Anda inginkan
                    </p>
                  </div>

                  <div className="space-y-3">
                    {[
                      {
                        id: "bri-va",
                        label: "BRI Virtual Account",
                        logo: "/bri.svg",
                      },
                      {
                        id: "bca-va",
                        label: "BCA Virtual Account",
                        logo: "/bca.svg",
                      },
                      {
                        id: "mandiri-va",
                        label: "Mandiri Virtual Account",
                        logo: "/mandiri.svg",
                      },
                    ].map((method) => (
                      <div
                        key={method.id}
                        onClick={() => setSelectedPaymentMethod(method.id)}
                        className={`flex items-center justify-between rounded-lg border-2 p-4 cursor-pointer transition-all duration-200 hover:shadow-md ${
                          selectedPaymentMethod === method.id
                            ? "border-blue-500 bg-blue-50 ring-2 ring-blue-500 ring-opacity-50"
                            : "border-gray-200 bg-white hover:border-gray-300"
                        }`}
                      >
                        <div className="flex items-center space-x-4">
                          <Image
                            src={method.logo || "/placeholder.svg"}
                            alt={method.label}
                            width={40}
                            height={40}
                            className="object-contain"
                          />
                          <span className="text-base font-medium text-gray-900">
                            {method.label}
                          </span>
                        </div>
                        <div className="text-xl">
                          {selectedPaymentMethod === method.id ? (
                            <FaCheckCircle className="text-blue-500" />
                          ) : (
                            <FaRegCircle className="text-gray-400" />
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </section>
              </div>
            </div>
          </div>

          {/* Order Summary - Right Side */}
          <div className="mt-8 lg:col-span-5 lg:mt-0">
            <div className="sticky top-8">
              <div className="bg-white rounded-lg shadow-sm border border-gray-200">
                <div className="px-6 py-6">
                  <h2 className="text-xl font-semibold text-gray-900 mb-6">
                    Ringkasan Pesanan
                  </h2>

                  <div className="space-y-4 mb-6">
                    {products.map((product) => (
                      <div
                        key={product?.id}
                        className="flex items-center space-x-4"
                      >
                        <div className="relative">
                          <Image
                            src={
                              product?.image
                                ? `/${product?.image}`
                                : "/product_placeholder.jpg"
                            }
                            alt={product?.title}
                            width={64}
                            height={64}
                            className="h-16 w-16 rounded-lg object-cover object-center"
                          />
                          <span className="absolute -top-2 -right-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-blue-500 text-xs font-medium text-white">
                            {product?.amount}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="text-sm font-medium text-gray-900 truncate">
                            {product?.title}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {formatRupiah(product?.price)} × {product?.amount}
                          </p>
                        </div>
                        <div className="text-sm font-medium text-gray-900">
                          {formatRupiah(product?.price * product?.amount)}
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="border-t border-gray-200 pt-6 space-y-4">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Subtotal Produk</span>
                      <span className="font-medium text-gray-900">
                        {formatRupiah(total)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <span className="text-gray-600">Biaya Pengiriman</span>
                      <span className="font-medium text-gray-900">
                        {formatRupiah(shippingCosts)}
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-sm">
                      <div className="flex items-center text-gray-600">
                        <span>Biaya Layanan</span>
                        <button
                          data-tooltip-id="biayaLayananTooltip"
                          className="ml-2 text-gray-400 hover:text-gray-500"
                          data-tooltip-content="Biaya layanan sebesar 1% dari total harga untuk mendukung pengelolaan dan pemrosesan sistem."
                        >
                          <FaCircleQuestion className="h-4 w-4" />
                        </button>
                        <Tooltip
                          id="biayaLayananTooltip"
                          place="top"
                          className="!max-w-[250px] !text-sm !break-words !rounded-md !bg-gray-800 !text-white !px-3 !py-2 !shadow-lg z-50"
                        />
                      </div>
                      <span className="font-medium text-gray-900">
                        {formatRupiah(serviceFee)}
                      </span>
                    </div>

                    <div className="border-t border-gray-200 pt-4">
                      <div className="flex items-center justify-between">
                        <span className="text-lg font-semibold text-gray-900">
                          Total Pembayaran
                        </span>
                        <span className="text-xl font-bold text-gray-900">
                          {formatRupiah(total + shippingCosts + serviceFee)}
                        </span>
                      </div>
                    </div>
                  </div>

                  <div className="mt-8">
                    <button
                      type="button"
                      onClick={handlePayNowClick}
                      className="w-full bg-blue-600 border border-transparent rounded-lg px-6 py-4 text-lg font-semibold text-white shadow-sm hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors duration-200"
                    >
                      Bayar Sekarang
                    </button>
                    <p className="mt-3 text-xs text-center text-gray-500">
                      Dengan melanjutkan, Anda menyetujui syarat dan ketentuan
                      yang berlaku
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Modal Konfirmasi */}
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            <div
              className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"
              onClick={handleCancelPayment}
            ></div>

            <div className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-lg sm:p-6">
              <div className="absolute right-0 top-0 pr-4 pt-4">
                <button
                  type="button"
                  className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  onClick={handleCancelPayment}
                >
                  <span className="sr-only">Tutup</span>
                  <FaTimes className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <div className="sm:flex sm:items-start">
                <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
                  <FaCircleQuestion
                    className="h-6 w-6 text-blue-600"
                    aria-hidden="true"
                  />
                </div>
                <div className="mt-3 text-center sm:ml-4 sm:mt-0 sm:text-left">
                  <h3 className="text-base font-semibold leading-6 text-gray-900">
                    Konfirmasi Pembayaran
                  </h3>
                  <div className="mt-2">
                    <p className="text-sm text-gray-500">
                      Apakah Anda yakin ingin melanjutkan pembayaran sebesar{" "}
                      <span className="font-semibold text-gray-900">
                        {formatRupiah(total + shippingCosts + serviceFee)}
                      </span>
                      ?
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 sm:mt-4 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="inline-flex w-full justify-center rounded-md bg-blue-600 px-3 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 sm:ml-3 sm:w-auto"
                  onClick={handleConfirmPayment}
                >
                  Ya, Bayar Sekarang
                </button>
                <button
                  type="button"
                  className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-3 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                  onClick={handleCancelPayment}
                >
                  Batal
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Instruksi Pembayaran */}
      {showPaymentInstructionModal && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4 text-center sm:p-0">
            <div className="fixed inset-0 bg-gray-500 bg-opacity-75 transition-opacity"></div>

            <div className="relative transform overflow-hidden rounded-lg bg-white px-4 pb-4 pt-5 text-left shadow-xl transition-all sm:my-8 sm:w-full sm:max-w-2xl sm:p-6">
              <div className="absolute right-0 top-0 pr-4 pt-4">
                <button
                  type="button"
                  className="rounded-md bg-white text-gray-400 hover:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
                  onClick={handleClosePaymentInstruction}
                >
                  <span className="sr-only">Tutup</span>
                  <FaTimes className="h-6 w-6" aria-hidden="true" />
                </button>
              </div>

              <div className="sm:flex sm:items-start">
                <div className="mx-auto flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-full bg-blue-100 sm:mx-0 sm:h-10 sm:w-10">
                  <svg
                    className="h-6 w-6 text-blue-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M2.25 8.25h19.5M2.25 9h19.5m-16.5 5.25h6m-6 2.25h3m-3.75 3h15a2.25 2.25 0 002.25-2.25V6.75A2.25 2.25 0 0019.5 4.5h-15a2.25 2.25 0 00-2.25 2.25v10.5A2.25 2.25 0 004.5 19.5z"
                    />
                  </svg>
                </div>
                <div className="mt-3 w-full text-center sm:ml-4 sm:mt-0 sm:text-left">
                  <h3 className="text-lg font-semibold leading-6 text-gray-900">
                    Instruksi Pembayaran
                  </h3>
                  <div className="mt-4 space-y-4">
                    {/* Order Info */}
                    <div className="bg-gray-50 rounded-lg p-4">
                      <div className="grid grid-cols-2 gap-4 text-sm">
                        <div>
                          <span className="text-gray-600">ID Pesanan:</span>
                          <p className="font-semibold text-gray-900">
                            {paymentData.orderId}
                          </p>
                        </div>
                        <div>
                          <span className="text-gray-600">
                            Total Pembayaran:
                          </span>
                          <p className="font-semibold text-gray-900 text-lg">
                            {formatRupiah(finalTotal)}
                          </p>
                        </div>
                      </div>
                    </div>

                    {/* Virtual Account */}
                    <div className="border border-gray-200 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-medium text-gray-600">
                          Nomor Virtual Account{" "}
                          {getBankName(selectedPaymentMethod)}:
                        </span>
                      </div>
                      <div className="flex items-center justify-between bg-gray-50 rounded-md p-3">
                        <span className="font-mono text-lg font-semibold text-gray-900 tracking-wider">
                          {paymentData.virtualAccount}
                        </span>
                        <button
                          onClick={() =>
                            copyToClipboard(paymentData.virtualAccount)
                          }
                          className="ml-2 inline-flex items-center px-3 py-1 border border-gray-300 shadow-sm text-xs font-medium rounded-md text-gray-700 bg-white hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500"
                        >
                          Salin
                        </button>
                      </div>
                    </div>

                    {/* Expiry Time */}
                    <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
                      <div className="flex items-center">
                        <svg
                          className="h-5 w-5 text-yellow-600 mr-2"
                          fill="none"
                          viewBox="0 0 24 24"
                          strokeWidth="1.5"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            d="M12 6v6h4.5m4.5 0a9 9 0 11-18 0 9 9 0 0118 0z"
                          />
                        </svg>
                        <span className="text-sm font-medium text-yellow-800">
                          Batas waktu pembayaran: {paymentData.expiryTime}
                        </span>
                      </div>
                    </div>

                    {/* Instructions */}
                    <div className="space-y-3">
                      <h4 className="font-medium text-gray-900">
                        Cara Pembayaran:
                      </h4>
                      <ol className="list-decimal list-inside space-y-2 text-sm text-gray-600">
                        <li>
                          Buka aplikasi mobile banking atau ATM{" "}
                          {getBankName(selectedPaymentMethod)}
                        </li>
                        <li>Pilih menu Transfer atau Bayar</li>
                        <li>Pilih Virtual Account</li>
                        <li>Masukkan nomor Virtual Account di atas</li>
                        <li>
                          Masukkan nominal pembayaran:{" "}
                          <span className="font-semibold">
                            {formatRupiah(finalTotal)}
                          </span>
                        </li>
                        <li>Konfirmasi dan selesaikan pembayaran</li>
                      </ol>
                    </div>

                    {/* Note */}
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <p className="text-sm text-blue-800">
                        <span className="font-medium">Catatan:</span> Pembayaran
                        akan diverifikasi otomatis. Pesanan akan diproses
                        setelah pembayaran berhasil dikonfirmasi.
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-6 sm:flex sm:flex-row-reverse">
                <button
                  type="button"
                  className="inline-flex w-full justify-center rounded-md bg-blue-600 px-4 py-2 text-sm font-semibold text-white shadow-sm hover:bg-blue-500 sm:ml-3 sm:w-auto"
                  onClick={handleClosePaymentInstruction}
                >
                  Oke
                </button>
                <button
                  type="button"
                  className="mt-3 inline-flex w-full justify-center rounded-md bg-white px-4 py-2 text-sm font-semibold text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50 sm:mt-0 sm:w-auto"
                  onClick={() => copyToClipboard(paymentData.virtualAccount)}
                >
                  Salin Nomor VA
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CheckoutPage;
