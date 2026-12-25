import type { Metadata } from "next";
import { Suspense } from "react";
import { Notice } from "@/components/ui/Notice";

export const metadata: Metadata = { title: "Поиск" };

const TEXT = "Поиск по фильмам, сериалам и актёрам скоро появится.";

export default function SearchPage({ searchParams }: PageProps<"/search">) {
  return (
    <Suspense fallback={<Notice title="Поиск" text={TEXT} />}>
      <Results searchParams={searchParams} />
    </Suspense>
  );
}

async function Results({ searchParams }: Pick<PageProps<"/search">, "searchParams">) {
  const { q } = await searchParams;
  const query = typeof q === "string" ? q.trim() : "";
  return <Notice title={query ? `Поиск: «${query}»` : "Поиск"} text={TEXT} />;
}
