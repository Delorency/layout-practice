import styles from './Task5Page.module.css';

/*
  Единое описание деталей кота.
  Здесь же лежат смещения (dx, dy) относительно центра туловища, поэтому
  полотно сборки, образец и логика пазла всегда совпадают.
  Координаты — в пикселях макета поля 760×440, начало координат детали в (0, 0).
*/
export const CAT_PARTS = [
  { id: 'tail', art: 'tail', label: 'Хвост', viewBox: '-50 -25 100 50', size: 'pieceTail', dx: 80, dy: 0 },
  { id: 'body', art: 'body', label: 'Туловище', viewBox: '-70 -50 140 100', size: 'pieceBody', dx: 0, dy: 0 },
  { id: 'head', art: 'head', label: 'Голова', viewBox: '-52.5 -50 105 100', size: 'pieceHead', dx: 0, dy: -70 },
  { id: 'earL', art: 'ear', label: 'Левое ухо', viewBox: '-25 -25 50 50', size: 'pieceEar', dx: -25, dy: -100 },
  { id: 'earR', art: 'ear', label: 'Правое ухо', viewBox: '-25 -25 50 50', size: 'pieceEar', dx: 25, dy: -100 },
  { id: 'pawL', art: 'paw', label: 'Левая лапка', viewBox: '-25 -20 50 40', size: 'piecePaw', dx: -34, dy: 38 },
  { id: 'pawR', art: 'paw', label: 'Правая лапка', viewBox: '-25 -20 50 40', size: 'piecePaw', dx: 34, dy: 38 },
];

// Границы собранного кота — для viewBox образца
export const CAT_VIEW_BOX = '-68 -123 200 180';

export const CatArt = ({ art, viewBox, className }) => (
  <svg className={className} viewBox={viewBox} aria-hidden="true" focusable="false">
    <use href={`#cat-${art}`} />
  </svg>
);

/* Скрытый спрайт с фигурами деталей: на него ссылаются и полотно, и образец */
export const CatSprite = () => (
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
);
