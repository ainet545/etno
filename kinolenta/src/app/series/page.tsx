import type { Metadata } from "next";
import { Notice } from "@/components/ui/Notice";

export const metadata: Metadata = { title: "Сериалы" };

export default function SeriesPage() {
  return <Notice title="Сериалы" text="Каталог сериалов скоро появится." />;
}
