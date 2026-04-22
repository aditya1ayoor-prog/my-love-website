// NAVIGATION
function goTo(page) {
    localStorage.setItem("nextPage", page);
    window.location.href = "loader.html";
}

// MUSIC
let musicStarted = false;

function toggleMusic() {
    const music = document.getElementById("bgMusic");
    const btn = document.getElementById("musicBtn");

    if (music.paused) {
        music.play();
        btn.innerText = "🔊";
    } else {
        music.pause();
        btn.innerText = "🔇";
    }
}

function startMusicOnce() {
    if (!musicStarted) {
        const music = document.getElementById("bgMusic");
        if (music) {
            music.play().catch(() => {});
            document.getElementById("musicBtn").innerText = "🔊";
            musicStarted = true;
        }
    }
}

document.addEventListener("click", startMusicOnce);
document.addEventListener("touchstart", startMusicOnce);

// FLOATING HEARTS
setInterval(() => {
    let heart = document.createElement("div");
    heart.className = "heart";
    heart.innerHTML = "❤️";
    heart.style.left = Math.random() * 100 + "vw";
    document.body.appendChild(heart);
    setTimeout(() => heart.remove(), 5000);
}, 400);

// HOLD BUTTON
window.addEventListener("DOMContentLoaded", () => {

    const holdBtn = document.getElementById("holdBtn");
    const holdMsg = document.getElementById("holdMessage");

    let holdTimer;

    if (!holdBtn) return;

    function startHold() {
        holdBtn.classList.add("shake");

        holdTimer = setTimeout(() => {
            explodeEffect(holdBtn);
            showLoveMessage();
        }, 800);
    }

    function stopHold() {
        holdBtn.classList.remove("shake");
        clearTimeout(holdTimer);
    }

    holdBtn.addEventListener("mousedown", startHold);
    holdBtn.addEventListener("mouseup", stopHold);
    holdBtn.addEventListener("mouseleave", stopHold);
    holdBtn.addEventListener("touchstart", startHold);
    holdBtn.addEventListener("touchend", stopHold);

    function explodeEffect(btn) {
        let emojis = ["❤️","💖","✨","💕","💘"];
        const rect = btn.getBoundingClientRect();

        for (let i = 0; i < 25; i++) {
            let p = document.createElement("div");
            p.className = "particle";
            p.innerHTML = emojis[Math.floor(Math.random() * emojis.length)];

            let x = (Math.random() - 0.5) * 300 + "px";
            let y = (Math.random() - 0.5) * 300 + "px";

            p.style.setProperty("--x", x);
            p.style.setProperty("--y", y);

            p.style.left = rect.left + rect.width / 2 + "px";
            p.style.top = rect.top + rect.height / 2 + "px";

            document.body.appendChild(p);

            setTimeout(() => p.remove(), 1000);
        }
    }

    function showLoveMessage() {
        holdMsg.innerText = "You unlocked my heart ❤️ I love you forever babe 🥺";

        setTimeout(() => {
            holdMsg.innerText += "\n\nNo matter the distance… it’s always you.";
        }, 2000);
    }
});

// TAP + POPUP SYSTEM
let taps = 0;
let unlocked = false;

function unlockMessage() {
    taps++;

    const text = document.getElementById("secretText");

    if (taps === 1) text.innerText = "hmm… again 👀";
    else if (taps === 2) text.innerText = "you’re curious huh 😏";
    else if (taps === 3) text.innerText = "almost there… 💕";
    else if (taps === 4) text.innerText = "one more time 🥺";
    else if (taps === 5) {
        document.getElementById("popup").style.display = "flex";
    }
}

// PASSWORD
function checkPassword() {
    const input = document.getElementById("passwordInput").value.toLowerCase().trim();
    const text = document.getElementById("popupText");

    if (input === "i love you") {
        text.innerText = "there you go 💖 I love you more than anything ❤️";

        unlocked = true;

        document.querySelector("#popup .close-btn").innerText = "✔";
    } else {
        text.innerText = "wrong 😭 try again";
    }
}

// CLOSE LOGIC (FIXED)
function fakeClose() {
    const popup = document.getElementById("popup");
    const popup2 = document.getElementById("popup2");

    if (unlocked) {
        popup.style.display = "none";

        // reset for next time
        unlocked = false;
        taps = 0;
    } else {
        popup2.style.display = "flex";
    }
}

// SECOND POPUP CLOSE (MISSING BEFORE)
function closeSecond() {
    document.getElementById("popup2").style.display = "none";
}