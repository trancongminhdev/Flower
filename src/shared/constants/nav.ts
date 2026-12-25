export type SiteNavKey =
  | "home"
  | "occasions"
  | "collections"
  | "story"
  | "contact";

export interface SiteNavItem {
  key: SiteNavKey;
  pathname: string;
  hash?: string;
  sectionId: string;
}

export const SITE_NAV: SiteNavItem[] = [
  { key: "home", pathname: "/", sectionId: "top" },
  { key: "occasions", pathname: "/", hash: "dip-tang", sectionId: "dip-tang" },
  { key: "collections", pathname: "/collections", sectionId: "san-pham" },
  { key: "story", pathname: "/", hash: "cau-chuyen", sectionId: "cau-chuyen" },
  { key: "contact", pathname: "/", hash: "lien-he", sectionId: "lien-he" },
];
