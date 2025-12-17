import { Booking } from '../src/js/booking.js';
import { State } from '../src/js/state.js';

global.alert = jest.fn();

describe('Booking module', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <select id="booking-tour"></select>
            <form id="booking-form">
                <input name="name" />
            </form>
        `;
        jest.clearAllMocks();
        State.tours = [{ id: 1, title: 'Tour A' },{ id: 2, title: 'Tour B' }];
        State.currentTour = { id: 2, title: 'Tour B' };
    });

    test('fill populates select with options', () => {
        Booking.fill();
        const select = document.getElementById('booking-tour');
        expect(select.innerHTML).toContain('<option value="1">Tour A</option>');
        expect(select.innerHTML).toContain('<option value="2" selected="">Tour B</option>');
    });

    test('bind shows alert and resets form on submit', () => {
        const form = document.getElementById('booking-form');
        const input = form.querySelector('input');
        input.value = 'test';

        Booking.bind();

        const event = new Event('submit', { bubbles: true, cancelable: true });
        form.dispatchEvent(event);

        expect(global.alert).toHaveBeenCalledWith('Booking confirmed!');
        expect(input.value).toBe('');
    });
});
