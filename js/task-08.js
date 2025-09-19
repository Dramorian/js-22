const form = document.querySelector('.login-form');

// Функция для получения данных формы
function getFormData(formElements) {
  const { email, password } = formElements;

  return {
    email: email.value.trim(),
    password: password.value.trim(),
  };
}

// Функция для валидации формы
function validateForm(formData) {
  return formData.email !== '' && formData.password !== '';
}

// Функция для обработки отправки формы
function handleFormSubmit(event) {
  event.preventDefault();

  const formData = getFormData(event.currentTarget.elements);

  if (!validateForm(formData)) {
    alert('Все поля должны быть заполнены!');
    return;
  }

  console.log(formData);
  event.currentTarget.reset();
}

form.addEventListener('submit', handleFormSubmit);
