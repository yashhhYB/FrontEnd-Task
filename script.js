

document.addEventListener("DOMContentLoaded", () => {

    const columns = document.querySelectorAll('.roll');

    if (columns.length >= 2) {
        const middleColumn = columns[1];
        const middleTrack = middleColumn.querySelector('.roll__track');

        if (middleTrack) {
            let userHovering = false;

            middleColumn.addEventListener('mouseenter', () => {
                userHovering = true;
                middleTrack.style.animationPlayState = "paused";
            });

            middleColumn.addEventListener('mouseleave', () => {
                userHovering = false;
                if (middleTrack.dataset.cyclePhase === 'running') {
                    middleTrack.style.animationPlayState = "running";
                }
            });


            const runDuration = 3000;
            const pauseDuration = 1500;
            const totalCycle = runDuration + pauseDuration;

            const startCycle = () => {
                middleTrack.dataset.cyclePhase = 'running';
                if (!userHovering) {
                    middleTrack.style.animationPlayState = "running";
                }

                setTimeout(() => {
                    middleTrack.dataset.cyclePhase = 'paused';
                    middleTrack.style.animationPlayState = "paused";
                }, runDuration);
            };

            startCycle();
            setInterval(startCycle, totalCycle);
        }
    }


    const initSlider = (container) => {
        if (!container) return;

        const wrapper = container.querySelector('.slider-wrapper');

        let prevBtn = container.querySelector('.prev');
        let nextBtn = container.querySelector('.next');

        if (!prevBtn || !nextBtn) {
            const nextSibling = container.nextElementSibling;
            if (nextSibling && nextSibling.classList.contains('hero-curve')) {
                prevBtn = nextSibling.querySelector('.prev');
                nextBtn = nextSibling.querySelector('.next');
            }
        }

        if (!wrapper || !prevBtn || !nextBtn) return;

        const scrollAmount = 320;

        nextBtn.addEventListener('click', () => {
            wrapper.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });

        prevBtn.addEventListener('click', () => {
            wrapper.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
    };

    initSlider(document.getElementById('categoriesSlider'));
    initSlider(document.getElementById('featuresSlider'));


    const navbar = document.querySelector('.navbar');

    if (navbar) {
        window.addEventListener('scroll', () => {
            navbar.classList.toggle('navbar--scrolled', window.scrollY > 50);
        });
    }
});
