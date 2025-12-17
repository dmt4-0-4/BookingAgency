import { Utils } from '../src/js/utils.js';

jest.useFakeTimers();

describe('Utils.debounce', () => {
    test('calls the function after the delay', () => {
        const fn = jest.fn();
        const debounced = Utils.debounce(fn, 500);

        debounced();
        expect(fn).not.toHaveBeenCalled();

        jest.advanceTimersByTime(500);
        expect(fn).toHaveBeenCalledTimes(1);
    });

    test('debounces multiple calls', () => {
        const fn = jest.fn();
        const debounced = Utils.debounce(fn, 500);

        debounced();
        debounced();
        debounced();

        jest.advanceTimersByTime(500);
        expect(fn).toHaveBeenCalledTimes(1);
    });

    test('passes arguments correctly', () => {
        const fn = jest.fn();
        const debounced = Utils.debounce(fn, 300);

        debounced('arg1', 'arg2');
        jest.advanceTimersByTime(300);
        expect(fn).toHaveBeenCalledWith('arg1', 'arg2');
    });
});