import { Tours } from '../src/js/tours.js';
import { State } from '../src/js/state.js';
import { API } from '../src/js/api.js';
import { Map } from '../src/js/map.js';

jest.mock('../src/js/api.js');
jest.mock('../src/js/map.js');
jest.mock('../src/js/comments.js');

describe('Tours module', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="tours"></div>
            <select id="booking-tour"></select>
            <select id="booking-tour-modal"></select>
            <input id="booking-name-modal"/>
            <input id="booking-email-modal"/>
            <form id="booking-form"></form>
            <input id="name"/>
            <input id="email"/>
        `;

        State.tours = [];
        State.filteredTours = [];
        State.currentPage = 1;
        State.user = { name: 'Alice', email: 'alice@example.com' };
        jest.clearAllMocks();
    });

    test('init() fetches tours and renders', async () => {
        API.get.mockResolvedValue([{ id: 1, title: 'Tour1', start: 'A', dest: 'B', img: '', price: 100, popularity: 5 }]);
        await Tours.init();
        expect(State.tours.length).toBe(1);
        expect(State.filteredTours.length).toBe(1);
        expect(document.getElementById('tours').innerHTML).toContain('Tour1');
    });

    test('filter() filters tours correctly', () => {
        State.tours = [
        { id: 1, title: 'Paris Tour', start: 'Paris', dest: 'Rome', price: 100, popularity: 5 },
        { id: 2, title: 'London Tour', start: 'London', dest: 'Berlin', price: 150, popularity: 3 }
        ];
        Tours.filter('paris');
        expect(State.filteredTours.length).toBe(1);
        expect(State.filteredTours[0].title).toBe('Paris Tour');
    });

    test('sort() sorts tours by price ascending', () => {
        State.filteredTours = [
        { id: 1, title: 'Tour1', price: 200, popularity: 5 },
        { id: 2, title: 'Tour2', price: 100, popularity: 3 }
        ];
        Tours.sort('price-asc');
        expect(State.filteredTours[0].price).toBe(100);
        expect(State.filteredTours[1].price).toBe(200);
    });

    test('render() outputs correct HTML', () => {
        State.tours = [{ id: 1, title: 'Tour1', start: 'A', dest: 'B', img: '', price: 100, popularity: 5 }];
        State.filteredTours = [...State.tours];
        Tours.render();
        expect(document.getElementById('tours').innerHTML).toContain('Tour1');
    });

    test('clicking data-id button updates currentTour and calls Map.showModalRoute', () => {
        State.tours = [{ id: 1, title: 'Tour1', start: 'A', dest: 'B', img: '', price: 100, popularity: 5 }];
        State.filteredTours = [...State.tours];
        Tours.render();

        const btn = document.querySelector('[data-id="1"]');
        btn.onclick();
        expect(State.currentTour.id).toBe(1);
        expect(Map.showModalRoute).toHaveBeenCalledWith(State.currentTour);
    });
});