import { TAB_ITEMS } from "@/lib/navigation";
import { NavLinks } from "./NavLinks";
import styles from "./TabBar.module.css";

export function TabBar() {
  return (
    <nav className={styles.bar} aria-label="Разделы сайта">
      <NavLinks items={TAB_ITEMS} withIcons />
    </nav>
  );
}
