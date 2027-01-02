/* Планеты Солнечной системы */
(() => {
  /* Земная группа */
  const terrestrialPlanets = [
    {
      name: 'Меркурий',
      image: '../images/mercury.png',
      diameter: 4879,
      text: 'Самая близкая к Солнцу и самая маленькая планета системы. Из-за отсутствия атмосферы, которая могла бы удерживать тепло, перепады температур здесь самые экстремальные: от +430°C днем до -180°C ночью. Поверхность Меркурия испещрена кратерами, похожими на лунные, и она продолжает медленно сжиматься.',
      facts: ['Диаметр: 4 879 км', 'Спутники: 0', 'Год: 88 земных суток']
    },
    {
      name: 'Венера',
      image: '../images/venus.png',
      diameter: 12104,
      text: 'Самая горячая планета Солнечной системы, несмотря на то, что она находится дальше от Солнца, чем Меркурий. Причиной является плотная атмосфера из углекислого газа, которая создает мощнейший парниковый эффект. Давление на поверхности Венеры в 92 раза выше земного. Это мир облаков из серной кислоты и вулканических равнин.',
      facts: ['Диаметр: 12 104 км', 'Спутники: 0', 'Год: 225 земных суток']
    },
    {
      name: 'Земля',
      image: '../images/earth.png',
      diameter: 12742,
      text: 'Наш родной дом и единственное известное место во Вселенной, где существует жизнь. 71% поверхности покрыт водой, что в сочетании с азотно-кислородной атмосферой и магнитным полем создает уникальные условия. Земля имеет тектонические плиты, которые постоянно движутся, меняя облик планеты и вызывая землетрясения.',
      facts: ['Диаметр: 12 742 км', 'Спутники: 1 (Луна)', 'Год: 365.25 суток']
    },
    {
      name: 'Марс',
      image: '../images/mars.png',
      diameter: 6779,
      text: 'Красная планета, названная так из-за высокого содержания оксида железа в почве. Здесь находятся самые высокие горы в системе (Олимп, 21 км) и самый глубокий каньон (Долины Маринер). Марс — главный кандидат для будущей колонизации человечеством. Ученые находят следы древних рек и озер, что говорит о том, что когда-то планета была теплой и влажной.',
      facts: ['Диаметр: 6 779 км', 'Спутники: 2 (Фобос, Деймос)', 'Год: 687 земных суток']
    }
  ];

  /* Гиганты */
  const gasGiants = [
    {
      name: 'Юпитер',
      image: '../images/jupiter.png',
      diameter: 139820,
      text: 'Крупнейшая планета Солнечной системы. Юпитер — газовый гигант, не имеющий твердой поверхности. Его знаменитое Большое Красное Пятно — это гигантский шторм, который бушует уже более 350 лет. У Юпитера самое сильное магнитное поле среди всех планет.',
      facts: ['Диаметр: 139 820 км', 'Спутники: 95']
    },
    {
      name: 'Сатурн',
      image: '../images/saturn.png',
      diameter: 116460,
      text: 'Шестая планета от Солнца, знаменитая своей обширной системой колец. Эти кольца состоят из миллиардов частиц льда, пыли и камней, и простираются на сотни тысяч километров. Сатурн — наименее плотная планета: его средняя плотность меньше, чем у воды.',
      facts: ['Диаметр: 116 460 км', 'Спутники: 146']
    },
    {
      name: 'Уран',
      image: '../images/uranus.png',
      diameter: 50724,
      text: 'Ледяной гигант, который уникален тем, что вращается на боку. Ось его наклона составляет почти 98 градусов. Уран имеет бледно-голубой цвет из-за метана в атмосфере. Это самая холодная планета в системе, где температура может опускаться до -224°C.',
      facts: ['Диаметр: 50 724 км', 'Спутники: 27']
    },
    {
      name: 'Нептун',
      image: '../images/neptune.png',
      diameter: 49244,
      text: 'Самая дальняя планета от Солнца. Нептун — это мир сильных ветров: их скорость может достигать 2 100 км/ч. Планета была открыта не с помощью телескопа, а благодаря математическим расчетам, которые предсказали ее гравитационное влияние на Уран.',
      facts: ['Диаметр: 49 244 км', 'Спутники: 14']
    }
  ];

  /* Диаметр Юпитера — эталон для шкалы сравнения */
  const JUPITER_DIAMETER = 139820;

  const sizeShare = (diameter) => Math.round((diameter / JUPITER_DIAMETER) * 1000) / 10;

  const sizeLabel = (share) => (Number.isInteger(share) ? String(share) : share.toFixed(1).replace('.', ','));

  const renderPlanets = (planets, isGiant) =>
    planets
      .map((planet, index) => {
        const share = sizeShare(planet.diameter);
        return `
        <article class="card planetRow${index % 2 !== 0 ? ' reverse' : ''}${isGiant ? ' planetRow--giant' : ''}">
          <div class="planetStage">
            <span class="planetRing" aria-hidden="true"></span>
            <img src="${planet.image}" alt="${planet.name}" loading="lazy" />
          </div>
          <div class="cardBody">
            <span class="cardTag">${isGiant ? 'Гигант' : 'Планета'} ${String(index + 1).padStart(2, '0')}</span>
            <h3 class="serif card-title">${planet.name}</h3>
            <p class="text-body text--light">${planet.text}</p>
            <ul class="cardFacts">
              ${planet.facts.map((fact) => `<li>${fact}</li>`).join('')}
            </ul>
            <div class="planetScale">
              <span class="planetScaleTrack"><i style="width: ${share}%"></i></span>
              <span class="planetScaleLabel"><b>${sizeLabel(share)}%</b> от диаметра Юпитера</span>
            </div>
          </div>
        </article>`;
      })
      .join('');

  const terrestrialContainer = document.getElementById('planets-terrestrial');
  const giantsContainer = document.getElementById('planets-giants');
  if (!terrestrialContainer || !giantsContainer) return;

  terrestrialContainer.innerHTML = renderPlanets(terrestrialPlanets, false);
  giantsContainer.innerHTML = renderPlanets(gasGiants, true);
})();
