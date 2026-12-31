/* Логика четвертого задания */
(() => {
  const phrasesData = [
    { la: "Consuetudo est altera natura", ru: "Привычка - вторая натура" },
    { la: "Nota bene", ru: "Заметьте хорошо!" },
    { la: "Nulla calamitas sola", ru: "Беда не приходит одна" },
    { la: "Per aspera ad astra", ru: "Через тернии к звёздам" }
  ];

  // Вспомогательная функция: берет случайную фразу и удаляет её из массива
  const extractRandomPhrase = (phrases) => {
    const index = Math.floor(Math.random() * phrases.length);
    return phrases.splice(index, 1)[0];
  };

  // Вспомогательная функция: делает четные строки жирными
  const repaintEvenRows = (container, selector) => {
    const items = container.querySelectorAll(selector);
    items.forEach((item, index) => {
      item.style.fontWeight = (index + 1) % 2 === 0 ? 'bold' : 'normal';
    });
  };

  // Главная функция, которая настраивает любое из трех заданий
  const setupTask = (config) => {
    let phrases = [...phrasesData];
    let clickCount = 0;
    const container = document.getElementById(config.containerId);

    document.getElementById(`btn-create-${config.idPrefix}`).onclick = () => {
      if (phrases.length === 0) return alert("Фразы закончились");

      clickCount++;
      const phrase = extractRandomPhrase(phrases);
      config.renderFn(container, phrase, clickCount);
    };

    document.getElementById(`btn-repaint-${config.idPrefix}`).onclick = () => {
      repaintEvenRows(container, config.repaintSelector);
    };

    document.getElementById(`btn-reset-${config.idPrefix}`).onclick = () => {
      container.innerHTML = '';
      phrases = [...phrasesData];
      clickCount = 0;
    };
  };

  // Функции рендера для каждого конкретного задания
  const renderTask1 = (container, phrase, clickCount) => {
    const tr = document.createElement('tr');
    tr.className = clickCount % 2 === 0 ? 'class1' : 'class2';
    tr.innerHTML = `<td>${phrase.la}</td><td>${phrase.ru}</td>`;
    container.appendChild(tr);
  };

  const renderTask2 = (container, phrase, clickCount) => {
    const p = document.createElement('p');
    p.className = clickCount % 2 === 0 ? 'class1' : 'class2';
    p.id = `n-${clickCount - 1}`;
    p.innerHTML = `
      <span class="underlined">n=${clickCount - 1}</span>
      <span class="italic">«${phrase.la}»</span> — ${phrase.ru}
    `;
    container.appendChild(p);
  };

  const renderTask3 = (container, phrase, clickCount) => {
    const li = document.createElement('li');
    li.className = `top-level ${clickCount % 2 === 0 ? 'class1' : 'class2'}`;
    li.innerHTML = `
      <span class="italic">«${phrase.la}»</span>
      <ul><li class="russian">${phrase.ru}</li></ul>
    `;
    container.appendChild(li);
  };

  // Инициализация всех трех заданий
  const initTask4 = () => {
    setupTask({
      idPrefix: '1',
      containerId: 'table-body-1',
      repaintSelector: 'tr',
      renderFn: renderTask1
    });

    setupTask({
      idPrefix: '2',
      containerId: 'rand',
      repaintSelector: 'p',
      renderFn: renderTask2
    });

    setupTask({
      idPrefix: '3',
      containerId: 'list-3',
      repaintSelector: 'li.top-level',
      renderFn: renderTask3
    });
  };

  initTask4();
})();
