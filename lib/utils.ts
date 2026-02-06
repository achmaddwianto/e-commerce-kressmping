export const categoryMenuList = [
  {
    id: 1,
    title: "Super",
    src: "/superIcon.png",
    href: "/shop/super",
  },
  {
    id: 2,
    title: "Kletuk",
    src: "/kletukIcon.png",
    href: "/shop/kletuk",
  },
  {
    id: 3,
    title: "Matang",
    src: "/matangIcon.png",
    href: "/shop/matang",
  },
  {
    id: 4,
    title: "Pecahan",
    src: "/pecahanIcon.png",
    href: "/shop/pecahan",
  },
  {
    id: 5,
    title: "Paket",
    src: "/paketIcon.png",
    href: "/shop/paket",
  },
];

export const incentives = [
  {
    name: "Free Shipping",
    description:
      "Our shipping is completely free and that is completely good for our customers.",
    imageSrc: "/shipping icon.png",
  },
  {
    name: "24/7 Customer Support",
    description:
      "Our support is working all day and night to answer any question you have.",
    imageSrc: "/support icon.png",
  },
  {
    name: "Fast Shopping Cart",
    description:
      "We have super fast shopping experience and you will enjoy it.",
    imageSrc: "/fast shopping icon.png",
  },
];

export const navigation = {
  sale: [
    { name: "Diskon", href: "#" },
    { name: "Berita & Update", href: "#" },
    { name: "Daftar untuk Promo", href: "#" },
  ],
  about: [
    { name: "Tentang KressMping", href: "#" },
    { name: "Bergabung Bersama Kami", href: "#" },
    { name: "Profil Perusahaan", href: "#" },
  ],
  buy: [
    { name: "Kartu Member", href: "#" },
    { name: "Syarat & Ketentuan", href: "#" },
    { name: "Kebijakan Privasi", href: "#" },
    { name: "Pengaduan", href: "#" },
    { name: "Mitra & Distributor", href: "#" },
  ],
  help: [
    { name: "Hubungi Kami", href: "#" },
    { name: "Cara Belanja", href: "#" },
    { name: "FAQ", href: "#" },
  ],
};

export const isValidNameOrLastname = (input: string) => {
  // Simple name or lastname regex format check
  const regex = /^[a-zA-Z\s]+$/;
  return regex.test(input);
};

export const isValidEmailAddressFormat = (input: string) => {
  // simple email address format check
  const regex = /^\S+@\S+\.\S+$/;
  return regex.test(input);
};

export const isValidCardNumber = (input: string) => {
  // Remove all non-digit characters
  const cleanedInput = input.replace(/[^0-9]/g, "");
  // test for credit card number between 13 and 19 characters
  const regex = /^\d{13,19}$/;
  return regex.test(cleanedInput);
};

export const isValidCreditCardExpirationDate = (input: string) => {
  // simple expiration date format check
  const regex = /^(0[1-9]|1[0-2])\/?([0-9]{4}|[0-9]{2})$/;
  return regex.test(input);
};

export const isValidCreditCardCVVOrCVC = (input: string) => {
  // simple CVV or CVC format check
  const regex = /^[0-9]{3,4}$/;
  return regex.test(input);
};

export const formatRupiah = (value: number): string => {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    minimumFractionDigits: 0,
  }).format(value);
};
