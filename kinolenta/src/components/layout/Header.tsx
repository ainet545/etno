import Form from "next/form";
import Link from "next/link";
import { Icon } from "@/components/ui/Icon";
import { HEADER_ITEMS } from "@/lib/navigation";
import { NavLinks } from "./NavLinks";
import { ThemeToggle } from "./ThemeToggle";
import styles from "./Header.module.css";

export function Header() {
  return (
    <header className={styles.header}>
      <div className={styles.inner}>
        <Link href="/" className={styles.logo} aria-label="КиноЛента, на главную">
          Кино<span>Лента</span>
        </Link>
        <nav className={styles.nav} aria-label="Основная навигация">
          <NavLinks items={HEADER_ITEMS} />
        </nav>
        <Form action="/search" className={styles.search} role="search">
          <Icon name="search" size={18} />
          <input
            type="search"
            name="q"
            placeholder="Фильм, сериал или актёр"
            aria-label="Поиск"
            required
          />
        </Form>
        <ThemeToggle />
      </div>
    </header>
  );
}
