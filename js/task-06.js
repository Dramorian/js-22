const inputEl = document.querySelector('#validation-input');
const requiredLength = Number(inputEl.dataset.length);

inputEl.addEventListener('blur', () => {
  if (inputEl.value.length === requiredLength) {
    inputEl.classList.add('valid');
    inputEl.classList.remove('invalid');
  } else {
    inputEl.classList.add('invalid');
    inputEl.classList.remove('valid');
  }
});
