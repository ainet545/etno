"use client";

import { useEffect } from "react";
import { Notice } from "@/components/ui/Notice";
import button from "@/styles/button.module.css";

export default function ErrorPage({ error, retry }: { error: unknown; retry: () => void }) {
  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <Notice
      title="Не удалось открыть страницу"
      text="Проверьте подключение к интернету и попробуйте ещё раз."
    >
      <button type="button" className={button.primary} onClick={() => retry()}>
        Попробовать снова
      </button>
    </Notice>
  );
}
