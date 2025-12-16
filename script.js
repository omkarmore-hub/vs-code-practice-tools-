document.addEventListener('DOMContentLoaded', () => {
    // Get references to all the HTML elements we need
    const textInput = document.getElementById('text-input');
    const animationSelect = document.getElementById('animation-select');
    const colorInput = document.getElementById('color-input');
    const applyButton = document.getElementById('apply-button');
    const textWrapper = document.getElementById('animated-text-wrapper');

    // Function to apply the animation
    function applyAnimation() {
        const text = textInput.value;
        const animationType = animationSelect.value;
        const textColor = colorInput.value;

        // Clear previous animation
        textWrapper.innerHTML = '';
        textWrapper.className = ''; // Reset classes

        // The typing animation is a special case because it works on the whole block
        if (animationType === 'typing') {
            const typingSpan = document.createElement('span');
            typingSpan.textContent = text;
            // Add the class to the wrapper itself
            textWrapper.classList.add('animate-typing');
            typingSpan.style.color = textColor;
            textWrapper.appendChild(typingSpan);
        } else {
            // For other animations, we split the text into characters
            const characters = text.split('');
            
            // Add the animation class to the wrapper
            textWrapper.classList.add(`animate-${animationType}`);

            characters.forEach((char, index) => {
                const charSpan = document.createElement('span');
                
                // Use a non-breaking space for actual spaces to ensure they are rendered
                charSpan.textContent = char === ' ' ? '\u00A0' : char;
                
                charSpan.classList.add('animated-char');
                charSpan.style.color = textColor;
                
                // Stagger the animation start time for a nice effect
                charSpan.style.animationDelay = `${index * 0.05}s`;
                
                textWrapper.appendChild(charSpan);
            });
        }
    }

    // Add event listener to the button
    applyButton.addEventListener('click', applyAnimation);

    // Apply a default animation on page load
    applyAnimation();
});
