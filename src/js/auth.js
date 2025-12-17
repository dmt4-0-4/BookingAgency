import { State } from './state.js';

document.addEventListener('DOMContentLoaded', () => {
  const openBtn = document.getElementById('btn-open-auth');
  const modal = document.getElementById('auth-modal');
  const closeBtn = document.getElementById('auth-close');

  const tabs = document.querySelectorAll('.auth-tabs__tab');
  const panels = document.querySelectorAll('.auth-panel');

  const loginForm = document.getElementById('login-form');
  const registerForm = document.getElementById('register-form');

  const userInfo = document.getElementById('user-info');
  const userName = document.getElementById('user-name');
  const logoutBtn = document.getElementById('btn-logout');

  if (!openBtn || !modal) return;

  function showPanel(panelName) {
    panels.forEach(p => {
      p.classList.toggle('auth-panel--active', p.dataset.panel === panelName);
    });
    tabs.forEach(t => {
      t.classList.toggle('auth-tabs__tab--active', t.dataset.tab === panelName);
    });
    const firstInput = document.querySelector(`.auth-panel--active input`);
    if (firstInput) firstInput.focus();
  }

  openBtn.onclick = () => {
    modal.classList.add('modal--open');
    modal.removeAttribute('aria-hidden');
    modal.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    showPanel('login');
  };

  const closeModal = () => {
    modal.classList.remove('modal--open');
    modal.setAttribute('aria-hidden', 'true');
    modal.setAttribute('hidden', '');
    document.body.style.overflow = '';
    openBtn.focus();
  };
  closeBtn.onclick = closeModal;
  modal.querySelector('.modal__backdrop').onclick = closeModal;

  tabs.forEach(tab => {
    tab.onclick = () => showPanel(tab.dataset.tab);
  });

  loginForm.onsubmit = e => {
    e.preventDefault();
    const email = document.getElementById('login-email').value.trim();
    const pass = document.getElementById('login-password').value.trim();

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (pass.length < 8) {
      alert("The password must be at least 8 characters long.");
      return;
    }

    const name = email.split('@')[0];
    const user = { name, email };
    localStorage.setItem('user', JSON.stringify(user));

    applyUser(user);
    closeModal();
  };

  registerForm.onsubmit = e => {
    e.preventDefault();
    const firstname = document.getElementById('reg-firstname').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const pass = document.getElementById('reg-pass').value;
    const pass2 = document.getElementById('reg-pass2').value;
  
    if (!firstname) {
      alert("Enter name");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      alert("Please enter a valid email address.");
      return;
    }
    if (pass.length < 8) {
      alert("The password must be at least 8 characters long.");
      return;
    }
    if (pass !== pass2) {
      alert("The passwords don't match");
      return;
    }
  
    const user = { name: firstname, email };
    localStorage.setItem('user', JSON.stringify(user));
  
    applyUser(user);
    closeModal();
  };

  logoutBtn.onclick = () => {
    localStorage.removeItem('user');
    State.user = null;
    userName.textContent = '';
    userInfo.style.display = 'none';
    openBtn.style.display = 'inline-block';
    openBtn.focus();
  };

  const saved = localStorage.getItem('user');
  if (saved) {
    applyUser(JSON.parse(saved));
  } else {
    userInfo.hidden = true;
    openBtn.hidden = false;
  }

  function applyUser(user) {
    State.user = user;
    userName.textContent = user.name;
    userInfo.style.display = 'flex';
    openBtn.style.display = 'none';
  }
});
