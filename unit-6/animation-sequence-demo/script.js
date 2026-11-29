const animObject = document.querySelector('#anim-object');
const playButton = document.querySelector('#play');
const resetButton = document.querySelector('#reset');
const durationInput = document.querySelector('#duration');
const durationOutput = document.querySelector('#duration-output');

const resetAnimation = () => {
    animObject.classList.remove('is-playing');
    playButton.textContent = 'Play sequence';
};

durationInput.addEventListener('input', ({ target }) => {
    const duration = `${target.value}s`;
    document.documentElement.style.setProperty('--duration', duration);
    durationOutput.textContent = duration;
});

playButton.addEventListener('click', () => {
    resetAnimation();
    requestAnimationFrame(() => {
        animObject.classList.add('is-playing');
        playButton.textContent = 'Replay sequence';
    });
});

animObject.addEventListener('animationend', () => {
    animObject.classList.remove('is-playing');
});


resetButton.addEventListener('click', resetAnimation);

