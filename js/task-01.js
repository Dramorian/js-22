// Находим все элементы li с классом item внутри ul#categories
const categories = document.querySelectorAll('#categories .item');

// Вывод количества категорий
console.log('Number of categories:', categories.length);

// Перебор всех категорий
categories.forEach(item => {
  // Поиск заголовка <h2>
  const categoryTitle = item.querySelector('h2').textContent;

  // Поиск вложенного списка и подсчёт количества <li>
  const elementsCount = item.querySelectorAll('ul li').length;

  console.log(`Category: ${categoryTitle}`);
  console.log(`Elements: ${elementsCount}`);
});
