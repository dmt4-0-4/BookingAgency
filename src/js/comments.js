import { API } from './api.js';

export const Comments = {
  async render(tourId) {
    const commentsContainer = document.getElementById('comment-list-modal');
    if (!commentsContainer) return;

    const allComments = await API.get('./api/comments.json');
    const tourComments = allComments[tourId] || [];

    commentsContainer.innerHTML = tourComments.map(c => `
      <div class="comment">
        <strong>${c.name}</strong>: ${c.text}
      </div>
    `).join('');
  },

  bind() {
    const form = document.getElementById('comment-form-modal');
    if (!form) return;

    form.onsubmit = e => {
      e.preventDefault();
      const name = document.getElementById('comment-name-modal').value;
      const text = document.getElementById('comment-text-modal').value;

      if (!name || !text) return;

      const list = document.getElementById('comment-list-modal');
      list.innerHTML += `<div class="comment"><strong>${name}</strong>: ${text}</div>`;
      form.reset();
    };
  }
};
