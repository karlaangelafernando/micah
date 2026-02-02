// =========================
// Elements
// =========================
const envelope = document.getElementById("envelope-container");
const letter = document.getElementById("letter-container");
const letterWindow = document.querySelector(".letter-window");

const noBtn = document.querySelector(".no-btn");
const yesBtn = document.querySelector(".yes-btn");

const title = document.getElementById("letter-title");
const catImg = document.getElementById("letter-cat");
const buttons = document.getElementById("letter-buttons");

const finalYes = document.getElementById("final-content");
const finalNo = document.getElementById("no-result");

// 🎵 Music
const music = document.getElementById("bg-music");

// =========================
// Music: try to start on load (muted)
// =========================
async function startMusicMuted() {
  if (!music) return;

  try {
    music.muted = true;
    music.volume = 0.7;
    await music.play(); // Some browsers require this even if autoplay is set
    // console.log("Music started (muted).");
  } catch (err) {
    // Autoplay might be blocked until a user gesture
    console.log("Autoplay blocked (will start on first click):", err);
  }
}

window.addEventListener("load", () => {
  startMusicMuted();
});

// Fallback: first user gesture anywhere starts it (muted)
// (then your envelope click will unmute)
document.addEventListener(
  "click",
  async () => {
    if (!music) return;
    if (!music.paused) return;

    try {
      music.muted = true;
      music.volume = 0.7;
      await music.play();
      // console.log("Music started after first click (muted).");
    } catch (err) {
      console.log("Still cannot start audio:", err);
    }
  },
  { once: true }
);

// =========================
// Open Letter + unmute music
// =========================
envelope.addEventListener("click", async () => {
  envelope.style.display = "none";
  letter.style.display = "flex";

  // Ensure audio is playing, then unmute
  try {
    if (music && music.paused) {
      music.muted = true;
      await music.play();
    }
    if (music) {
      music.muted = false;
      music.volume = 0.7;
    }
  } catch (err) {
    console.log("Could not start/unmute music:", err);
  }

  setTimeout(() => {
    letterWindow.classList.add("open");
  }, 50);
});

// =========================
// YES button grows
// =========================
let yesScale = 1;

yesBtn.style.position = "fixed";
yesBtn.style.top = "50%";
yesBtn.style.left = "50%";
yesBtn.style.transformOrigin = "center center";
yesBtn.style.transition = "transform 0.3s ease";
yesBtn.style.zIndex = "10";
yesBtn.style.transform = "translate(-50%, -50%) scale(1)";

function growYes() {
  yesScale += 0.6;
  yesBtn.style.transform = `translate(-50%, -50%) scale(${yesScale})`;
}

// =========================
// NO button runs away
// =========================
noBtn.addEventListener("mouseover", () => {
  const min = 120;
  const max = 220;

  const distance = Math.random() * (max - min) + min;
  const angle = Math.random() * Math.PI * 2;

  const moveX = Math.cos(angle) * distance;
  const moveY = Math.sin(angle) * distance;

  noBtn.style.transition = "transform 0.25s ease";
  noBtn.style.transform = `translate(${moveX}px, ${moveY}px)`;

  growYes();
});

// =========================
// YES clicked → final YES image
// =========================
yesBtn.addEventListener("click", () => {
  title.textContent = "I LOVE YOU, MICAH!😚🥰😘💖";

  letterWindow.classList.add("final");
  buttons.style.display = "none";

  finalNo.style.display = "none";
  finalYes.style.display = "block";
});

// =========================
// NO clicked → final NO image
// =========================
noBtn.addEventListener("click", () => {
  title.textContent = "NO??? 😭";

  buttons.style.display = "none";

  finalYes.style.display = "none";
  finalNo.style.display = "block";
});