class Storage {
  constructor(items) {
    this.items = items;
  }

  // Возвращение всех товаров
  getItems() {
    return this.items;
  }

  // Добавление нового товара
  addItem(item) {
    this.items.push(item);
  }

  // Удаление товара, если он есть в массиве
  removeItem(item) {
    this.items = this.items.filter(element => element !== item);
  }
}

const storage = new Storage([
  'Нанитоиды',
  'Пролонгер',
  'Железные жупи',
  'Антигравитатор',
]);

const items = storage.getItems();
console.table(items);
// ["Нанитоиды", "Пролонгер", "Железные жупи", "Антигравитатор"]

storage.addItem('Дроид');
console.table(storage.items);
// ["Нанитоиды", "Пролонгер", "Железные жупи", "Антигравитатор", "Дроид"]

storage.removeItem('Пролонгер');
console.table(storage.items);
// ["Нанитоиды", "Железные жупи", "Антигравитатор", "Дроид"]
