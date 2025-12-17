import { State } from './state.js';
import { Tours } from './tours.js';

export const Pagination = {
    render() {
        let total = Math.ceil(State.filteredTours.length / State.pageSize);
        if (total <= 1) return;
    
        const pagination = document.getElementById('pagination');
        if (!pagination) return;
    
        let html = '';
        for (let i = 1; i <= total; i++) {
            html += `<button class="page-btn ${i===State.currentPage?'btn--active':''}" data-page="${i}">${i}</button>`;
        }
    
        pagination.innerHTML = html;
    
        document.querySelectorAll('[data-page]').forEach(b => {
            b.onclick = () => {
            State.currentPage = +b.dataset.page;
            Tours.render();
            };
        });
    }
};