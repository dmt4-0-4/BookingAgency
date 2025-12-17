import { jest } from '@jest/globals';
import { State } from '../src/js/state.js';

global.alert = jest.fn();

const localStorageMock = (() => {
    let store = {};
    return {
        getItem: jest.fn((key) => store[key] || null),
        setItem: jest.fn((key, value) => { store[key] = value.toString(); }),
        removeItem: jest.fn((key) => { delete store[key]; }),
        clear: jest.fn(() => { store = {}; }),
    };
})();
global.localStorage = localStorageMock;

document.body.innerHTML = `
    <button id="btn-open-auth"></button>
    <div id="auth-modal">
        <div class="modal__backdrop"></div>
    </div>
    <button id="auth-close"></button>
    <div class="auth-tabs__tab" data-tab="login"></div>
    <div class="auth-tabs__tab" data-tab="register"></div>
    <div class="auth-panel" data-panel="login">
        <input id="login-email" />
        <input id="login-password" />
    </div>
    <div class="auth-panel" data-panel="register">
        <input id="reg-firstname" />
        <input id="reg-email" />
        <input id="reg-pass" />
        <input id="reg-pass2" />
    </div>
    <form id="login-form"></form>
    <form id="register-form"></form>
    <div id="user-info">
        <span id="user-name"></span>
        <button id="btn-logout"></button>
    </div>
`;

describe('auth.js', () => {
    let authModule;

    beforeEach(() => {
        jest.resetModules();
        State.user = null;
        localStorage.clear();
        global.alert.mockClear();
        authModule = require('../src/js/auth.js');
        document.dispatchEvent(new Event('DOMContentLoaded'));
    });

    test('openBtn opens modal', () => {
        const openBtn = document.getElementById('btn-open-auth');
        const modal = document.getElementById('auth-modal');

        openBtn.click();
        expect(modal.classList.contains('modal--open')).toBe(true);
        expect(document.body.style.overflow).toBe('hidden');
    });

    test('closeBtn closes modal', () => {
        const openBtn = document.getElementById('btn-open-auth');
        const modal = document.getElementById('auth-modal');
        const closeBtn = document.getElementById('auth-close');

        openBtn.click();
        closeBtn.click();
        expect(modal.classList.contains('modal--open')).toBe(false);
        expect(document.body.style.overflow).toBe('');
    });

    test('login form validation fails for bad email', () => {
        const loginForm = document.getElementById('login-form');
        const emailInput = document.getElementById('login-email');
        const passInput = document.getElementById('login-password');

        emailInput.value = 'bad-email';
        passInput.value = '12345678';

        const event = new Event('submit');
        loginForm.dispatchEvent(event);

        expect(global.alert).toHaveBeenCalledWith("Please enter a valid email address.");
    });

    test('successful login stores user in localStorage and applies user', () => {
        const loginForm = document.getElementById('login-form');
        const emailInput = document.getElementById('login-email');
        const passInput = document.getElementById('login-password');
        const userName = document.getElementById('user-name');
        const openBtn = document.getElementById('btn-open-auth');

        emailInput.value = 'test@example.com';
        passInput.value = '12345678';

        const event = new Event('submit');
        loginForm.dispatchEvent(event);

        const user = JSON.parse(localStorage.getItem('user'));
        expect(user.name).toBe('test');
        expect(userName.textContent).toBe('test');
        expect(openBtn.style.display).toBe('none');
    });

    test('logout clears user', () => {
        const logoutBtn = document.getElementById('btn-logout');
        const userInfo = document.getElementById('user-info');
        const openBtn = document.getElementById('btn-open-auth');

        State.user = { name: 'test', email: 'test@example.com' };
        userInfo.style.display = 'flex';
        openBtn.style.display = 'none';
        localStorage.setItem('user', JSON.stringify(State.user));
        
        logoutBtn.click();

        expect(localStorage.getItem('user')).toBe(null);
        expect(document.getElementById('user-name').textContent).toBe('');
        expect(userInfo.style.display).toBe('none');
        expect(openBtn.style.display).toBe('inline-block');
    });
});
