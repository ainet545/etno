import type { Metadata } from "next";
import Link from "next/link";
import { Notice } from "@/components/ui/Notice";
import button from "@/styles/button.module.css";

export const metadata: Metadata = { title: "Страница не найдена" };

export default function NotFound() {
  return (
    <Notice title="Такой страницы нет" text="Возможно, ссылка устарела или в адресе опечатка.">
      <Link href="/" className={button.primary}>
        На главную
      </Link>
    </Notice>
  );
}
