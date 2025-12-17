import { State } from './state.js';

export const Booking = {
  fill() {
    const select = document.getElementById('booking-tour');
    if (!select) return;

    select.innerHTML = State.tours.map(t =>
      `<option value="${t.id}" ${State.currentTour?.id===t.id?'selected':''}>${t.title}</option>`
    ).join('');
  },

  bind() {
    const form = document.getElementById('booking-form');
    if (!form) return;

    form.onsubmit = e => {
      e.preventDefault();
      alert('Booking confirmed!');
      form.reset();
    };
  }
};
