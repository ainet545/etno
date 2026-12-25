import type { ReactNode } from "react";
import styles from "./Notice.module.css";

type Props = { title: string; text: string; children?: ReactNode };

// Экран с заголовком, пояснением и действием: пусто, ошибка, 404.
export function Notice({ title, text, children }: Props) {
  return (
    <section className={styles.notice}>
      <h1>{title}</h1>
      <p>{text}</p>
      {children && <div className={styles.actions}>{children}</div>}
    </section>
  );
}
