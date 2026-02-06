"use client";

import React from "react";
import { usePathname } from "next/navigation";
import Link from "next/link";
import { MdOutlineCategory, MdOutlineDashboard } from "react-icons/md";
import { LuBoxes, LuSettings, LuShoppingBag, LuUser } from "react-icons/lu";

const DashboardSidebar = () => {
  const pathname = usePathname();

  const menuItems = [
    {
      href: "/admin",
      icon: <MdOutlineDashboard className="text-2xl" />,
      label: "Dashboard",
    },
    {
      href: "/admin/orders",
      icon: <LuShoppingBag className="text-2xl" />,
      label: "Pesanan",
    },
    {
      href: "/admin/products",
      icon: <LuBoxes className="text-2xl" />,
      label: "Produk",
    },
    {
      href: "/admin/categories",
      icon: <MdOutlineCategory className="text-2xl" />,
      label: "Kategori",
    },
    {
      href: "/admin/users",
      icon: <LuUser className="text-2xl" />,
      label: "User",
    },
    {
      href: "/admin/settings",
      icon: <LuSettings className="text-2xl" />,
      label: "Pengaturan",
    },
  ];

  return (
    <div className="xl:w-[350px] bg-white h-full max-xl:w-full">
      {menuItems.map((item) => {
        const isActive = pathname === item.href;

        return (
          <Link key={item.href} href={item.href}>
            <div
              className={`flex gap-x-6 w-full items-center py-6 pl-5 text-xl text-blue-500 cursor-pointer transition 
                ${isActive ? "bg-gray-100 border-l-8 border-blue-500" : ""}
                hover:bg-gray-100`}
            >
              {item.icon}
              <span className="font-normal">{item.label}</span>
            </div>
          </Link>
        );
      })}
    </div>
  );
};

export default DashboardSidebar;
