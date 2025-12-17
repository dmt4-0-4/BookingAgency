import { State } from './state.js';
import { API } from './api.js';

let modalMap = null;

export const Map = {
  async init() {
    State.locations = await API.get('./api/locations.json');
  },

  showModalRoute(tour) {
    const modal = document.getElementById('tour-modal');
    const backdrop = modal.querySelector('.modal__backdrop');
    const closeBtn = document.getElementById('tour-modal-close');
    const mapEl = document.getElementById('modal-map');
  
    modal.hidden = false;
    modal.removeAttribute('aria-hidden');
  
    document.getElementById('modal-title').textContent = tour.title;
    document.getElementById('modal-route').textContent = `${tour.start} → ${tour.dest}`;
    document.getElementById('booking-name-modal').focus();
  
    const start = State.locations[tour.start.trim()];
    const end = State.locations[tour.dest.trim()];
  
    if (!start || !end) {
      console.error('Tour location not found', tour.start, tour.dest);
      mapEl.innerHTML = 'Карта недоступна';
    } else {
      setTimeout(() => {
        if (modalMap) modalMap.remove();
        modalMap = L.map(mapEl).setView(start, 6);
        L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
          attribution: '© OpenStreetMap'
        }).addTo(modalMap);
        L.marker(start).addTo(modalMap);
        L.marker(end).addTo(modalMap);
        L.polyline([start, end]).addTo(modalMap);
        modalMap.invalidateSize();
      }, 0);
    }
  
    const closeModal = () => {
      modal.hidden = true;
      modal.setAttribute('aria-hidden', 'true');
      if (State.lastFocusedButton) State.lastFocusedButton.focus();
      if (modalMap) {
        modalMap.remove();
        modalMap = null;
      }
    };
  
    closeBtn.onclick = closeModal;
    backdrop.onclick = closeModal;
  },

  showOffice() {
    const mapEl = document.getElementById('map');
    if (!mapEl) return;
    const map = L.map(mapEl).setView([41.2995,69.2401], 12);
    L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png').addTo(map);
    L.marker([41.2995,69.2401]).addTo(map);
  }
};
