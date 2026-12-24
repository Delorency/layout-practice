import { Link } from 'react-router-dom';
import styles from './Task3Page.module.css';
import manImg from '../../../assets/man.png';
import frogImg from '../../../assets/frog.png';
import womanImg from '../../../assets/woman.png';

export const Task3Page = () => {
  return (
    <div className={styles.container}>
      <Link to="/practice" className={styles.back}>← Назад к практикуму</Link>
      
      <div className={styles.header}>
        <p className={styles.eyebrow}>Практикум · Задание 3</p>
        <h1 className={styles.title}>Flexbox-анимация</h1>
        <p className={styles.subtitle}>
          Демонстрация работы Flexbox и CSS-переходов (transition/transform).
        </p>
      </div>
      
      <div className={styles.content}>
        <h2>Описание работы</h2>
        <p>
          Наведите курсор на сцену, чтобы увидеть, как лягушка подползает к персонажу. 
          Зажмите мышь (кликните) на сцене, чтобы лягушка превратилась в принцессу.
        </p>
        
        <div className={styles.flexWrapper}>
          <div className={styles.flexbox} tabIndex={0}>
            
            <div className={styles.manBox}>
              <img src={manImg} alt="Мужчина" className={styles.manImage} />
              <span className={styles.speechBubble}>Ты кто?</span>
            </div>

            <div className={styles.magicBox}>
              <img src={frogImg} alt="Лягушка" className={styles.frogImage} />
              <img src={womanImg} alt="Принцесса" className={styles.womanImage} />
              <span className={styles.womanLabel}>Принцесса</span>
            </div>
            
          </div>
        </div>

        <p className={styles.hint}>
          При наведении лягушка перемещается с помощью <code>transform: translateX</code>, 
          а при клике срабатывает свойство <code>flex</code> и поворот.
        </p>
      </div>

      <section className={styles.linksSection}>
        <div className={styles.linkCard}>
          <h3>Условие задания</h3>
          <p>Ознакомиться с полным текстом задания можно в электронной среде.</p>
          <a 
            href="https://dl.spbstu.ru/mod/assign/view.php?id=172885" 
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