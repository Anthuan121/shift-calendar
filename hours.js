// Start times (12 h shifts: nights start 12 h later). The page and the .ics files both use this.
const STARTS = ['07:00', '07:30'];
const plus12 = h => String((+h.slice(0, 2) + 12) % 24).padStart(2, '0') + h.slice(2);
