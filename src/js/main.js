import { Tours } from './tours.js';
import { Comments } from './comments.js';
import { Gallery } from './gallery.js';
import { Map } from './map.js';
import { Booking } from './booking.js';
import { loadHeader } from './header.js';
import { loadFooter } from './footer.js';
import { loadAuthModal } from './auth-modal.js';
import { initAuth } from './auth.js';


document.addEventListener('DOMContentLoaded', async () => {
    await loadHeader();
    await loadAuthModal();
    initAuth();
    await loadFooter();

    Map.init?.();
    Tours.init?.();
    Comments.init?.();
    Gallery.init?.();
    Booking.bind?.();
    Map.showOffice?.();
});