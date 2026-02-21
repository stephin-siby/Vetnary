const hamburger = document.getElementById('hamburger');
const nav = document.querySelector('nav');

hamburger.addEventListener('click', () => {
    nav.classList.toggle('active');
});

const videoContainers = document.querySelectorAll('.video-container, .video-container2');

videoContainers.forEach(container => {
    const video = container.querySelector('video');
    const playBtn = container.querySelector('.play-btn');

    if (video && playBtn) {
        playBtn.addEventListener('click', () => {
            video.controls = true;
            playBtn.style.display = 'none';
            video.play();
        });

        document.addEventListener('click', (e) => {
            if (!container.contains(e.target)) {
                video.pause();
                video.currentTime = 0;
                video.controls = false;
                video.load();
                playBtn.style.display = 'flex';
            }
        });
    }
});

// Stats Counter Animation
const counters = document.querySelectorAll('.counter');
const animationSpeed = 200; // Lower is faster

const observeStats = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const counter = entry.target;

            const updateCount = () => {
                const target = +counter.getAttribute('data-target');
                const count = +counter.innerText.replace('+', '');

                // Calculate increment based on target size
                const increment = target / animationSpeed;

                if (count < target) {
                    counter.innerText = '+' + Math.ceil(count + increment);
                    setTimeout(updateCount, 15);
                } else {
                    counter.innerText = '+' + target;
                }
            };

            updateCount();
            observer.unobserve(counter); // Only run the animation once
        }
    });
}, { threshold: 0.5 }); // Trigger when 50% of the stat block is visible

counters.forEach(counter => {
    observeStats.observe(counter);
});
