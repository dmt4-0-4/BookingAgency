import { Gallery } from '../src/js/gallery.js';
import { API } from '../src/js/api.js';

jest.mock('../src/js/api.js');

describe('Gallery module', () => {
    beforeEach(() => {
        document.body.innerHTML = `<div id="gallery-grid"></div>`;
        jest.clearAllMocks();
    });

    test('init renders only tours with images', async () => {
        API.get.mockResolvedValue([
        { id: 1, title: 'Tour 1', img: 'img1.jpg' },
        { id: 2, title: 'Tour 2' },
        { id: 3, title: 'Tour 3', img: 'img3.jpg' }
        ]);

        await Gallery.init();

        const grid = document.getElementById('gallery-grid');
        expect(grid.innerHTML).toContain('Tour 1');
        expect(grid.innerHTML).toContain('img1.jpg');
        expect(grid.innerHTML).not.toContain('Tour 2');
        expect(grid.innerHTML).toContain('Tour 3');
        expect(grid.innerHTML).toContain('img3.jpg');
    });

    test('init handles API errors gracefully', async () => {
        const consoleSpy = jest.spyOn(console, 'error').mockImplementation(() => {});
        API.get.mockRejectedValue(new Error('Failed'));

        await Gallery.init();

        expect(consoleSpy).toHaveBeenCalledWith(
        'Gallery load failed',
        expect.any(Error)
        );

        consoleSpy.mockRestore();
    });

    test('init does nothing if gallery grid does not exist', async () => {
        document.body.innerHTML = '';
        const result = await Gallery.init();
        expect(result).toBeUndefined();
    });
});