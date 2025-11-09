document.addEventListener('DOMContentLoaded', () => {
    // ... (your existing JavaScript code) ...

    // =========================================================
    // Background Image Slideshow
    // =========================================================
    const heroBackgroundImage = document.querySelector('.hero-background-image');
    const images = [
        "https://cdn.hailuoai.video/moss/prod/2025-11-09-22/user/multi_chat_file/1762699414852742039-443907409168678914_1762699414.png?x-oss-process=image/resize,w_1080/format,webp",
        "https://cdn.hailuoai.video/moss/prod/2025-11-09-21/user/multi_chat_file/1762694691401944407-443907409168678914_1762694691.png",
        "https://cdn.hailuoai.video/moss/prod/2025-11-09-22/user/multi_chat_file/1762699278131529529-443907409168678914_1762699277.png"
        // Add more image URLs here
    ];
    let currentImageIndex = 0;

    function changeHeroBackground() {
        heroBackgroundImage.style.backgroundImage = `url('${images[currentImageIndex]}')`;

        // Add a class for a fade-in effect (optional, but nice)
        heroBackgroundImage.classList.remove('fade-in');
        // Trigger reflow to restart animation
        void heroBackgroundImage.offsetWidth;
        heroBackgroundImage.classList.add('fade-in');


        currentImageIndex = (currentImageIndex + 1) % images.length; // Cycle through images
    }

    // Call it once immediately to set the first image
    changeHeroBackground();

    // Change background every 3 seconds (3000 milliseconds)
    setInterval(changeHeroBackground, 6000);

    // ... (rest of your existing JavaScript code) ...
});