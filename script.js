/* Данные главной страницы: факты о Вселенной, карточки объектов и разделы проекта */
(() => {
  /* Цифры о Вселенной */
  const facts = [
    {
      value: '13.8',
      unit: 'млрд лет',
      text: 'Возраст Вселенной с момента Большого взрыва. За это время она прошла путь от раскаленной плазмы до сложных структур из галактик и звезд.'
    },
    {
      value: '2',
      unit: 'трлн',
      text: 'Примерное количество галактик в наблюдаемой Вселенной. Каждая из них содержит миллионы или даже миллиарды звездных систем.'
    },
    {
      value: '8',
      unit: 'планет',
      text: 'Вращаются вокруг нашего Солнца в Солнечной системе. Четыре из них — скалистые миры, а остальные — газовые и ледяные гиганты.'
    }
  ];

  /* Объекты глубокого космоса */
  const objects = [
    {
      image: 'images/galaxy.jpg',
      alt: 'Млечный Путь',
      tag: 'Галактика',
      title: 'Наш космический адрес',
      text: 'Солнечная система находится в одном из спиральных рукавов Млечного Пути, на расстоянии 26 000 световых лет от центра нашей галактики.'
    },
    {
      image: 'images/solar-system.jpg',
      alt: 'Солнце',
      tag: 'Звезда',
      title: 'Звезда по имени Солнце',
      text: 'В центре нашей системы находится желтый карлик, который содержит 99,86% всей массы Солнечной системы и удерживает планеты своим притяжением.'
    },
    {
      image: 'images/pillars.jpg',
      alt: 'Столпы Творения — область звездообразования в туманности Орла',
      tag: 'Туманность',
      title: 'За пределами видимого',
      text: 'Космос полон загадок: черные дыры, темная материя и экзопланеты, на некоторых из которых ученые надеются обнаружить следы внеземной жизни.'
    }
  ];

  /* Разделы сайта */
  const routes = [
    {
      title: 'Галактики',
      text: 'Спиральные, эллиптические и неправильные: как устроены острова Вселенной, чем интересны туманности и что скрывается в центрах черных дыр.',
      href: 'galaxies/index.html',
      link: 'К галактикам →'
    },
    {
      title: 'Планеты',
      text: 'Восемь миров Солнечной системы: размеры, состав атмосферы, спутники и главные загадки каждой планеты — от Меркурия до Нептуна.',
      href: 'planets/index.html',
      link: 'К планетам →'
    },
    {
      title: 'Практика',
      text: 'Пять выполненных заданий по верстке: адаптивный сайт, рисунок на CSS, интерактивная сцена, работа с DOM и перетаскивание объектов.',
      href: 'practice/index.html',
      link: 'К практикуму →'
    }
  ];

  /* Цифры о Вселенной */
  const factsBox = document.getElementById('home-facts');
  if (factsBox) {
    factsBox.innerHTML = facts
      .map(
        (fact) => `
          <div class="card factCard">
            <div class="cardBody">
              <span class="factValue">${fact.value} <small>${fact.unit}</small></span>
              <p class="text-note">${fact.text}</p>
            </div>
          </div>`
      )
      .join('');
  }

  /* Объекты глубокого космоса */
  const objectsBox = document.getElementById('home-objects');
  if (objectsBox) {
    objectsBox.innerHTML = objects
      .map(
        (object) => `
          <article class="card">
            <div class="image-frame cardMedia">
              <img src="${object.image}" alt="${object.alt}" class="image-cover cardImage" loading="lazy" />
            </div>
            <div class="cardBody">
              <span class="cardTag">${object.tag}</span>
              <h3 class="serif card-title">${object.title}</h3>
              <p class="text-small">${object.text}</p>
            </div>
          </article>`
      )
      .join('');
  }

  /* Разделы сайта */
  const routesBox = document.getElementById('home-routes');
  if (routesBox) {
    routesBox.innerHTML = routes
      .map(
        (route) => `
          <div class="card link-card">
            <h3>${route.title}</h3>
            <p>${route.text}</p>
            <a class="link" href="${route.href}">${route.link}</a>
          </div>`
      )
      .join('');
  }
})();
