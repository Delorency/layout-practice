/* Задания */
(() => {
  const tasks = [
    {
      label: 'Задание 1',
      badge: '',
      href: '../task1/index.html',
      title: 'Верстка сайта',
      text: 'Разработка адаптивного многостраничного сайта на тему «Космический гид» на чистых HTML, CSS и JavaScript с использованием Grid и Flexbox.'
    },
    {
      label: 'Задание 2',
      badge: 'Вариант 1',
      href: '../task2/index.html',
      title: 'Рисунок на CSS',
      text: 'Создание графического изображения (собака на коробке) исключительно средствами стилевой таблицы pic.css.'
    },
    {
      label: 'Задание 3',
      badge: 'Вариант 1',
      href: '../task3/index.html',
      title: 'Интерактивная сцена',
      text: 'Создание анимации превращения лягушки в принцессу с использованием transition и transform.'
    },
    {
      label: 'Задание 4',
      badge: 'Вариант 3',
      href: '../task4/index.html',
      title: 'Работа с DOM',
      text: 'Демонстрация работы с DOM-деревом на чистом JavaScript. Все три части задания.'
    },
    {
      label: 'Задание 5',
      badge: 'Вариант 2',
      href: '../task5/index.html',
      title: 'Перетаскивание объектов',
      text: 'Сборка животного из фигур с помощью кастомного Drag & Drop на Pointer Events.'
    }
  ];

  const container = document.getElementById('practice-tasks');
  if (!container) return;

  container.innerHTML = tasks
    .map(
      (task) => `
        <a class="card taskCard" href="${task.href}">
          <div class="cardBody">
            <div class="cardTop">
              <span class="cardTag">${task.label}</span>${
                task.badge ? `<span class="cardMeta">${task.badge}</span>` : ''
              }
            </div>
            <h2 class="serif card-title">${task.title}</h2>
            <p class="text-small">${task.text}</p>
            <span class="link">Перейти к заданию →</span>
          </div>
        </a>`
    )
    .join('');
})();
