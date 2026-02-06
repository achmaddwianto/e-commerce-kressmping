import Link from "next/link";
import { FaExclamationTriangle, FaHeadset, FaHome } from "react-icons/fa";

export default function NotFound() {
  return (
    <div className=" flex items-center justify-center px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full space-y-8 text-center">
        {/* 404 Icon and Number */}
        <div className="space-y-6">
          <div className="mx-auto flex items-center justify-center h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 shadow-lg">
            <FaExclamationTriangle className="h-12 w-12 text-white" />
          </div>

          <div className="space-y-2">
            <div className="inline-flex items-center justify-center px-4 py-2 rounded-full bg-red-100 border border-red-200">
              <span className="text-2xl font-bold text-red-600">404</span>
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              Halaman Tidak Ditemukan
            </h1>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="space-y-4">
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/"
              className="inline-flex items-center justify-center px-6 py-3 border border-transparent text-base font-medium rounded-lg text-white bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-blue-500 shadow-lg hover:shadow-xl transition-all duration-200 transform hover:-translate-y-0.5"
            >
              <FaHome className="h-5 w-5 mr-2" />
              Kembali ke Beranda
            </Link>
          </div>
        </div>

        {/* Error Code for Debugging */}
        <div className="pt-4">
          <p className="text-xs text-gray-400">
            Error Code: 404 | {new Date().toLocaleString("id-ID")}
          </p>
        </div>
      </div>
    </div>
  );
}
