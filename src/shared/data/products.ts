export type ProductKey =
  | "hongPhanPrima"
  | "mauDonHongNhung"
  | "camTuCauMo"
  | "thuocDuocPastel"
  | "hongDoHuyenBi"
  | "hongTrangTinhKhoi"
  | "huongDuongNangMai"
  | "lanHoDiepTrang"
  | "tulipDaoHong"
  | "mauDonTrangNga"
  | "camTuCauBacHa"
  | "hongDaoNangSom";

export type ProductCategoryKey =
  | "roses"
  | "peonies"
  | "hydrangeas"
  | "seasonal"
  | "sunflowers"
  | "orchids";

export interface Product {
  id: string;
  key: ProductKey;
  categoryKey: ProductCategoryKey;
  price: number;
  oldPrice?: number;
  badge?: boolean;
  rating: string;
  sold: string;
  soldValue: number;
  position: "top" | "center" | "bottom";
  tone: "rose" | "cream" | "blush" | "tint";
}

export function formatPrice(value: number, locale: string) {
  const formatted = new Intl.NumberFormat(
    locale === "vi" ? "vi-VN" : "en-US",
  ).format(value);
  return locale === "vi" ? `${formatted}đ` : `${formatted}₫`;
}

export const allProducts: Product[] = [
  {
    id: "hong-phan-prima",
    key: "hongPhanPrima",
    categoryKey: "roses",
    price: 350000,
    oldPrice: 420000,
    badge: true,
    rating: "4.9",
    sold: "1.2k",
    soldValue: 1200,
    position: "top",
    tone: "rose",
  },
  {
    id: "mau-don-hong-nhung",
    key: "mauDonHongNhung",
    categoryKey: "peonies",
    price: 480000,
    badge: true,
    rating: "5.0",
    sold: "860",
    soldValue: 860,
    position: "center",
    tone: "tint",
  },
  {
    id: "cam-tu-cau-mo",
    key: "camTuCauMo",
    categoryKey: "hydrangeas",
    price: 420000,
    oldPrice: 490000,
    badge: true,
    rating: "4.8",
    sold: "640",
    soldValue: 640,
    position: "bottom",
    tone: "cream",
  },
  {
    id: "thuoc-duoc-pastel",
    key: "thuocDuocPastel",
    categoryKey: "seasonal",
    price: 390000,
    badge: true,
    rating: "4.9",
    sold: "420",
    soldValue: 420,
    position: "bottom",
    tone: "blush",
  },
  {
    id: "hong-do-huyen-bi",
    key: "hongDoHuyenBi",
    categoryKey: "roses",
    price: 520000,
    badge: true,
    rating: "4.9",
    sold: "210",
    soldValue: 210,
    position: "center",
    tone: "blush",
  },
  {
    id: "hong-trang-tinh-khoi",
    key: "hongTrangTinhKhoi",
    categoryKey: "roses",
    price: 460000,
    badge: true,
    rating: "5.0",
    sold: "180",
    soldValue: 180,
    position: "top",
    tone: "cream",
  },
  {
    id: "huong-duong-nang-mai",
    key: "huongDuongNangMai",
    categoryKey: "sunflowers",
    price: 380000,
    badge: true,
    rating: "4.8",
    sold: "150",
    soldValue: 150,
    position: "center",
    tone: "rose",
  },
  {
    id: "lan-ho-diep-trang",
    key: "lanHoDiepTrang",
    categoryKey: "orchids",
    price: 650000,
    badge: true,
    rating: "4.9",
    sold: "95",
    soldValue: 95,
    position: "bottom",
    tone: "tint",
  },
  {
    id: "tulip-dao-hong",
    key: "tulipDaoHong",
    categoryKey: "seasonal",
    price: 320000,
    badge: true,
    rating: "4.8",
    sold: "240",
    soldValue: 240,
    position: "top",
    tone: "cream",
  },
  {
    id: "mau-don-trang-nga",
    key: "mauDonTrangNga",
    categoryKey: "peonies",
    price: 590000,
    badge: true,
    rating: "5.0",
    sold: "130",
    soldValue: 130,
    position: "center",
    tone: "blush",
  },
  {
    id: "cam-tu-cau-bac-ha",
    key: "camTuCauBacHa",
    categoryKey: "hydrangeas",
    price: 440000,
    badge: true,
    rating: "4.9",
    sold: "170",
    soldValue: 170,
    position: "bottom",
    tone: "tint",
  },
  {
    id: "hong-dao-nang-som",
    key: "hongDaoNangSom",
    categoryKey: "roses",
    price: 370000,
    oldPrice: 430000,
    badge: true,
    rating: "4.8",
    sold: "310",
    soldValue: 310,
    position: "top",
    tone: "rose",
  },
];

export const featuredProducts = allProducts.slice(0, 4);

export const newArrivalProducts = allProducts.slice(4, 8);
