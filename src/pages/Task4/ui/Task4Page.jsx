import { useState, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Task4Page.module.css';
import { phrasesData } from './phrases.js';
import { getRandomPhrase, makeEvenRowsBold } from './task4Logic.js';

export const Task4Page = () => {
  // Состояния для 1 задания (Таблица)
  const [phrases1, setPhrases1] = useState([...phrasesData]);
  const [history1, setHistory1] = useState([]);
  const tableRef = useRef(null);

  // Состояния для 2 задания (div с p)
  const [phrases2, setPhrases2] = useState([...phrasesData]);
  const [history2, setHistory2] = useState([]);
  const divRef = useRef(null);

  // Состояния для 3 задания (Список)
  const [phrases3, setPhrases3] = useState([...phrasesData]);
  const [history3, setHistory3] = useState([]);
  const listRef = useRef(null);

  const handleCreate = (phrases, setPhrases, history, setHistory) => {
    const result = getRandomPhrase(phrases);
    if (!result) {
      alert("Фразы закончились");
      return;
    }
    setPhrases(result.remaining);
    setHistory([...history, result.selected]);
  };

  const handleReset = (setPhrases, setHistory) => {
    setPhrases([...phrasesData]);
    setHistory([]);
  };

  return (
    <div className={styles.container}>
      <Link to="/practice" className={styles.back}>← Назад к практикуму</Link>
      
      <div className={styles.header}>
        <p className={styles.eyebrow}>Практикум · Задание 4</p>
        <h1 className={styles.title}>Работа с DOM</h1>
        <p className={styles.subtitle}>
          Демонстрация работы с DOM-деревом. Таблица и блок div в контенте, список в aside.
        </p>
      </div>
      
      <div className={styles.layout}>
        {/* Основной контент (Content) - Задания 1 и 2 */}
        <main className={styles.content}>
          {/* ЗАДАНИЕ 1 */}
          <div className={styles.taskBlock}>
            <h2>1. Таблица</h2>
            <p className={styles.taskDesc}>Создание новой строки в таблице со случайной фразой.</p>
            
            <div className={styles.buttons}>
              <button className={styles.btnPrimary} onClick={() => handleCreate(phrases1, setPhrases1, history1, setHistory1)}>
                Создать
              </button>
              <button className={styles.btnSecondary} onClick={() => makeEvenRowsBold(tableRef.current, 'tr')}>
                Перекрасить
              </button>
              <button className={styles.btnReset} onClick={() => handleReset(setPhrases1, setHistory1)}>
                Заново
              </button>
            </div>

            <div className={styles.outputBox}>
              <table className={styles.table}>
                <thead>
                  <tr><th>Латинский язык</th><th>Русский язык</th></tr>
                </thead>
                <tbody ref={tableRef}>
                  {history1.map((item, index) => (
                    <tr key={index} className={(index + 1) % 2 === 0 ? 'class1' : 'class2'}>
                      <td>{item.la}</td>
                      <td>{item.ru}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {history1.length === 0 && <span className={styles.empty}>Таблица пуста</span>}
            </div>
          </div>

          {/* ЗАДАНИЕ 2 */}
          <div className={styles.taskBlock} style={{ marginTop: '40px' }}>
            <h2>2. Блок div</h2>
            <p className={styles.taskDesc}>Создание параграфов с нумерацией, курсивом и подчеркиванием.</p>
            
            <div className={styles.buttons}>
              <button className={styles.btnPrimary} onClick={() => handleCreate(phrases2, setPhrases2, history2, setHistory2)}>
                Создать
              </button>
              <button className={styles.btnSecondary} onClick={() => makeEvenRowsBold(divRef.current, 'p')}>
                Перекрасить
              </button>
              <button className={styles.btnReset} onClick={() => handleReset(setPhrases2, setHistory2)}>
                Заново
              </button>
            </div>

            <div id="rand" ref={divRef} className={styles.randBox}>
              {history2.map((item, index) => (
                <p key={index} className={(index + 1) % 2 === 0 ? 'class1' : 'class2'}>
                  <span className={styles.underlined}>n={index}</span>
                  <span className={styles.italic}>«{item.la}»</span> — {item.ru}
                </p>
              ))}
              {history2.length === 0 && <span className={styles.empty}>Блок пуст</span>}
            </div>
          </div>
        </main>

        {/* Боковая панель (Aside) - Задание 3 */}
        <aside className={styles.aside}>
          <h2>3. Список</h2>
          <p className={styles.taskDesc}>Создание элементов многоуровневого списка.</p>
          
          <div className={styles.buttons}>
            <button className={styles.btnPrimary} onClick={() => handleCreate(phrases3, setPhrases3, history3, setHistory3)}>
              Создать
            </button>
            <button className={styles.btnSecondary} onClick={() => makeEvenRowsBold(listRef.current, 'li.top-level')}>
              Перекрасить
            </button>
            <button className={styles.btnReset} onClick={() => handleReset(setPhrases3, setHistory3)}>
              Заново
            </button>
          </div>

          <ol className={styles.nestedList} ref={listRef}>
            {history3.map((item, index) => (
              <li key={index} className={`top-level ${(index + 1) % 2 === 0 ? 'class1' : 'class2'}`}>
                <span className={styles.italic}>«{item.la}»</span>
                <ul>
                  <li className={styles.russian}>{item.ru}</li>
                </ul>
              </li>
            ))}
          </ol>
          {history3.length === 0 && <span className={styles.empty}>Список пуст</span>}
        </aside>
      </div>

      <section className={styles.linksSection}>
        <div className={styles.linkCard}>
          <h3>Условие задания</h3>
          <p>Ознакомиться с полным текстом задания можно в электронной среде.</p>
          <a href="https://dl.spbstu.ru/mod/assign/view.php?id=172887" target="_blank" rel="noreferrer" className={styles.link}>
            Открыть условие на DL →
          </a>
        </div>
      </section>
    </div>
  );
};