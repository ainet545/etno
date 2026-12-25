import styles from "./Footer.module.css";

export function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.inner}>
        <p>
          Данные и изображения:{" "}
          <a href="https://www.themoviedb.org" target="_blank" rel="noopener noreferrer">
            TMDB
          </a>
          . Сайт использует API TMDB, но не одобрен и не сертифицирован TMDB.
        </p>
        <p>Здесь только информация и официальные трейлеры.</p>
      </div>
    </footer>
  );
}
