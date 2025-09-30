import { galleryItems } from './gallery-items.js';

const galleryContainer = document.querySelector('.gallery');

// Создание разметки
galleryContainer.insertAdjacentHTML(
  'beforeend',
  galleryItems
    .map(
      ({ preview, original, description }) => `
    <div class="gallery__item">
      <a class="gallery__link" href="${original}">
        <img
          class="gallery__image"
          src="${preview}"
          data-source="${original}"
          alt="${description}"
          loading="lazy"
        />
      </a>
    </div>`,
    )
    .join(''),
);

galleryContainer.addEventListener('click', event => {
  const target = event.target;

  if (!target.classList.contains('gallery__image')) return;

  event.preventDefault();

  // Создание модального окна
  const instance = basicLightbox.create(`
    <img src="${target.dataset.source}" width="800" height="600">
  `);

  instance.show();

  // Ивент Esc с флагом once
  const closeOnEsc = e => e.key === 'Escape' && instance.close();
  document.addEventListener('keydown', closeOnEsc, { once: true });
});
