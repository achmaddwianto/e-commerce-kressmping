"use client";
import { signOut, useSession } from "next-auth/react";
import type React from "react";

import Link from "next/link";
import { useState, useEffect } from "react";
import toast from "react-hot-toast";
import { FaPhone } from "react-icons/fa6";
import { FaRegEnvelope } from "react-icons/fa6";

const HeaderTop = () => {
  const { data: session }: any = useSession();
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [showSuccessModal, setShowSuccessModal] = useState(false);

  // Mencegah scroll di background ketika modal terbuka
  useEffect(() => {
    if (showLogoutModal || showSuccessModal) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }

    // Cleanup function untuk mengembalikan scroll ketika component unmount
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [showLogoutModal, showSuccessModal]);

  const handleLogoutClick = () => {
    setShowLogoutModal(true);
  };

  const handleConfirmLogout = () => {
    setShowLogoutModal(false);
    setShowSuccessModal(true);

    setTimeout(() => {
      setShowSuccessModal(false);
      signOut();
    }, 2000);

    toast.success("Keluar berhasil!");
  };

  const handleCancelLogout = () => {
    setShowLogoutModal(false);
  };

  const handleOverlayClick = (e: React.MouseEvent) => {
    // Tutup modal jika klik di overlay (bukan di modal content)
    if (e.target === e.currentTarget) {
      setShowLogoutModal(false);
    }
  };

  const handleSuccessOverlayClick = (e: React.MouseEvent) => {
    // Untuk modal success, tidak perlu bisa ditutup dengan klik overlay
    // karena akan auto close
  };

  return (
    <>
      <div className="h-8 text-white bg-blue-500 max-lg:px-5 max-lg:h-16 max-[573px]:px-0">
        <div className="flex justify-between h-full max-lg:flex-col max-lg:justify-center max-lg:items-center max-w-screen-2xl mx-auto px-12 max-[573px]:px-0">
          <ul className="flex items-center h-full gap-x-5 max-[370px]:text-sm max-[370px]:gap-x-2">
            <li className="flex items-center gap-x-2 font-medium">
              <FaPhone className="text-white" />
              <a href="tel:+6282322345697">+62 823-2234-5697</a>
            </li>
            <li className="flex items-center gap-x-2 font-medium">
              <FaRegEnvelope className="text-white text-xl" />
              <a href="mailto:kressmping@gmail.com">kressmping@gmail.com</a>
            </li>
          </ul>
          <ul className="flex items-center gap-x-5 h-full max-[370px]:text-sm max-[370px]:gap-x-2 font-semibold">
            {!session ? (
              <>
                <li className="flex items-center">
                  <Link
                    href="/login"
                    className="flex items-center gap-x-2 font-medium hover:text-gray-300"
                  >
                    <span>Masuk</span>
                  </Link>
                </li>
                <span className="font-light">|</span>
                <li className="flex items-center">
                  <Link
                    href="/register"
                    className="flex items-center gap-x-2 font-medium hover:text-gray-300"
                  >
                    <span>Daftar</span>
                  </Link>
                </li>
              </>
            ) : (
              <>
                <span className="ml-10 text-base">{session.user?.email}</span>
                <span className="font-light">|</span>
                <li className="flex items-center">
                  <button
                    onClick={handleLogoutClick}
                    className="flex items-center gap-x-2 font-medium hover:text-gray-300"
                  >
                    <span>Keluar</span>
                  </button>
                </li>
              </>
            )}
          </ul>
        </div>
      </div>

      {/* Modal Konfirmasi Logout */}
      {showLogoutModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onClick={handleOverlayClick}
          onWheel={(e) => e.preventDefault()}
          onTouchMove={(e) => e.preventDefault()}
        >
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="mb-4">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-red-100">
                  <svg
                    className="h-6 w-6 text-red-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M12 9v3.75m-9.303 3.376c-.866 1.5.217 3.374 1.948 3.374h14.71c1.73 0 2.813-1.874 1.948-3.374L13.949 3.378c-.866-1.5-3.032-1.5-3.898 0L2.697 16.126zM12 15.75h.007v.008H12v-.008z"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Konfirmasi
              </h3>
              <p className="text-gray-600 mb-6">
                Apakah Anda yakin ingin keluar dari akun Anda?
              </p>
              <div className="flex gap-x-4 justify-center">
                <button
                  onClick={handleCancelLogout}
                  className="px-6 py-2 border border-gray-300 rounded-lg text-gray-700 font-semibold hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-500"
                >
                  Batal
                </button>
                <button
                  onClick={handleConfirmLogout}
                  className="px-6 py-2 bg-red-600 text-white rounded-lg font-semibold hover:bg-red-700 focus:outline-none focus:ring-2 focus:ring-red-500"
                >
                  Ya
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Modal Berhasil Logout */}
      {showSuccessModal && (
        <div
          className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50"
          onWheel={(e) => e.preventDefault()}
          onTouchMove={(e) => e.preventDefault()}
        >
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="text-center">
              <div className="mb-4">
                <div className="mx-auto flex items-center justify-center h-12 w-12 rounded-full bg-green-100">
                  <svg
                    className="h-6 w-6 text-green-600"
                    fill="none"
                    viewBox="0 0 24 24"
                    strokeWidth="1.5"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M4.5 12.75l6 6 9-13.5"
                    />
                  </svg>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-gray-900 mb-2">
                Berhasil Keluar
              </h3>
              <p className="text-gray-600 mb-4">
                Anda telah berhasil keluar dari akun Anda.
              </p>
              <div className="flex justify-center">
                <div className="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
              </div>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default HeaderTop;
