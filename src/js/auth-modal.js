export async function loadAuthModal() {
    const container = document.getElementById('auth-container');
    if (!container) return;

    const res = await fetch('./partials/auth-modal.html');
    container.innerHTML = await res.text();
}
