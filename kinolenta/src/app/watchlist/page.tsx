import type { Metadata } from "next";
import { Notice } from "@/components/ui/Notice";

export const metadata: Metadata = { title: "Мой список" };

export default function WatchlistPage() {
  return <Notice title="Мой список" text="Здесь будут фильмы и сериалы, которые вы сохраните." />;
}
