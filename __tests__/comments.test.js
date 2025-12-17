import { Comments } from '../src/js/comments.js';
import { API } from '../src/js/api.js';

jest.mock('../src/js/api.js');

describe('Comments module', () => {
    beforeEach(() => {
        document.body.innerHTML = `
            <div id="comment-list-modal"></div>
            <form id="comment-form-modal">
                <input id="comment-name-modal" />
                <input id="comment-text-modal" />
            </form>
        `;
        jest.clearAllMocks();
    });

    test('render fills comments for specific tour', async () => {
        API.get.mockResolvedValue({1: [{ name: 'Alice', text: 'Hello' }],2: [{ name: 'Bob', text: 'Hi' }]});

        await Comments.render(1);
        const container = document.getElementById('comment-list-modal');
        expect(container.innerHTML).toContain('<strong>Alice</strong>: Hello');

        await Comments.render(2);
        expect(container.innerHTML).toContain('<strong>Bob</strong>: Hi');

        await Comments.render(999);
        expect(container.innerHTML).toBe('');
    });

    test('bind appends comment on form submit', () => {
        const form = document.getElementById('comment-form-modal');
        const nameInput = document.getElementById('comment-name-modal');
        const textInput = document.getElementById('comment-text-modal');
        const container = document.getElementById('comment-list-modal');

        Comments.bind();

        nameInput.value = 'Charlie';
        textInput.value = 'Test comment';

        const event = new Event('submit', { bubbles: true, cancelable: true });
        form.dispatchEvent(event);

        expect(container.innerHTML).toContain('<strong>Charlie</strong>: Test comment');
        expect(nameInput.value).toBe('');
        expect(textInput.value).toBe('');
    });

    test('bind does nothing if name or text is empty', () => {
        const form = document.getElementById('comment-form-modal');
        const nameInput = document.getElementById('comment-name-modal');
        const textInput = document.getElementById('comment-text-modal');
        const container = document.getElementById('comment-list-modal');

        Comments.bind();

        nameInput.value = '';
        textInput.value = 'Text';
        form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        expect(container.innerHTML).toBe('');

        nameInput.value = 'Name';
        textInput.value = '';
        form.dispatchEvent(new Event('submit', { bubbles: true, cancelable: true }));
        expect(container.innerHTML).toBe('');
    });
});