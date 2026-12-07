document.addEventListener("DOMContentLoaded", () => {
  const revBtn = document.getElementById("revBtn");
  const revText = document.getElementById("revText");

  const laps = [
    "Lap 1: IT Rookie",
    "Lap 2: Full Throttle Learning",
    "Lap 3: Clean Turns & Code"
  ];
  let idx = 0;

  if (revBtn && revText) {
    revBtn.addEventListener("click", () => {
      idx = (idx + 1) % laps.length;
      revText.textContent = laps[idx];
    });
  }

  const chips = document.querySelectorAll(".chip");
  chips.forEach((chip) => {
    chip.addEventListener("click", () => {
      chip.classList.toggle("active");
    });
  });
});