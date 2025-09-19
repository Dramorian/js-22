// Функция для генерирования случайного HEX цвета
function getRandomHexColor() {
  return `#${Math.floor(Math.random() * 16777215).toString(16)}`;
}

// Получение основных элементов управления
const controls = document.querySelector('#controls');
const inputEl = controls.querySelector('input');
const createBtn = controls.querySelector('[data-create]');
const destroyBtn = controls.querySelector('[data-destroy]');
const boxesContainer = document.querySelector('#boxes');

// Функция для создания заданного количества элементов
function createBoxes(amount) {
  let size = 30; // начальный размер элемента
  const boxes = [];

  for (let i = 0; i < amount; i += 1) {
    const box = document.createElement('div');
    box.style.width = `${size}px`;
    box.style.height = `${size}px`;
    box.style.backgroundColor = getRandomHexColor();
    box.style.margin = '5px';
    boxes.push(box);
    size += 10; // увеличение размера для следующего элемента
  }

  // Добавление элементов в контейнер
  boxesContainer.append(...boxes);
}

// Функция для очистки контейнера и поля ввода
function destroyBoxes() {
  boxesContainer.innerHTML = '';
  inputEl.value = '';
}

// Обработчик события для кнопки создания элементов
createBtn.addEventListener('click', () => {
  const amount = Number(inputEl.value);
  if (amount > 0) {
    createBoxes(amount);
  }
});

// Обработчик события для кнопки очистки
destroyBtn.addEventListener('click', destroyBoxes);
