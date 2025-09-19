const ingredients = [
  'Potatoes',
  'Mushrooms',
  'Garlic',
  'Tomatos',
  'Herbs',
  'Condiments',
];

// Поиск списка <ul id="ingredients">
const ingredientsList = document.querySelector('#ingredients');

// Создание массива элементов <li>
const items = ingredients.map(ingredient => {
  const li = document.createElement('li'); // создание li
  li.textContent = ingredient; // добавление текста
  li.classList.add('item'); // добавление класса
  return li; // возвращение готового элемента
});

// Вставка всех элементов сразу
ingredientsList.append(...items);
