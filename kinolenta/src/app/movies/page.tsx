import type { Metadata } from "next";
import { Notice } from "@/components/ui/Notice";

export const metadata: Metadata = { title: "Фильмы" };

export default function MoviesPage() {
  return <Notice title="Фильмы" text="Каталог фильмов скоро появится." />;
}
