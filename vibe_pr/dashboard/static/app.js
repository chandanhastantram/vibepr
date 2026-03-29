/**
 * VibePR Dashboard — Client-side JavaScript
 */

document.addEventListener('DOMContentLoaded', () => {
    // Add subtle hover animation to stat values
    document.querySelectorAll('.stat-value').forEach(el => {
        const finalValue = parseInt(el.textContent);
        if (!isNaN(finalValue) && finalValue > 0) {
            animateCounter(el, finalValue);
        }
    });
});

/**
 * Animate a counter from 0 to target value
 */
function animateCounter(element, target) {
    const duration = 800;
    const startTime = performance.now();
    const startValue = 0;

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3); // ease-out cubic

        const current = Math.round(startValue + (target - startValue) * eased);
        element.textContent = current;

        if (progress < 1) {
            requestAnimationFrame(update);
        } else {
            element.textContent = target;
        }
    }

    requestAnimationFrame(update);
}
