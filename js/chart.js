/* Local chart stub for offline readiness */

if (!window.Chart) {
    window.Chart = function() {
        console.warn('Chart.js is not available offline. Charts will not render.');
    };
    window.Chart.defaults = {};
}
