"use client";

import { useLayoutEffect } from "react";
import { Icon } from "@/components/ui/Icon";
import { THEME_KEY } from "@/lib/theme";
import styles from "./ThemeToggle.module.css";

export function ThemeToggle() {
  // В режиме разработки React сбрасывает атрибуты <html>: возвращаем тему.
  useLayoutEffect(() => {
    try {
      if (localStorage.getItem(THEME_KEY) === "light") {
        document.documentElement.dataset.theme = "light";
      }
    } catch {}
  }, []);

  function toggle() {
    const root = document.documentElement;
    const next = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = next;
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {}
  }

  return (
    <button type="button" className={styles.toggle} onClick={toggle} aria-label="Сменить тему">
      <span className={styles.sun}>
        <Icon name="sun" />
      </span>
      <span className={styles.moon}>
        <Icon name="moon" />
      </span>
    </button>
  );
}
