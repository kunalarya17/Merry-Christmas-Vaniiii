const progress = document.getElementById("loadingProgress");

// Force reflow so animation always starts
requestAnimationFrame(() => {
  progress.style.width = "100%";
});

// Redirect AFTER animation completes
setTimeout(() => {
  window.location.href = "final.html";
}, 1500);
