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

const galleries = {
  bricklaying: ['1600585154340-be6161a56a0c','1600047509807-ba8f99d2cdde','1600607687939-ce8a6c25118c','1600566753086-00f18fb6b3ea','1600607687920-4e2a09cf159d'],
  tiling: ['1600607687939-ce8a6c25118c','1600210492486-724fe5c67fb0','1600566753086-00f18fb6b3ea','1600607687920-4e2a09cf159d','1600607687644-c7171b42498f'],
  roofing: ['1600047509807-ba8f99d2cdde','1600585154340-be6161a56a0c','1600607687939-ce8a6c25118c','1600566753086-00f18fb6b3ea','1600607687920-4e2a09cf159d'],
  painting: ['1562259949-e8e7689d7828','1600210492486-724fe5c67fb0','1600607687939-ce8a6c25118c','1600566753086-00f18fb6b3ea','1600607687920-4e2a09cf159d'],
  paving: ['1600566753086-00f18fb6b3ea','1600047509807-ba8f99d2cdde','1600585154340-be6161a56a0c','1600607687920-4e2a09cf159d','1600607687939-ce8a6c25118c'],
  plumbing: ['1558618666-fcd25c85cd64','1600607687644-c7171b42498f','1600210492486-724fe5c67fb0','1600566753086-00f18fb6b3ea','1600607687920-4e2a09cf159d']
};
const names = {bricklaying:'Bricklaying & building',tiling:'Tiling & flooring',roofing:'Roofing & waterproofing',painting:'Painting & finishing',paving:'Paving & landscaping',plumbing:'Plumbing & electrical'};
const modal = document.querySelector('.gallery-modal');
const galleryGrid = document.querySelector('.gallery-grid');
document.querySelectorAll('.service-card[data-service]').forEach(card => card.addEventListener('click', () => {
  const service = card.dataset.service;
  document.querySelector('.gallery-title').textContent = names[service];
  galleryGrid.innerHTML = galleries[service].map((id, index) => `<figure><img src="https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1000&q=85" alt="${names[service]} example ${index + 1}" loading="lazy"><figcaption>${names[service]} · 0${index + 1}</figcaption></figure>`).join('');
  modal.showModal();
}));
document.querySelector('.gallery-close').addEventListener('click', () => modal.close());
modal.addEventListener('click', event => { if (event.target === modal) modal.close(); });
