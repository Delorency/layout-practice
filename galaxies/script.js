/* Карточки */
(() => {
  const galacticCards = [
    {
      name: 'Млечный Путь',
      image: '../images/galaxy.jpg',
      text: 'Наш космический дом. Спиральная галактика с перемычкой, диаметром около 100 000 световых лет. Солнечная система находится на окраине одного из рукавов.'
    },
    {
      name: 'Туманности',
      image: '../images/nebula.jpg',
      text: 'Облака межзвездного газа и пыли. Именно в них рождаются новые звезды. Свет от этих процессов идет до нас миллионы лет.'
    },
    {
      name: 'Черные дыры',
      image: '../images/blackhole.jpg',
      text: 'Объекты с настолько сильной гравитацией, что их не может покинуть даже свет. В центре Млечного Пути находится сверхмассивная черная дыра.'
    }
  ];

  const container = document.getElementById('galactic-cards');
  if (!container) return;

  container.innerHTML = galacticCards
    .map(
      (card) => `
          <div class="card galactic-card">
            <div class="image-frame">
              <img src="${card.image}" alt="${card.name}" class="image-cover cardImage" />
            </div>
            <div class="padded padded--sm">
              <h3 class="serif card-title cardTitle">${card.name}</h3>
              <p class="text-small">
                ${card.text}
              </p>
            </div>
          </div>`
    )
    .join('\n');
})();
