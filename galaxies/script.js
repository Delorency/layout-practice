/* Карточки объектов и полезные ресурсы */
(() => {
  /* Карточки */
  const galacticCards = [
    {
      name: 'Млечный Путь',
      image: '../images/galaxy.jpg',
      text: 'Наш космический дом. Спиральная галактика с перемычкой, диаметром около 100 000 световых лет. Солнечная система находится на окраине одного из рукавов.',
      facts: ['Диаметр: 100 000 световых лет', 'Тип: спиральная с перемычкой']
    },
    {
      name: 'Туманности',
      image: '../images/nebula.jpg',
      text: 'Облака межзвездного газа и пыли. Именно в них рождаются новые звезды. Свет от этих процессов идет до нас миллионы лет.',
      facts: ['Состав: газ и пыль', 'Рождение новых звезд']
    },
    {
      name: 'Черные дыры',
      image: '../images/black-hole.jpg',
      text: 'Объекты с настолько сильной гравитацией, что их не может покинуть даже свет. В центре Млечного Пути находится сверхмассивная черная дыра.',
      facts: ['Sagittarius A*: 4 млн масс Солнца', 'Свет не покидает горизонт событий']
    }
  ];

  const cardsContainer = document.getElementById('galactic-cards');
  if (cardsContainer) {
    cardsContainer.innerHTML = galacticCards
      .map(
        (card) => `
          <article class="card">
            <div class="image-frame cardMedia">
              <img src="${card.image}" alt="${card.name}" class="image-cover cardImage" loading="lazy" />
            </div>
            <div class="cardBody">
              <h3 class="serif card-title">${card.name}</h3>
              <p class="text-small">${card.text}</p>
              <ul class="cardFacts">
                ${card.facts.map((fact) => `<li>${fact}</li>`).join('')}
              </ul>
            </div>
          </article>`
      )
      .join('');
  }

  /* Ресурсы */
  const galaxyResources = [
    {
      title: 'Википедия',
      text: 'Подробная статья о типах галактик, их строении и истории изучения.',
      href: 'https://ru.wikipedia.org/wiki/Галактика',
      link: 'Статья о галактиках в Википедии →'
    },
    {
      title: 'Телескоп Хаббл',
      text: 'Архив снимков орбитального телескопа: галактики, туманности и звездные скопления.',
      href: 'https://esahubble.org/images/',
      link: 'Архив изображений телескопа Хаббл (ESA) →'
    },
    {
      title: 'Телескоп Джеймса Уэбба',
      text: 'Инфракрасные снимки самых далеких и самых молодых объектов Вселенной.',
      href: 'https://webbtelescope.org/images',
      link: 'Снимки телескопа Джеймса Уэбба →'
    }
  ];

  const resourcesContainer = document.getElementById('galaxy-resources');
  if (resourcesContainer) {
    resourcesContainer.innerHTML = galaxyResources
      .map(
        (resource) => `
          <div class="card link-card">
            <h3>${resource.title}</h3>
            <p>${resource.text}</p>
            <a href="${resource.href}" target="_blank" rel="noreferrer" class="link">${resource.link}</a>
          </div>`
      )
      .join('');
  }
})();
