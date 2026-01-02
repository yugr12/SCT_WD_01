// This script would typically be placed at the end of the <body> or in a <script> tag with defer attribute

document.addEventListener('DOMContentLoaded', () => {
    // Select the elements that have the floating animations
    const floatAnimElements = document.querySelectorAll('.float-anim');
    const floatAnimReverseElements = document.querySelectorAll('.float-anim-reverse');

    // --- Option 1: Programmatically add/remove CSS animation classes ---
    // This allows you to start/stop the existing CSS animations via JS.
    // For a "view portion only" demonstration, you might just ensure they are present.
    // However, if you wanted to toggle them, here's how you could structure it:

    // Example of a function to restart animations (useful for demoing if they stop)
    function restartAnimations() {
        floatAnimElements.forEach(el => {
            el.style.animation = 'none'; // Temporarily remove animation
            void el.offsetWidth; // Trigger reflow
            el.style.animation = ''; // Reapply original animation
        });
        floatAnimReverseElements.forEach(el => {
            el.style.animation = 'none';
            void el.offsetWidth;
            el.style.animation = '';
        });
        console.log("Floating animations restarted.");
    }

    // You could call restartAnimations() on a button click or after some event for demo purposes
    // For now, they are already applied by CSS on load, so this might not be strictly needed unless you're pausing them.


    // --- Option 2: Basic JavaScript-driven animation (more complex but offers finer control) ---
    // This is a more involved way to achieve a similar visual effect directly with JS.
    // It's not necessary given your current CSS, but demonstrates how JS could "make" the animation.

    let frame = 0;
    const amplitude = 10; // Max vertical movement in pixels
    const rotationAngle = 2; // Max rotation in degrees
    const speed = 0.05; // Adjust for animation speed

    function animateFloat() {
        floatAnimElements.forEach((el, index) => {
            // Apply a slight offset based on index to make them look less synchronized
            const translateY = Math.sin(frame * speed + index * 0.5) * amplitude;
            const rotate = Math.sin(frame * speed + index * 0.5) * -rotationAngle; // -rotation for float-anim
            el.style.transform = `translateY(${translateY}px) rotate(${rotate}deg)`;
        });

        floatAnimReverseElements.forEach((el, index) => {
            const translateY = Math.sin(frame * speed + index * 0.5) * amplitude;
            const rotate = Math.sin(frame * speed + index * 0.5) * rotationAngle; // +rotation for float-anim-reverse
            el.style.transform = `translateY(${translateY}px) rotate(${rotate}deg)`;
        });

        frame++;
        requestAnimationFrame(animateFloat); // Call again on next frame
    }

    // To use Option 2, you'd disable or remove the CSS animations and uncomment this line:
    // animateFloat();
    // And remove or comment out the CSS animation properties from landingpagestyle.css for .float-anim and .float-anim-reverse

    // For the purpose of "view only" and using your existing setup, the CSS handles it perfectly.
    // This JS code is provided to show how one *could* implement a visual animation with JS if the CSS were absent
    // or if more complex interactive control (beyond simple start/stop) was needed.

});