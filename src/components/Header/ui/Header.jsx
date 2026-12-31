import { useEffect, useRef, useState } from 'react';
import { Link, NavLink } from 'react-router-dom';
import styles from './Header.module.css';

export const Header = () => {
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const last = useRef(0);

  useEffect(() => {
    const onScroll = () => {
      setHidden(scrollY > last.current && scrollY > 80);
      last.current = scrollY;
    };
    addEventListener('scroll', onScroll, { passive: true });
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={styles.header} data-open={String(open)} data-hidden={String(hidden)}>
      {/* Логотип */}
      <Link to="/" className={styles.logo}>
        <span className={styles.logoPeak}></span>
        <span className={styles.logoText}>КОСМОС</span>
      </Link>

      {/* Меню для телефонов */}
      <button
        type="button"
        className={styles.burger}
        onClick={() => setOpen(!open)}
      >
        <span></span>
        <span></span>
        <span></span>
      </button>

      {/* Навигация */}
      <nav className={styles.nav} onClick={() => setOpen(false)}>
        <NavLink to="/" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>Главная</NavLink>
        <NavLink to="/galaxies" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>Галактики</NavLink>
        <NavLink to="/planets" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>Планеты</NavLink>
        <NavLink to="/practice" className={({ isActive }) => isActive ? `${styles.navLink} ${styles.active}` : styles.navLink}>Практика</NavLink>
      </nav>
    </header>
  );
};
