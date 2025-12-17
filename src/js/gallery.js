import { API } from './api.js';

export const Gallery = {
  async init() {
    const grid = document.getElementById('gallery-grid');
    if (!grid) return;
  
    try {
      const tours = await API.get('./api/tours.json');
  
      grid.innerHTML = tours
        .filter(t => t.img)
        .map(t => `
          <div class="gallery__item" data-title="${t.title}">
            <img src="${t.img}" alt="${t.title}">
          </div>
        `)
        .join('');
    } catch (e) {
      console.error('Gallery load failed', e);
    }
  }
};
