document.addEventListener("DOMContentLoaded", () => {
    const app = document.getElementById("app");
    const audio = document.getElementById("audio-track");
    const playBtn = document.getElementById("btn-play");
    const prevBtn = document.getElementById("btn-prev");
    const nextBtn = document.getElementById("btn-next");
    const loopBtn = document.getElementById("btn-loop");
    const shuffleBtn = document.getElementById("btn-shuffle");
    
    const iconPlay = document.getElementById("icon-play");
    const iconPause = document.getElementById("icon-pause");
    const vinyl = document.getElementById("vinyl");
    
    const progressContainer = document.getElementById("progress-container");
    const progressFilled = document.getElementById("progress");
    const thumb = document.getElementById("thumb");
    const currTimeEl = document.getElementById("curr-time");
    const totalTimeEl = document.getElementById("total-time");

    function resizeApp() {
        const windowWidth = window.innerWidth;
        const windowHeight = window.innerHeight;
        const scaleX = windowWidth / 390;
        const scaleY = windowHeight / 844;
        const scale = Math.min(scaleX, scaleY);
        app.style.transform = `scale(${scale})`;
    }
    window.addEventListener("resize", resizeApp);
    resizeApp();

    function formatTime(seconds) {
        if (isNaN(seconds)) return "0:00";
        const m = Math.floor(seconds / 60);
        const s = Math.floor(seconds % 60);
        return `${m}:${s < 10 ? "0" : ""}${s}`;
    }

    audio.addEventListener("loadedmetadata", () => {
        totalTimeEl.textContent = formatTime(audio.duration);
    });

    function togglePlay() {
        if (audio.paused) {
            audio.play();
            iconPlay.style.display = "none";
            iconPause.style.display = "block";
            vinyl.style.animationPlayState = "running";
        } else {
            audio.pause();
            iconPlay.style.display = "block";
            iconPause.style.display = "none";
            vinyl.style.animationPlayState = "paused";
        }
    }

    playBtn.addEventListener("click", togglePlay);

    prevBtn.addEventListener("click", () => {
        audio.currentTime = 0;
        if (audio.paused) togglePlay();
    });

    nextBtn.addEventListener("click", () => {
        audio.currentTime = 0;
        if (audio.paused) togglePlay();
    });

    loopBtn.addEventListener("click", () => {
        audio.loop = !audio.loop;
        loopBtn.classList.toggle("active");
    });

    shuffleBtn.addEventListener("click", () => {
        shuffleBtn.classList.toggle("active");
    });

    audio.addEventListener("timeupdate", () => {
        const percent = (audio.currentTime / audio.duration) * 100;
        progressFilled.style.width = `${percent}%`;
        thumb.style.left = `${percent}%`;
        currTimeEl.textContent = formatTime(audio.currentTime);
    });

    progressContainer.addEventListener("click", (e) => {
        const rect = progressContainer.getBoundingClientRect();
        const clickX = e.clientX - rect.left;
        const width = rect.width;
        const percent = clickX / width;
        audio.currentTime = percent * audio.duration;
    });

    audio.addEventListener("ended", () => {
        if (!audio.loop) {
            iconPlay.style.display = "block";
            iconPause.style.display = "none";
            vinyl.style.animationPlayState = "paused";
        }
    });
});