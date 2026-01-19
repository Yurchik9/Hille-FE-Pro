function timer() {
    let time = 66;

    const display = document.getElementById('timerDisplay');

    const intervalId = setInterval(() => {
        const minutes = Math.floor(time / 60);
        const seconds = time % 60;
        display.textContent =
            `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;

        time--;
        if (time < 0) {
            clearInterval(intervalId);
            display.textContent = '00:00';
        }
    }, 1000);
}

timer()