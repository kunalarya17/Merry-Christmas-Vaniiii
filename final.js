/* SNOWFALL */
const snowContainer = document.querySelector(".snow-container");

setInterval(() => {
  const flake = document.createElement("div");
  flake.className = "snowflake";
  flake.style.left = Math.random() * 100 + "vw";
  flake.style.animationDuration = 8 + Math.random() * 6 + "s";
  snowContainer.appendChild(flake);

  setTimeout(() => flake.remove(), 14000);
}, 400);
