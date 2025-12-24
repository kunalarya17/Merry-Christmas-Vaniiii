/* ============================= */
/* ELEMENT REFERENCES            */
/* ============================= */
const revealBtn = document.getElementById("revealBtn");
const overlay = document.getElementById("overlay");
const popupText = document.getElementById("popupText");
const popupActions = document.getElementById("popupActions");

/* ============================= */
/* 🎄 TARGET DATE (IST)          */
/* ============================= */
/*
  25 December 2025, 00:00 IST
*/
const targetDate = new Date("2025-12-25T00:00:00+05:30");

/* ============================= */
/* COUNTDOWN TIMER               */
/* ============================= */
const countdownInterval = setInterval(updateCountdown, 1000);
updateCountdown();

function updateCountdown() {
  const now = new Date();
  const diff = targetDate - now;

  if (diff <= 0) {
    clearInterval(countdownInterval);
    unlockReveal();
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);
  const seconds = Math.floor((diff / 1000) % 60);

  revealBtn.classList.remove("active");
  revealBtn.style.cursor = "not-allowed";
  revealBtn.innerText =
    `${days}d ${pad(hours)}h ${pad(minutes)}m ${pad(seconds)}s`;
}

function pad(num) {
  return num.toString().padStart(2, "0");
}

/* ============================= */
/* UNLOCK REVEAL + CONFETTI 🎉   */
/* ============================= */
function unlockReveal() {
  revealBtn.classList.add("active");
  revealBtn.style.cursor = "pointer";
  revealBtn.innerText = "'Unwrap'🎁";
  launchConfetti();
}

/* ============================= */
/* CONFETTI ANIMATION            */
/* ============================= */
function launchConfetti() {
  const duration = 2500;
  const end = Date.now() + duration;

  (function frame() {
    confetti({
      particleCount: 6,
      angle: 60,
      spread: 70,
      origin: { x: 0 }
    });
    confetti({
      particleCount: 6,
      angle: 120,
      spread: 70,
      origin: { x: 1 }
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();
}

/* ============================= */
/* POPUP FLOW (CUSTOMIZE TEXT)   */
/* ============================= */
revealBtn.addEventListener("click", () => {
  if (!revealBtn.classList.contains("active")) return;

  showPopup("You sure Vani?", [
    { text: "YESS", action: secondPopup },
    { text: "HAAN", action: secondPopup }
  ]);
});

/* ============================= */
/* SECOND POPUP                  */
/* ============================= */
function secondPopup() {
  showPopup("Soch lijiye madam ji 😙", [
    {
      text: "SOCH LIYA",
      action: () => {
        window.location.href = "loading.html";
      }
    }
  ]);
}

/* ============================= */
/* POPUP RENDERER (DO NOT TOUCH) */
/* ============================= */
function showPopup(text, buttons) {
  overlay.classList.remove("hidden");

  const card = overlay.querySelector(".popup-card");

  // Force animation replay
  card.classList.remove("popup-card");
  void card.offsetWidth;
  card.classList.add("popup-card");

  popupText.innerText = text;
  popupActions.innerHTML = "";

  buttons.forEach(btn => {
    const b = document.createElement("button");
    b.className = "popup-btn primary";
    b.innerText = btn.text;
    b.onclick = btn.action;
    popupActions.appendChild(b);
  });
}

/* ============================= */
/* ❄️ SNOWFALL (FIRST PAGE)      */
/* ============================= */
const snowContainer = document.querySelector(".snow-container");

if (snowContainer) {
  setInterval(() => {
    const flake = document.createElement("div");
    flake.className = "snowflake";
    flake.style.left = Math.random() * 100 + "vw";
    flake.style.animationDuration = 8 + Math.random() * 6 + "s";
    flake.style.opacity = Math.random();

    snowContainer.appendChild(flake);

    setTimeout(() => {
      flake.remove();
    }, 14000);
  }, 400);
}
