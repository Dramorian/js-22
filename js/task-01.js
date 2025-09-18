// Функция-конструктор Account
// При вызове через new создаётся объект со свойствами login и email
function Account({ login, email }) {
  this.login = login;
  this.email = email;
}

// Добавление метода getInfo в прототип Account
// Этот метод будет доступен всем экземплярам Account
Account.prototype.getInfo = function () {
  console.log(`Login: ${this.login}, Email: ${this.email}`);
};

// Проверка существования метода в прототипе
console.log(Account.prototype.getInfo);

const mango = new Account({
  login: 'Mangozedog',
  email: 'mango@dog.woof',
});

mango.getInfo(); // Login: Mangozedog, Email: mango@dog.woof

const poly = new Account({
  login: 'Poly',
  email: 'poly@mail.com',
});

poly.getInfo(); // Login: Poly, Email: poly@mail.com
