import { Link } from 'react-router-dom';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.footerInner}>
        
        {/* Логотип */}
        <div className={styles.brand}>
          <Link to="/" className={styles.logo}>
            <span className={styles.logoPeak}></span>
            <span className={styles.logoText}>КОСМОС</span>
          </Link>
        </div>

        {/* Ссылки */}
        <div className={styles.links}>
          <Link to="/galaxies">Галактики</Link>
          <Link to="/planets">Планеты</Link>
          <Link to="/practice">Практика</Link>
          <Link to="/task1">Задание 1</Link>
          <Link to="/task2">Задание 2</Link>
          <Link to="/task3">Задание 3</Link>
          <Link to="/task4">Задание 4</Link>
          <Link to="/task5">Задание 5</Link>
        </div>

        {/* Копирайт */}
        <div className={styles.copy}>
          <p>© 2026 Космический гид.</p>
          <p>Учебный проект.</p>
        </div>

      </div>
    </footer>
  );
};