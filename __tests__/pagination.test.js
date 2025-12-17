import { Pagination } from '../src/js/pagination.js';
import { State } from '../src/js/state.js';
import { Tours } from '../src/js/tours.js';

jest.mock('../src/js/tours.js', () => ({
  Tours: { render: jest.fn() }
}));

describe('Pagination module', () => {
    beforeEach(() => {
        document.body.innerHTML = `
        <div id="pagination"></div>
        `;
        jest.clearAllMocks();
        State.pageSize = 2;
        State.currentPage = 1;
    });

    test('render does nothing if filteredTours length <= pageSize', () => {
        State.filteredTours = [{id:1}, {id:2}];
        Pagination.render();
        const pagination = document.getElementById('pagination');
        expect(pagination.innerHTML).toBe('');
    });

    test('render creates correct number of page buttons', () => {
        State.filteredTours = [{id:1},{id:2},{id:3}];
        Pagination.render();
        const buttons = document.querySelectorAll('#pagination button');
        expect(buttons.length).toBe(2);
        expect(buttons[0].classList.contains('btn--active')).toBe(true);
        expect(buttons[1].classList.contains('btn--active')).toBe(false);
    });

    test('clicking button updates State.currentPage and calls Tours.render', () => {
        State.filteredTours = [{id:1},{id:2},{id:3},{id:4}];
        State.currentPage = 1;
        Pagination.render();
        const buttons = document.querySelectorAll('#pagination button');
        buttons[1].click();
        expect(State.currentPage).toBe(2);
        expect(Tours.render).toHaveBeenCalled();
    });

    test('renders nothing if pagination container is missing', () => {
        document.body.innerHTML = '';
        State.filteredTours = [{id:1},{id:2},{id:3}];
        expect(() => Pagination.render()).not.toThrow();
    });
});