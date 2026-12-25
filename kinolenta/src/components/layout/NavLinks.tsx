"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { Icon } from "@/components/ui/Icon";
import type { NavItem } from "@/lib/navigation";

type Props = { items: NavItem[]; withIcons?: boolean };

// На страницах вида /movie/[id] адрес неизвестен при сборке, поэтому
// сначала отдаём те же ссылки без подсветки текущего раздела.
export function NavLinks(props: Props) {
  return (
    <Suspense fallback={<Links {...props} pathname={null} />}>
      <ActiveLinks {...props} />
    </Suspense>
  );
}

function ActiveLinks(props: Props) {
  return <Links {...props} pathname={usePathname()} />;
}

function Links({ items, withIcons, pathname }: Props & { pathname: string | null }) {
  return items.map(({ href, label, icon }) => (
    <Link key={href} href={href} aria-current={pathname === href ? "page" : undefined}>
      {withIcons && <Icon name={icon} />}
      {label}
    </Link>
  ));
}
