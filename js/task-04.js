class StringBuilder {
  // Конструктор принимает строку и сохраняет её во внутреннее свойство _value
  constructor(initialValue) {
    this._value = initialValue;
  }

  // Геттер для получения текущего значения строки
  get value() {
    return this._value;
  }

  // Добавление строки в конец
  append(str) {
    this._value += str;
  }

  // Добавление строки в начало
  prepend(str) {
    this._value = str + this._value;
  }

  // Добавление строки и в начало, и в конец
  pad(str) {
    this._value = str + this._value + str;
  }
}

const builder = new StringBuilder('.');

builder.append('^');
console.log(builder.value); // '.^'

builder.prepend('^');
console.log(builder.value); // '^.^'

builder.pad('=');
console.log(builder.value); // '=^.^='
