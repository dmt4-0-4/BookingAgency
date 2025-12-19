export async function loadHeader() {
    const container = document.getElementById('header');
    if (!container) return;
  
    const res = await fetch('./partials/header.html');
    container.innerHTML = await res.text();
}
