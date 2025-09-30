import { galleryItems } from './gallery-items.js';

const galleryContainer = document.querySelector('.gallery');

// Создание разметки
const galleryMarkup = galleryItems
  .map(({ preview, original, description }) => {
    return `
      <li class="gallery__item">
        <a class="gallery__link" href="${original}">
          <img
            class="gallery__image"
            src="${preview}"
            alt="${description}"
          />
        </a>
      </li>`;
  })
  .join('');

// Добавление разметки в ul.gallery
galleryContainer.insertAdjacentHTML('beforeend', galleryMarkup);

// Инициализация SimpleLightbox
const lightbox = new SimpleLightbox('.gallery a', {
  captions: true, // включаем подписи
  captionsData: 'alt', // берём текст из атрибута alt
  captionDelay: 250, // задержка появления подписи
  captionPosition: 'bottom', // подпись снизу
});
