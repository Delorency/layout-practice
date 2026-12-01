import { useEffect } from 'react';
import { Link } from 'react-router-dom';
import styles from './Task4Page.module.css';
import { initTask4 } from './task4Logic.js';

export const Task4Page = () => {
  useEffect(() => {
    initTask4();
  }, []);

  return (
    <div className={styles.container}>
      <Link to="/practice" className={styles.back}>← Назад к практикуму</Link>
      
      <div className={styles.header}>
        <p className={styles.eyebrow}>Практикум · Задание 4</p>
        <h1 className={styles.title}>Работа с DOM</h1>
        <p className={styles.subtitle}>
          Демонстрация работы с DOM-деревом на чистом JavaScript. Все три части задания.
        </p>
      </div>
      
      <div className={styles.layout}>
        <main className={styles.content}>
          {/* ЗАДАНИЕ 1 */}
          <div className={styles.taskBlock}>
            <h2>1. Таблица</h2>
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

          {/* ЗАДАНИЕ 2 */}
          <div className={styles.taskBlock} style={{ marginTop: '40px' }}>
            <h2>2. Блок div</h2>
            <p className={styles.taskDesc}>Создание параграфов с нумерацией, курсивом и подчеркиванием.</p>
            
            <div className={styles.buttons}>
              <button id="btn-create-2" className={styles.btnPrimary}>Создать</button>
              <button id="btn-repaint-2" className={styles.btnSecondary}>Перекрасить</button>
              <button id="btn-reset-2" className={styles.btnReset}>Заново</button>
            </div>

            <div id="rand" className={styles.randBox}></div>
          </div>
        </main>

        {/* ЗАДАНИЕ 3 */}
        <aside className={styles.aside}>
          <h2>3. Список</h2>
          <p className={styles.taskDesc}>Создание элементов многоуровневого списка.</p>
          
          <div className={styles.buttons}>
            <button id="btn-create-3" className={styles.btnPrimary}>Создать</button>
            <button id="btn-repaint-3" className={styles.btnSecondary}>Перекрасить</button>
            <button id="btn-reset-3" className={styles.btnReset}>Заново</button>
          </div>

          <ol id="list-3" className={styles.nestedList}></ol>
        </aside>
      </div>

      <section className={styles.linksSection}>
        <div className={styles.linkCard}>
          <h3>Условие задания</h3>
          <p>Ознакомиться с полным текстом задания можно в электронной среде.</p>
          <a href="https://dl.spbstu.ru/mod/assign/view.php?id=157077" target="_blank" rel="noreferrer" className={styles.link}>
            Открыть условие на DL →
          </a>
        </div>
      </section>
    </div>
  );
};