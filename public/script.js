const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav');
toggle.addEventListener('click', () => {
  const open = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(open));
  toggle.setAttribute('aria-label', open ? 'Close navigation' : 'Open navigation');
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));

const filterButtons = document.querySelectorAll('.gallery-filters button');
const portfolioCards = document.querySelectorAll('.portfolio-card');
filterButtons.forEach(button => button.addEventListener('click', () => {
  const filter = button.dataset.filter;
  filterButtons.forEach(item => item.classList.toggle('active', item === button));
  portfolioCards.forEach(card => {
    card.hidden = filter !== 'all' && card.dataset.category !== filter;
  });
}));

const modal = document.querySelector('.gallery-modal');
const lightboxImage = document.querySelector('.lightbox-image');
const lightboxCaption = document.querySelector('.lightbox-caption');
portfolioCards.forEach(card => card.addEventListener('click', () => {
  lightboxImage.src = card.dataset.full;
  lightboxImage.alt = card.querySelector('img').alt;
  lightboxCaption.textContent = card.dataset.caption;
  modal.showModal();
}));
document.querySelector('.gallery-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });

document.querySelectorAll('.service-card[data-gallery-filter]').forEach(card => card.addEventListener('click', () => {
  const category = card.dataset.galleryFilter;
  const filterButton = [...filterButtons].find(button => button.dataset.filter === category);
  if (filterButton) filterButton.click();
  document.querySelector('#gallery').scrollIntoView({ behavior: 'smooth' });
}));
