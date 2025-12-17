import { API } from '../src/js/api.js';

global.UI = {
    showError: jest.fn()
};

describe('API.get', () => {
    beforeEach(() => {
        jest.clearAllMocks();
    });

    it('should return JSON data when fetch is successful', async () => {
        const mockData = { name: 'Test' };
        global.fetch = jest.fn(() =>
            Promise.resolve({
                ok: true,
                json: () => Promise.resolve(mockData)
            })
        );

    const data = await API.get('/test-url');
    expect(data).toEqual(mockData);
    expect(fetch).toHaveBeenCalledWith('/test-url');
    expect(UI.showError).not.toHaveBeenCalled();
    });

    it('should throw error and call UI.showError when fetch fails', async () => {
        global.fetch = jest.fn(() =>
        Promise.resolve({
            ok: false,
            status: 500
        })
        );

        await expect(API.get('/test-url')).rejects.toThrow('API error: 500');
        expect(UI.showError).toHaveBeenCalledWith('API error: 500');
    });

    it('should throw error and call UI.showError on network failure', async () => {
        global.fetch = jest.fn(() => Promise.reject(new Error('Network failure')));

        await expect(API.get('/test-url')).rejects.toThrow('Network failure');
        expect(UI.showError).toHaveBeenCalledWith('Network failure');
    });
});