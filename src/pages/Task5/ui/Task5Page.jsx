import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Task5Page.module.css';
import { initializeCatPuzzle } from './task5Logic.js';
import { CAT_PARTS, CAT_VIEW_BOX, CatArt, CatSprite } from './catParts.jsx';

export const Task5Page = () => {
  const puzzleRef = useRef(null);

  useEffect(() => {
    if (puzzleRef.current) {
      return initializeCatPuzzle(puzzleRef.current);
    }
  }, []);

  return (
    <div className={styles.container}>
      <Link to="/practice" className={styles.back}>← Назад к практикуму</Link>
      
      <div className={styles.header}>
        <p className={styles.eyebrow}>Практикум · Задание 5</p>
        <h1 className={styles.title}>Перетаскивание объектов</h1>
        <p className={styles.subtitle}>
          Соберите рыжего кота. Поверните детали и подведите их друг к другу, чтобы они соединились.
        </p>
      </div>

      <div className={styles.puzzle} ref={puzzleRef}>
        <CatSprite />

        <p className={styles.puzzleIntro} id="cat-puzzle-instructions">
          Соберите кота в любом месте поля. Поверните детали и подведите их друг к другу, чтобы они соединились.
        </p>

        <div className={styles.puzzleToolbar}>
          <button type="button" data-rotate>
            ↻ Повернуть на 90°
          </button>
          <output className={styles.puzzleStatus} data-status />
          <button type="button" data-reset>
            Начать заново
          </button>
        </div>

        <div className={styles.puzzleStage}>
          <div
            className={`${styles.puzzleBoard} cat-puzzle-board`}
            role="group"
            aria-label="Поле для сборки кота"
            aria-describedby="cat-puzzle-instructions"
          >
            <div className={styles.puzzleLandscape} aria-hidden="true">
              <div className={styles.grass}></div>
              <div className={styles.sun}></div>
            </div>

            {CAT_PARTS.map(({ id, art, label, viewBox, size }) => (
              <button
                key={id}
                className={`${styles.puzzlePiece} ${styles[size]}`}
                type="button"
                data-piece={id}
                aria-label={label}
              >
                <CatArt art={art} viewBox={viewBox} className={styles.pieceArt} />
              </button>
            ))}
          </div>

          <figure className={styles.puzzleExample}>
            <svg
              className={styles.exampleCat}
              viewBox={CAT_VIEW_BOX}
              aria-label="Образец собранного кота"
            >
              {CAT_PARTS.map(({ id, art, dx, dy }) => (
                <use key={id} href={`#cat-${art}`} transform={`translate(${dx} ${dy})`} />
              ))}
            </svg>
            <figcaption>Образец</figcaption>
          </figure>
        </div>

        <p className={styles.puzzleKeyboard}>
          С клавиатуры: Tab выбирает деталь, стрелки перемещают, R (К) поворачивает.
        </p>
      </div>

      <section className={styles.linksSection}>
        <div className={styles.linkCard}>
          <h3>Условие задания</h3>
          <p>Ознакомиться с полным текстом задания можно в электронной среде.</p>
          <a href="https://dl.spbstu.ru/mod/assign/view.php?id=157079" target="_blank" rel="noreferrer" className={styles.link}>
            Открыть условие на DL →
          </a>
        </div>
      </section>
    </div>
  );
};
