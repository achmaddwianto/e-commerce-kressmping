import Link from "next/link";
import React from "react";
import Image from "next/image";

const IntroducingSection = () => {
  return (
    <div className="py-20 px-5 w-full bg-gradient-to-r from-blue-500 via-gray-200 to-white">
      <div className="grid grid-cols-3 items-center justify-items-center px-10 gap-x-10 max-w-screen-2xl mx-auto h-full max-lg:grid-cols-1 max-lg:py-10 max-lg:gap-y-10">
        <div className="flex flex-col gap-y-5 max-lg:order-last col-span-2">
          <h1 className="text-6xl text-white font-bold mb-3 max-xl:text-5xl max-md:text-4xl max-sm:text-3xl">
            Belanja Emping <span className="text-blue-600">Mudah</span>,{" "}
            <span className="block mt-2">Nikmat Setiap Saat</span>
          </h1>

          <div className="text-center flex gap-y-5 items-center ">
            <div>
              <Link
                href="/shop"
                className="block text-blue-600 bg-white font-bold px-12 py-3 text-xl hover:bg-gray-100 w-96 mt-2  max-md:text-lg max-md:w-72 max-[480px]:w-60 mx-auto rounded"
              >
                BELANJA SEKARANG
              </Link>
            </div>
          </div>
        </div>
        <Image
          src="/empinghero.png"
          width={500}
          height={500}
          alt="emping super"
          className="max-md:w-[300px] max-md:h-[300px] max-sm:h-[250px] max-sm:w-[250px] w-auto h-auto"
        />
      </div>
    </div>
  );
};

export default IntroducingSection;
