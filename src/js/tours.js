import { State } from './state.js';
import { API } from './api.js';
import { Pagination } from './pagination.js';
import { Map } from './map.js';
import { Comments } from './comments.js';

export const Tours = {
  async init() {
    const container = document.getElementById('tours');
    if (!container) return;

    State.tours = await API.get('./api/tours.json');
    State.filteredTours = [...State.tours];
    State.currentPage = 1;

    this.renderPopular();
    this.renderDiscounts();

    this.bindControls();
    this.render();

    this.scrollToHash();
  },

  bindControls() {
    const search = document.getElementById('search');
    if (search) {
      search.addEventListener('input', e => {
        this.filter(e.target.value);
      });
    }

    const sort = document.getElementById('sort');
    if (sort) {
      sort.addEventListener('change', e => {
        this.sort(e.target.value);
      });
    }
  },

  render() {
    const container = document.getElementById('tours');
    if (!container) return;

    const start = (State.currentPage - 1) * State.pageSize;
    const end = start + State.pageSize;
    const pageTours = State.filteredTours.slice(start, end);

    if (pageTours.length === 0) {
      container.innerHTML = '<p class="no-results">Nothing found. Try changing your search.</p>';
      Pagination.render();
      return;
    }
  
    container.innerHTML = pageTours.map(t => `
      <article class="card tour">
        <div class="tour__media"><img src="${t.img}" alt="${t.title}" /></div>
        <div class="tour__body">
          <h4 class="tour__title">${t.title}</h4>
          <p class="tour__meta">${t.start} -> ${t.dest}</p>
          <p class="tour__price">$${t.price}</p>
          <div class="tour__actions">
            <button class="btn btn--outline" data-id="${t.id}">Book now</button>
            <button class="btn btn--ghost" data-more="${t.id}">Read more</button>
          </div>
        </div>
      </article>
    `).join('');
  
    Pagination.render();
    this.bind();
  },

  filter(query) {
    const q = query.trim().toLowerCase();
    State.currentPage = 1;

    State.filteredTours = q
      ? State.tours.filter(t =>
          t.title.toLowerCase().includes(q) ||
          t.start.toLowerCase().includes(q) ||
          t.dest.toLowerCase().includes(q)
        )
      : [...State.tours];

    this.render();
  },
  
  sort(method) {
    State.currentPage = 1;

    if (method === 'price-asc') {
      State.filteredTours.sort((a, b) => a.price - b.price);
    } else if (method === 'price-desc') {
      State.filteredTours.sort((a, b) => b.price - a.price);
    } else {
      State.filteredTours.sort((a, b) => b.popularity - a.popularity);
    }

    this.render();
  },

  renderCard(t) {
    return `
      <article class="card tour">
        <div class="tour__media">
          <img src="${t.img}" alt="${t.title}" />
        </div>
        <div class="tour__body">
          <h4 class="tour__title">${t.title}</h4>
          <p class="tour__meta">${t.start} -> ${t.dest}</p>
          <p class="tour__price">$${t.price}</p>
          <div class="tour__actions">
            <button class="btn btn--outline" data-id="${t.id}">Book now</button>
            <button class="btn btn--ghost" data-more="${t.id}">Read more</button>
          </div>
        </div>
      </article>
    `;
  },

  renderPopular() {
    const container = document.getElementById('popular-tours');
    if (!container) return;
  
    const popular = State.tours
      .filter(t => t.popularity >= 75)
      .slice(0, 6);
  
    container.innerHTML = popular.map(t => this.renderCard(t)).join('');
  },

  renderDiscounts() {
    const container = document.getElementById('discount-tours');
    if (!container) return;
  
    const discounts = State.tours
      .filter(t => t.price <= 200)
      .slice(0, 6);
  
    container.innerHTML = discounts.map(t => this.renderCard(t)).join('');
  },

  bind() {
    document.querySelectorAll('[data-more]').forEach(btn => {
      btn.onclick = () => {
        State.lastFocusedButton = btn;
        const tour = State.tours.find(t => t.id == btn.dataset.more);
        State.currentTour = tour;

        Map.showModalRoute(tour);
        Comments.render(tour.id);

        const select = document.getElementById('booking-tour-modal');
        select.innerHTML = `<option value="${tour.id}">${tour.title}</option>`;

        const nameInput = document.getElementById('booking-name-modal');
        const emailInput = document.getElementById('booking-email-modal');
        if (State.user) {
          nameInput.value = State.user.name;
          emailInput.value = State.user.email;
        } else {
          nameInput.value = '';
          emailInput.value = '';
        }

        const form = document.getElementById('booking-form-modal');
        if(form){
          form.onsubmit = e => {
            e.preventDefault();

            if (!State.user) {
              alert("You must log in or register to book a tour.");
              return;
            }

            const tour = State.currentTour;
            const nameInput = document.getElementById('booking-name-modal');
            const emailInput = document.getElementById('booking-email-modal');
            
            alert(`Tour "${tour.title}" booked!\nName: ${nameInput.value}\nEmail: ${emailInput.value}`);
            form.reset();
          };
        }

        Comments.bind();
      };
    });

    document.querySelectorAll('[data-id]').forEach(btn => {
      btn.onclick = () => {
        const tour = State.tours.find(t => t.id == btn.dataset.id);
        State.currentTour = tour;

        Map.showModalRoute(tour);

        const select = document.getElementById('booking-tour');
        select.innerHTML = `<option value="${tour.id}">${tour.title}</option>`;

        if (State.user) {
          document.getElementById('name').value = State.user.name;
          document.getElementById('email').value = State.user.email;
        }
      };
    });

    const form = document.getElementById('booking-form');
    if (form) {
      form.onsubmit = e => {
        e.preventDefault();

        if (!State.user) {
          alert("You must log in or register to book a tour.");
          return;
        }

        const tourId = document.getElementById('booking-tour').value;
        const name = document.getElementById('name').value;
        const email = document.getElementById('email').value;

        alert(`Tour "${State.tours.find(t=>t.id==tourId).title}" booked!\nName: ${name}\nEmail: ${email}`);
        form.reset();
      };
    }
  },

  scrollToHash() {
    const hash = window.location.hash;
    if (!hash) return;
  
    const target = document.querySelector(hash);
    if (target) {
      target.scrollIntoView({
        behavior: 'smooth',
        block: 'start'
      });
    }
  }
};
