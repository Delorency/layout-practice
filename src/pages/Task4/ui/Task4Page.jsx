import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Task4Page.module.css';
import { initTask4 } from './task4Logic.js';

export const Task4Page = () => {
  useEffect(() => {
    initTask4();
  }, []);

  return (
    <div className="page page--lg">
      <Link to="/practice" className="back-link">← Назад к практикуму</Link>
      
      {/* Шапка */}
      <section className="page-head">
        <p className="eyebrow">Практикум · Задание 4</p>
        <h1 className="serif page-title">Работа с DOM</h1>
        <p className="page-subtitle">
          Демонстрация работы с DOM-деревом на чистом JavaScript. Все три части задания.
        </p>
      </section>
      
      {/* Раскладка */}
      <section className={styles.layout}>
        <section className={`panel padded padded--md ${styles.content}`}>
          {/* Задание 1 */}
          <div className={styles.taskBlock}>
            <h2 className="serif">1. Таблица</h2>
            <p className={styles.taskDesc}>Создание новой строки в таблице со случайной фразой.</p>
            
            <div className={styles.buttons}>
              <button id="btn-create-1" className={styles.btnPrimary}>Создать</button>
              <button id="btn-repaint-1" className={styles.btnSecondary}>Перекрасить</button>
              <button id="btn-reset-1" className={styles.btnReset}>Заново</button>
            </div>

            <div className={styles.outputBox}>
              <table className={styles.table}>
                <thead>
                  <tr><th>Латинский язык</th><th>Русский язык</th></tr>
                </thead>
                <tbody id="table-body-1"></tbody>
              </table>
            </div>
          </div>

          {/* Задание 2 */}
          <div className={styles.taskBlock}>
            <h2 className="serif">2. Блок div</h2>
            <p className={styles.taskDesc}>Создание параграфов с нумерацией, курсивом и подчеркиванием.</p>
            
            <div className={styles.buttons}>
              <button id="btn-create-2" className={styles.btnPrimary}>Создать</button>
              <button id="btn-repaint-2" className={styles.btnSecondary}>Перекрасить</button>
              <button id="btn-reset-2" className={styles.btnReset}>Заново</button>
            </div>

            <div id="rand" className={styles.randBox}></div>
          </div>
        </section>

        {/* Задание 3 */}
        <aside className={`panel padded padded--md ${styles.aside}`}>
          <h2 className="serif">3. Список</h2>
          <p className={styles.taskDesc}>Создание элементов многоуровневого списка.</p>
          
          <div className={styles.buttons}>
            <button id="btn-create-3" className={styles.btnPrimary}>Создать</button>
            <button id="btn-repaint-3" className={styles.btnSecondary}>Перекрасить</button>
            <button id="btn-reset-3" className={styles.btnReset}>Заново</button>
          </div>

          <ol id="list-3"></ol>
        </aside>
      </section>

      {/* Ссылки */}
      <section className="links-section">
        <div className="link-card">
          <h3>Условие задания</h3>
          <p>Ознакомиться с полным текстом задания можно в электронной среде.</p>
          <a href="https://dl.spbstu.ru/mod/assign/view.php?id=157077" target="_blank" rel="noreferrer" className="link">
            Открыть условие на DL →
          </a>
        </div>
      </section>
    </div>
  );
};
