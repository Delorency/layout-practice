import { Link } from 'react-router-dom';
import styles from './PracticePage.module.css';

export const PracticePage = () => {
  return (
    <div className={styles.container}>
      
      <div className={styles.header}>
        <p className={styles.eyebrow}>Учебный курс · Веб-разработка</p>
        <h1 className={styles.title}>Практикум</h1>
        <p className={styles.subtitle}>
          Выполненные практические задания по верстке и работе с каскадными 
          таблицами стилей.
        </p>
      </div>

      <div className={styles.tasksGrid}>
        
        <Link to="/task1" className={styles.taskCard}>
          <div className={styles.cardTop}>
            <span className={styles.taskNumber}>Задание 1</span>
          </div>
          <h2>Верстка сайта</h2>
          <p>Разработка адаптивного SPA-сайта на тему «Космический гид» с использованием React, CSS-модулей и Grid/Flexbox.</p>
          <span className={styles.arrow}>Перейти к заданию →</span>
        </Link>

        <Link to="/task2" className={styles.taskCard}>
          <div className={styles.cardTop}>
            <span className={styles.taskNumber}>Задание 2</span>
            <span className={styles.badge}>Вариант 1</span>
          </div>
          <h2>Рисунок на CSS</h2>
          <p>Создание графического изображения (собака на коробке) исключительно средствами стилевой таблицы pic.css.</p>
          <span className={styles.arrow}>Перейти к заданию →</span>
        </Link>

        <Link to="/task3" className={styles.taskCard}>
          <div className={styles.cardTop}>
            <span className={styles.taskNumber}>Задание 3</span>
            <span className={styles.badge}>Вариант 1</span>
          </div>
          <h2>Интерактивная сцена</h2>
          <p>Создание анимации превращения лягушки в принцессу с использованием transition и transform.</p>
          <span className={styles.arrow}>Перейти к заданию →</span>
        </Link>

        <Link to="/task4" className={styles.taskCard}>
          <div className={styles.cardTop}>
            <span className={styles.taskNumber}>Задание 4</span>
            <span className={styles.badge}>Вариант 3</span>
          </div>
          <h2>Работа с DOM</h2>
          <p>Демонстрация работы с DOM-деревом на чистом JavaScript. Все три части задания.</p>
          <span className={styles.arrow}>Перейти к заданию →</span>
        </Link>

        <Link to="/task5" className={styles.taskCard}>
          <div className={styles.cardTop}>
            <span className={styles.taskNumber}>Задание 5</span>
            <span className={styles.badge}>Вариант 2</span>
          </div>
          <h2>Перетаскивание объектов</h2>
          <p>Сборка животного из фигур с помощью кастомного Drag & Drop на Pointer Events.</p>
          <span className={styles.arrow}>Перейти к заданию →</span>
        </Link>

      </div>
    </div>
  );
};