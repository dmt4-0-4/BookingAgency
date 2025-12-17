import { Map } from '../src/js/map.js';
import { API } from '../src/js/api.js';
import { State } from '../src/js/state.js';

jest.mock('../src/js/api.js');

global.L = {
    map: jest.fn(() => ({
        setView: jest.fn().mockReturnThis(),
        addTo: jest.fn().mockReturnThis(),
        remove: jest.fn(),
        invalidateSize: jest.fn()
    })),
    tileLayer: jest.fn(() => ({
        addTo: jest.fn()
    })),
    marker: jest.fn(() => ({
        addTo: jest.fn()
    })),
    polyline: jest.fn(() => ({
        addTo: jest.fn()
    }))
};

describe('Map module', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="tour-modal" hidden>
                <div class="modal__backdrop"></div>
            </div>
            <button id="tour-modal-close"></button>
            <div id="modal-map"></div>
            <div id="modal-title"></div>
            <div id="modal-route"></div>
            <input id="booking-name-modal" />
            <div id="map"></div>
        `;
        State.lastFocusedButton = document.createElement('button');
        jest.clearAllMocks();
    });

    test('init loads locations into State', async () => {
        const mockLocations = { A: [0,0] };
        API.get.mockResolvedValue(mockLocations);

        await Map.init();

        expect(State.locations).toEqual(mockLocations);
    });

    jest.useFakeTimers();

    test('showModalRoute displays modal and sets content', () => {
        State.locations = { Start: [1,1], End: [2,2] };
        const tour = { title: 'Tour 1', start: 'Start', dest: 'End' };
    
        Map.showModalRoute(tour);
    
        jest.runAllTimers();
    
        const modal = document.getElementById('tour-modal');
        expect(modal.hidden).toBe(false);
        expect(document.getElementById('modal-title').textContent).toBe('Tour 1');
        expect(document.getElementById('modal-route').textContent).toBe('Start → End');
        expect(L.map).toHaveBeenCalled();
    });

    test('showModalRoute handles missing locations', () => {
        State.locations = {};
        const tour = { title: 'Tour 1', start: 'X', dest: 'Y' };

        const mapEl = document.getElementById('modal-map');
        Map.showModalRoute(tour);

        expect(mapEl.innerHTML).toBe('Карта недоступна');
    });

    test('showModalRoute close buttons hide modal and remove map', () => {
        State.locations = { Start: [1,1], End: [2,2] };
        const tour = { title: 'Tour 1', start: 'Start', dest: 'End' };

        Map.showModalRoute(tour);

        const closeBtn = document.getElementById('tour-modal-close');
        const backdrop = document.querySelector('.modal__backdrop');

        closeBtn.onclick();
        expect(document.getElementById('tour-modal').hidden).toBe(true);
        backdrop.onclick();
    });

    test('showOffice initializes office map', () => {
        Map.showOffice();
        expect(L.map).toHaveBeenCalledWith(document.getElementById('map'));
        expect(L.tileLayer).toHaveBeenCalled();
        expect(L.marker).toHaveBeenCalledWith([41.2995,69.2401]);
    });
});
