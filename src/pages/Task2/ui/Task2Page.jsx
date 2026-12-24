import { Link } from 'react-router-dom';
import styles from './Task2Page.module.css';
import './pic.css';

export const Task2Page = () => {
  return (
    <div className="page">
      <Link to="/practice" className="back-link">← Назад к практикуму</Link>
      
      {/* Шапка */}
      <section className="page-head">
        <p className="eyebrow">Практикум · Задание 2</p>
        <h1 className="serif page-title">Рисунок на CSS</h1>
        <p className="page-subtitle">
          Создание графического изображения собаки на коробке исключительно 
          средствами каскадных таблиц стилей.
        </p>
      </section>
      
      {/* Контент */}
      <section className={`panel padded ${styles.content}`}>
        <h2 className="serif section-title">Описание работы</h2>
        <p>
          В рамках задания необходимо было создать рисунок с помощью стилевой таблицы <code>pic.css</code>. 
          Базовый размер рисунка — 200х200 пикселей. Изображение размещено в контентной части страницы.
        </p>
        
        <div className="pic-container">
          <div className="box-base"></div>
          <div className="box">
            <div className="box-lines">
              <div className="box-line"></div>
              <div className="box-line"></div>
              <div className="box-line"></div>
            </div>
            <div className="box-triangles">
              <div className="box-triangle"></div>
              <div className="box-triangle"></div>
              <div className="box-triangle"></div>
            </div>
          </div>
          
          <div className="dog">
            <div className="dog-head">
              <div className="dog-snout"></div>
              <div className="dog-nose"></div>
              <div className="dog-eye"></div>
              <div className="dog-ear"></div>
            </div>
            
            <div className="dog-body"></div>

            <div className="dog-limbs">
              <div className="dog-legs">
                <div className="dog-leg"></div>
                <div className="dog-leg"></div>
              </div>
              
              <div className="dog-paws">
                <div className="dog-paw"></div>
                <div className="dog-paw"></div>
              </div>
            </div>

            <div className="dog-tail"></div>
          </div>
        </div>
      </section>

      {/* Ссылки */}
      <section className="links-section">
        <div className="link-card">
          <h3>Условие задания</h3>
          <p>Ознакомиться с полным текстом задания можно в электронной среде.</p>
          <a 
            href="https://dl.spbstu.ru/mod/assign/view.php?id=157030" 
            target="_blank" 
            rel="noreferrer" 
            className="link"
          >
            Открыть условие на DL →
          </a>
        </div>
      </section>

    </div>
  );
};
