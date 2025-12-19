export async function loadFooter() {
    const container = document.getElementById('footer');
    if (!container) return;

    const res = await fetch('./partials/footer.html');
    container.innerHTML = await res.text();
}