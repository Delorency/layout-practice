import { Link } from 'react-router-dom';
import styles from './Task1Page.module.css';

export const Task1Page = () => {
  return (
    <div className={styles.container}>
      <Link to="/practice" className={styles.back}>← Назад к практикуму</Link>
      
      <div className={styles.header}>
        <p className={styles.eyebrow}>Практикум · Задание 1</p>
        <h1 className={styles.title}>Верстка сайта</h1>
        <p className={styles.subtitle}>
          Учебный проект «Космический гид» — адаптивный SPA, посвященный изучению 
          Солнечной системы и глубокого космоса.
        </p>
      </div>
      
      <div className={styles.content}>
        {/* Блок 1: Что посмотреть */}
        <section className={styles.section}>
          <h2 className={styles.sectionTitle}>Что реализовано на сайте</h2>
          <ul className={styles.featureList}>
            <li>
              <strong>Главная</strong> — знакомство с космосом, статистика Вселенной и карточки объектов.
            </li>
            <li>
              <strong>Галактики</strong> — статья о глубоком космосе, туманностях и черных дырах с внешними ссылками.
            </li>
            <li>
              <strong>Планеты</strong> — подробный гид по 8 планетам Солнечной системы.
            </li>
            <li>
              <strong>Практикум</strong> — служебный раздел со всеми выполненными заданиями.
            </li>
          </ul>
        </section>

        {/* Блок 2: Статистика (Карточки) */}
        <section className={styles.statsGrid}>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>300+</span>
            <span className={styles.statLabel}>слов текста<br/>на главной</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>5</span>
            <span className={styles.statLabel}>изображений<br/>в контенте</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>28×28</span>
            <span className={styles.statLabel}>размер CSS<br/>логотипа</span>
          </div>
          <div className={styles.statCard}>
            <span className={styles.statNumber}>100%</span>
            <span className={styles.statLabel}>адаптивная<br/>верстка</span>
          </div>
        </section>
      </div>
      <section className={styles.linksSection}>
        <div className={styles.linkCard}>
          <h3>Исходный код и хостинг</h3>
          <p>Сайт собран, оптимизирован и выложен на GitHub.</p>
          
          <a 
            href="https://github.com/Delorency/layout-practice" 
            target="_blank" 
            rel="noreferrer" 
            className={styles.link}
          >
            Открыть исходники на GitHub →
          </a>
          
          <a 
            href="https://delorency.github.io/layout-practice/" 
            target="_blank" 
            rel="noreferrer" 
            className={styles.link}
            style={{ marginTop: '10px' }}
          >
            Открыть сайт на GitHub Pages →
          </a>
        </div>
        
        <div className={styles.linkCard}>
          <h3>Условие задания</h3>
          <p>Ознакомиться с полным текстом задания можно в электронной среде.</p>
          <a 
            href="https://dl.spbstu.ru/mod/assign/view.php?id=172883" 
            target="_blank" 
            rel="noreferrer" 
            className={styles.link}
          >
            Открыть условие на DL →
          </a>
        </div>
      </section>
    </div>
  );
};