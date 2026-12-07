
const envelope = document.getElementById("envelope");
const openBtn = document.getElementById("openBtn");
const message = document.getElementById("message");
const instruction = document.getElementById("instruction");

const surpriseBtn = document.getElementById("surpriseBtn");
const surprise = document.getElementById("surprise");

const bgm = document.getElementById("bgm");
const musicBtn = document.getElementById("musicBtn");
const musicStatus = document.getElementById("musicStatus");
const musicBars = document.getElementById("musicBars");

// Open birthday letter
openBtn.addEventListener("click", function() {

    envelope.classList.add("open");

    openBtn.style.display = "none";
    instruction.style.display = "none";

    setTimeout(function() {
        message.classList.add("show");
        createConfetti();
    }, 900);

    // Play background music
    bgm.play().then(function() {
        updateMusic(true);
    }).catch(function() {
        musicStatus.textContent = "Click ♫ to play music";
        updateMusic(false);
    });

});

// Music player
musicBtn.addEventListener("click", function() {

    if (bgm.paused) {

        bgm.play().then(function() {
            updateMusic(true);
        }).catch(function() {
            musicStatus.textContent = "Unable to play music";
        });

    } else {

        bgm.pause();
        updateMusic(false);

    }

});

// Update music player appearance
function updateMusic(isPlaying) {

    if (isPlaying) {

        musicBtn.textContent = "Ⅱ";
        musicStatus.textContent = "Now playing...";
        musicBars.classList.add("playing");

    } else {

        musicBtn.textContent = "♫";
        musicStatus.textContent = "Music is paused";
        musicBars.classList.remove("playing");

    }

}

// Surprise message
surpriseBtn.addEventListener("click", function() {

    surprise.classList.toggle("show");

    if (surprise.classList.contains("show")) {

        surpriseBtn.textContent = "Close Surprise ♡";
        createConfetti();

    } else {

        surpriseBtn.textContent = "One More Thing... 🌼";

    }

});

// Confetti animation
function createConfetti() {

    const container = document.getElementById("confetti-container");

    const colors = [
        "#a8c59a",
        "#dcebd7",
        "#f5e9b9",
        "#789b70",
        "#c5d8b8",
        "#fffdf4"
    ];

    for (let i = 0; i < 100; i++) {

        const confetti = document.createElement("div");

        confetti.classList.add("confetti");

        confetti.style.left = Math.random() * 100 + "vw";

        confetti.style.backgroundColor =
            colors[Math.floor(Math.random() * colors.length)];

        confetti.style.animationDuration =
            (Math.random() * 2 + 2) + "s";

        confetti.style.animationDelay =
            Math.random() + "s";

        confetti.style.borderRadius =
            Math.random() > 0.5 ? "50%" : "2px";

        container.appendChild(confetti);

        setTimeout(function() {
            confetti.remove();
        }, 5000);

    }

}

// Keep music controls synchronized
bgm.addEventListener("pause", function() {
    updateMusic(false);
});

bgm.addEventListener("play", function() {
    updateMusic(true);
});
