import type { IconName } from "@/components/ui/Icon";

export type NavItem = {
  href: "/" | "/movies" | "/series" | "/search" | "/watchlist";
  label: string;
  icon: IconName;
};

export const HEADER_ITEMS: NavItem[] = [
  { href: "/movies", label: "Фильмы", icon: "film" },
  { href: "/series", label: "Сериалы", icon: "tv" },
  { href: "/watchlist", label: "Мой список", icon: "bookmark" },
];

export const TAB_ITEMS: NavItem[] = [
  { href: "/", label: "Главная", icon: "home" },
  { href: "/movies", label: "Фильмы", icon: "film" },
  { href: "/series", label: "Сериалы", icon: "tv" },
  { href: "/search", label: "Поиск", icon: "search" },
  { href: "/watchlist", label: "Мой список", icon: "bookmark" },
];
