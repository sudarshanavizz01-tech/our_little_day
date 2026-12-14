console.log("Welcome to our anniversary website! 🤍");

// Reveal surprise message
function revealMessage() {
    const message = document.getElementById("secret-message");

    if (message) {
        message.style.display = "block";
    }
}

// Background music
async function toggleMusic() {
    const music = document.getElementById("background-music");
    const button = document.getElementById("music-button");

    if (!music || !button) return;

    if (music.paused) {
        try {
            await music.play();
            button.textContent = "♫ Pause Our Song";
            sessionStorage.setItem("musicPlaying", "true");
        } catch (error) {
            console.log("Music playback blocked:", error);
            button.textContent = "Try Playing Again ♡";
        }
    } else {
        music.pause();
        button.textContent = "♫ Play Our Song";
        sessionStorage.setItem("musicPlaying", "false");
    }
}

// Remember music position when changing pages
window.addEventListener("pagehide", function () {
    const music = document.getElementById("background-music");

    if (music) {
        sessionStorage.setItem("musicTime", music.currentTime);
        sessionStorage.setItem("musicPlaying", String(!music.paused));
    }
});

// Restore music on the next page
window.addEventListener("DOMContentLoaded", function () {
    const music = document.getElementById("background-music");
    const button = document.getElementById("music-button");

    if (!music || !button) return;

    const savedTime = sessionStorage.getItem("musicTime");
    const wasPlaying = sessionStorage.getItem("musicPlaying");

    if (savedTime !== null) {
        music.addEventListener("loadedmetadata", function () {
            music.currentTime = Number(savedTime) || 0;
        }, { once: true });
    }

    if (wasPlaying === "true") {
        music.play()
            .then(() => {
                button.textContent = "♫ Pause Our Song";
            })
            .catch(() => {
                button.textContent = "♫ Play Our Song";
            });
    }
});