import Link from "next/link";
import { Notice } from "@/components/ui/Notice";
import button from "@/styles/button.module.css";

export default function HomePage() {
  return (
    <Notice
      title="Что посмотрим сегодня?"
      text="Фильмы и сериалы с рейтингами, трейлерами и вашим личным списком."
    >
      <Link href="/movies" className={button.primary}>
        Выбрать фильм
      </Link>
      <Link href="/series" className={button.secondary}>
        Выбрать сериал
      </Link>
    </Notice>
  );
}
