import { Tours } from './tours.js';
import { Comments } from './comments.js';
import { Gallery } from './gallery.js';
import { Map } from './map.js';
import { Booking } from './booking.js';


document.addEventListener('DOMContentLoaded', async () => {
    Map.init?.();
    Tours.init?.();
    Comments.init?.();
    Gallery.init?.();
    Booking.bind?.();
    Map.showOffice?.();
});