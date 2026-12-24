import { Link } from 'react-router-dom';
import styles from './HomePage.module.css';
import spaceImg from '../../../assets/space.jpg';
import galaxyImg from '../../../assets/galaxy.jpg';
import solarImg from '../../../assets/solar-system.jpg';
import nebulaImg from '../../../assets/nebula.jpg';

export const HomePage = () => {
  return (
    <div className={styles.homeContainer}>
      
      {/* Hero */}
      <section className={styles.hero}>
        <div className={styles.heroContent}>
          <p className="eyebrow">Галактика Млечный Путь · Солнечная система</p>
          <h1 className="serif page-title page-title--xl">Космос.<br/>Между звездами и планетами.</h1>
          <p className="page-subtitle page-subtitle--light page-subtitle--mb">
            Пространство, где рождаются звезды, сталкиваются галактики и вращаются планеты. 
            Познакомимся с местом, которое мы называем домом во Вселенной, и узнаем, 
            какие тайны скрывает бескрайний космос.
          </p>
          <div className={styles.actions}>
            <Link className={styles.button} to="/planets">
              Изучить планеты →
            </Link>
            <Link className={styles.secondary} to="/galaxies">
              Мир галактик
            </Link>
          </div>
        </div>
      </section>

      {/* О Вселенной */}
      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <p className="eyebrow">Основы мироздания</p>
          <h2 className={`serif section-heading ${styles.sectionTitle}`}>Бескрайние просторы Вселенной</h2>
          <p className="text-lead">
            Возраст Вселенной составляет около 13,8 миллиардов лет. За это время из плотного горячего 
            состояния она расширилась до невероятных размеров. Сегодня мы знаем, что космос состоит 
            не только из привычных нам звезд и планет, но и из загадочной темной материи и темной энергии. 
            Ученые продолжают исследовать эти загадочные субстанции, которые составляют большую часть массы Вселенной.
          </p>
          <a href="https://ru.wikipedia.org/wiki/Вселенная" target="_blank" rel="noreferrer" className="link link--plain">О масштабах — в энциклопедии</a>
        </div>

        <dl className={styles.timeline}>
          <div className={styles.timelineItem}>
            <dt className="serif"><span>13.8</span> млрд лет</dt>
            <dd className="text-note">Возраст Вселенной с момента Большого взрыва. За это время она прошла путь от раскаленной плазмы до сложных структур из галактик и звезд.</dd>
          </div>
          <div className={styles.timelineItem}>
            <dt className="serif"><span>2</span> трлн</dt>
            <dd className="text-note">Примерное количество галактик в наблюдаемой Вселенной. Каждая из них содержит миллионы или даже миллиарды звездных систем.</dd>
          </div>
          <div className={styles.timelineItem}>
            <dt className="serif"><span>8</span> планет</dt>
            <dd className="text-note">Вращаются вокруг нашего Солнца в Солнечной системе. Четыре из них — скалистые миры, а остальные — газовые и ледяные гиганты.</dd>
          </div>
        </dl>
      </section>

      {/* Объекты */}
      <section className={styles.section}>
        <div className={styles.sectionHeadingSplit}>
          <div>
            <p className="eyebrow">Объекты глубокого космоса</p>
            <h2 className={`serif section-heading ${styles.sectionTitle}`}>У каждого объекта свой характер</h2>
          </div>
          <Link to="/galaxies" className="link link--plain">Все галактики →</Link>
        </div>
        <p className={`text-lead ${styles.sectionLead}`}>
          Галактики, звезды и планеты — это не просто безмолвные камни в пустоте. 
          Каждый объект во Вселенной уникален и хранит свою историю, полную загадок и открытий.
        </p>
        
        <div className={styles.cards}>
          <article className={styles.card}>
            <div className={`image-frame ${styles.imageWrapper}`}>
              <img src={galaxyImg} alt="Млечный Путь" className={`image-cover ${styles.cardImage}`} />
            </div>
            <h3 className="serif card-title">Наш космический адрес</h3>
            <p className="text-small">Солнечная система находится в одном из спиральных рукавов Млечного Пути, на расстоянии 26 000 световых лет от центра нашей галактики.</p>
          </article>
          <article className={styles.card}>
            <div className={`image-frame ${styles.imageWrapper}`}>
              <img src={solarImg} alt="Солнце" className={`image-cover ${styles.cardImage}`} />
            </div>
            <h3 className="serif card-title">Звезда по имени Солнце</h3>
            <p className="text-small">В центре нашей системы находится желтый карлик, который содержит 99,86% всей массы Солнечной системы и удерживает планеты своим притяжением.</p>
          </article>
          <article className={styles.card}>
            <div className={`image-frame ${styles.imageWrapper}`}>
              <img src={spaceImg} alt="Туманность" className={`image-cover ${styles.cardImage}`} />
            </div>
            <h3 className="serif card-title">За пределами видимого</h3>
            <p className="text-small">Космос полон загадок: черные дыры, темная материя и экзопланеты, на некоторых из которых ученые надеются обнаружить следы внеземной жизни.</p>
          </article>
        </div>
      </section>

      {/* CTA */}
      <section className={styles.ctaSection}>
        <h2 className={`serif ${styles.ctaTitle}`}>Готовы к путешествию?</h2>
        <p className={styles.ctaText}>
          Изучите каждую из восьми планет Солнечной системы: от раскаленного Меркурия до ледяного Нептуна. 
          Узнайте их размеры, состав атмосферы и главные загадки. Мы собрали самые важные и интересные факты 
          о наших космических соседях.
        </p>
        <ul className={styles.ctaList}>
          <li>Подробные характеристики каждой планеты</li>
          <li>Сравнение размеров и орбит небесных тел</li>
          <li>Уникальные особенности газовых гигантов и планет земной группы</li>
        </ul>
        <Link to="/planets" className={styles.ctaButton}>
          Перейти к планетам →
        </Link>
      </section>

      {/* О проекте */}
      <aside className={styles.note}>
        <div className={styles.noteContent}>
          <p className="eyebrow">Об учебном проекте</p>
          <h2 className="serif card-title card-title--xl">Космический гид</h2>
          <p className="text-body">
            Этот сайт — учебный проект о Солнечной системе и глубоком космосе. 
            Здесь собрана информация о планетах и масштабах Вселенной. 
            Интерфейс создан так, чтобы визуально отражать загадочность космического пространства. 
            Изучение космоса помогает понять наше место в огромном мире и оценить масштабы мироздания.
          </p>
          <p className="text-body">
            Практические работы по верстке и выполненные задания собраны по ссылке ниже.
          </p>
          <Link to="/practice" className="link link--plain">Открыть практикум →</Link>
        </div>
        <div className={styles.noteImageWrapper}>
          <img src={nebulaImg} alt="Туманность" className={styles.noteImage} />
        </div>
      </aside>

    </div>
  );
};