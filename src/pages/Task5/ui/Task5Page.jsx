import { useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import styles from './Task5Page.module.css';
import { initializeCatPuzzle } from './task5Logic.js';

/*
  Разметка статическая: детали и образец перечислены явно, как в обычном HTML.
  Вся логика пазла (координаты, повороты, перетаскивание) — в task5Logic.js.
*/
export const Task5Page = () => {
  const puzzleRef = useRef(null);

  useEffect(() => {
    if (puzzleRef.current) {
      return initializeCatPuzzle(puzzleRef.current);
    }
  }, []);

  return (
    <div className="page page--md">
      <Link to="/practice" className="back-link">← Назад к практикуму</Link>

      <section className="page-head page-head--compact">
        <p className="eyebrow">Практикум · Задание 5</p>
        <h1 className="serif page-title">Перетаскивание объектов</h1>
        <p className="page-subtitle">
          Соберите рыжего кота. Поверните детали и подведите их друг к другу, чтобы они соединились.
        </p>
      </section>

      <section className={`panel ${styles.puzzle}`} ref={puzzleRef}>
        {/* Скрытый спрайт с фигурами деталей: на него ссылаются и полотно, и образец */}
        <svg className={styles.catSprite} aria-hidden="true" focusable="false">
          <defs>
            <radialGradient id="cat-fur-body" cx="36%" cy="18%" r="92%">
              <stop offset="0" stopColor="#fb923c" />
              <stop offset="0.55" stopColor="#f97316" />
              <stop offset="1" stopColor="#c2410c" />
            </radialGradient>
            <radialGradient id="cat-fur-head" cx="34%" cy="24%" r="84%">
              <stop offset="0" stopColor="#fdba74" />
              <stop offset="0.5" stopColor="#f97316" />
              <stop offset="1" stopColor="#dc5a0a" />
            </radialGradient>

            {/* Хвост: тянется вправо и приподнимается на кончике */}
            <g id="cat-tail">
              <path
                d="M-40 -10 C-10 -13 14 -13 26 -16 C36 -19 44 -14 43 -6 C42 2 34 8 22 9 C4 11 -18 11 -40 10 Z"
                fill="url(#cat-fur-body)"
              />
            </g>

            {/* Туловище: купол сверху, скруглённый низ */}
            <g id="cat-body">
              <path
                d="M-60 12 C-60 -20 -33 -40 0 -40 C33 -40 60 -20 60 12 L60 18 Q60 40 38 40 L-38 40 Q-60 40 -60 18 Z"
                fill="url(#cat-fur-body)"
              />
            </g>

            {/* Голова: глаза со зрачками, нос и усы */}
            <g id="cat-head">
              <ellipse cx="0" cy="0" rx="42.5" ry="40" fill="url(#cat-fur-head)" />
              <ellipse cx="-19.5" cy="-2" rx="8.5" ry="8.5" fill="#22c55e" />
              <ellipse cx="19.5" cy="-2" rx="8.5" ry="8.5" fill="#22c55e" />
              <ellipse cx="-19.5" cy="-2" rx="2.6" ry="6" fill="#0f172a" />
              <ellipse cx="19.5" cy="-2" rx="2.6" ry="6" fill="#0f172a" />
              <circle cx="-22" cy="-5.5" r="1.7" fill="#ffffff" opacity="0.9" />
              <circle cx="17" cy="-5.5" r="1.7" fill="#ffffff" opacity="0.9" />
              <path d="M-5 12 Q0 10 5 12 Q5 17 0 20 Q-5 17 -5 12 Z" fill="#fca5a5" />
              <path
                d="M-36 14 L-16 10 M-36 20 L-16 19 M36 14 L16 10 M36 20 L16 19"
                fill="none"
                stroke="#ffffff"
                strokeWidth="1.4"
                strokeLinecap="round"
                opacity="0.9"
              />
            </g>

            {/* Ухо: треугольник со скруглёнными углами и внутренней частью */}
            <g id="cat-ear">
              <path d="M0 -13 L12 12 L-12 12 Z" fill="#ea580c" stroke="#ea580c" strokeWidth="4" strokeLinejoin="round" />
              <path d="M0 -5 L5.5 8 L-5.5 8 Z" fill="#f97316" />
            </g>

            {/* Лапка: подушечка */}
            <g id="cat-paw">
              <rect x="-18" y="-11" width="36" height="22" rx="11" fill="url(#cat-fur-body)" />
              <ellipse cx="0" cy="3.5" rx="8" ry="4.5" fill="#fdba74" />
            </g>
          </defs>
        </svg>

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
            className={styles.puzzleBoard + ' cat-puzzle-board'}
            role="group"
            aria-label="Поле для сборки кота"
            aria-describedby="cat-puzzle-instructions"
          >
            <div className={styles.puzzleLandscape} aria-hidden="true">
              <div className={styles.grass}></div>
              <div className={styles.sun}></div>
            </div>

            {/* Детали кота: координаты и повороты задаёт task5Logic.js */}
            <button
              className={styles.puzzlePiece + ' ' + styles.pieceTail}
              type="button"
              data-piece="tail"
              aria-label="Хвост"
            >
              <svg className={styles.pieceArt} viewBox="-50 -25 100 50" aria-hidden="true" focusable="false">
                <use href="#cat-tail" />
              </svg>
            </button>

            <button
              className={styles.puzzlePiece + ' ' + styles.pieceBody}
              type="button"
              data-piece="body"
              aria-label="Туловище"
            >
              <svg className={styles.pieceArt} viewBox="-70 -50 140 100" aria-hidden="true" focusable="false">
                <use href="#cat-body" />
              </svg>
            </button>

            <button
              className={styles.puzzlePiece + ' ' + styles.pieceHead}
              type="button"
              data-piece="head"
              aria-label="Голова"
            >
              <svg className={styles.pieceArt} viewBox="-52.5 -50 105 100" aria-hidden="true" focusable="false">
                <use href="#cat-head" />
              </svg>
            </button>

            <button
              className={styles.puzzlePiece + ' ' + styles.pieceEar}
              type="button"
              data-piece="earL"
              aria-label="Левое ухо"
            >
              <svg className={styles.pieceArt} viewBox="-25 -25 50 50" aria-hidden="true" focusable="false">
                <use href="#cat-ear" />
              </svg>
            </button>

            <button
              className={styles.puzzlePiece + ' ' + styles.pieceEar}
              type="button"
              data-piece="earR"
              aria-label="Правое ухо"
            >
              <svg className={styles.pieceArt} viewBox="-25 -25 50 50" aria-hidden="true" focusable="false">
                <use href="#cat-ear" />
              </svg>
            </button>

            <button
              className={styles.puzzlePiece + ' ' + styles.piecePaw}
              type="button"
              data-piece="pawL"
              aria-label="Левая лапка"
            >
              <svg className={styles.pieceArt} viewBox="-25 -20 50 40" aria-hidden="true" focusable="false">
                <use href="#cat-paw" />
              </svg>
            </button>

            <button
              className={styles.puzzlePiece + ' ' + styles.piecePaw}
              type="button"
              data-piece="pawR"
              aria-label="Правая лапка"
            >
              <svg className={styles.pieceArt} viewBox="-25 -20 50 40" aria-hidden="true" focusable="false">
                <use href="#cat-paw" />
              </svg>
            </button>
          </div>

          <figure className={styles.puzzleExample}>
            {/* Образец: те же фигуры, расставленные по своим местам */}
            <svg
              className={styles.exampleCat}
              viewBox="-68 -123 200 180"
              aria-label="Образец собранного кота"
            >
              <use href="#cat-tail" transform="translate(80 0)" />
              <use href="#cat-body" />
              <use href="#cat-head" transform="translate(0 -70)" />
              <use href="#cat-ear" transform="translate(-25 -100)" />
              <use href="#cat-ear" transform="translate(25 -100)" />
              <use href="#cat-paw" transform="translate(-34 38)" />
              <use href="#cat-paw" transform="translate(34 38)" />
            </svg>
            <figcaption>Образец</figcaption>
          </figure>
        </div>

        <p className={styles.puzzleKeyboard}>
          С клавиатуры: Tab выбирает деталь, стрелки перемещают, R (К) поворачивает.
        </p>
      </section>

      <section className="links-section">
        <div className="link-card">
          <h3>Условие задания</h3>
          <p>Ознакомиться с полным текстом задания можно в электронной среде.</p>
          <a href="https://dl.spbstu.ru/mod/assign/view.php?id=175703" target="_blank" rel="noreferrer" className="link">
            Открыть условие на DL →
          </a>
        </div>
      </section>
    </div>
  );
};
