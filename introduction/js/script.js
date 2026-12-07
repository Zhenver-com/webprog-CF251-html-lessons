/* ==========================================================================
   SCRIPT.JS — Interactive Basketball & Profile Touches
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
  initHobbyHighlight();
  initBasketballCheer();
  initPhotoLightbox();
});

/**
 * 1. Highlight hobbies on click so visitors can emphasize interests
 */
function initHobbyHighlight() {
  const chips = document.querySelectorAll(".chip");
  if (!chips.length) return;

  chips.forEach((chip) => {
    chip.style.cursor = "pointer";
    chip.setAttribute("title", "Click to highlight");

    chip.addEventListener("click", () => {
      chip.classList.toggle("chip-selected");
    });
  });
}

/**
 * 2. Cycle a quick basketball/IT motivation line when clicking the court badge
 */
function initBasketballCheer() {
  const courtTag = document.querySelector(".court-tag");
  if (!courtTag) return;

  const label = courtTag.querySelector("span");
  if (!label) return;

  const lines = [
    "Playmaker in Training",
    "Practice Every Day • Code & Court",
    "Nothing But Net • Keep Learning",
    "HUMSS to IT • Game On"
  ];

  let currentIndex = 0;
  courtTag.style.cursor = "pointer";
  courtTag.setAttribute("title", "Click for another court line");

  courtTag.addEventListener("click", () => {
    currentIndex = (currentIndex + 1) % lines.length;
    label.textContent = lines[currentIndex];
  });
}

/**
 * 3. Simple modal preview when clicking a gallery photo
 */
function initPhotoLightbox() {
  const photos = document.querySelectorAll(".photo-frame img");
  if (!photos.length) return;

  // Create modal elements
  const backdrop = document.createElement("div");
  backdrop.className = "photo-modal";
  backdrop.setAttribute("role", "dialog");
  backdrop.setAttribute("aria-modal", "true");
  backdrop.setAttribute("aria-label", "Photo preview");
  backdrop.hidden = true;

  backdrop.innerHTML = `
    <div class="photo-modal-box">
      <button type="button" class="photo-modal-close" aria-label="Close preview">×</button>
      <img src="" alt="" />
      <p class="photo-modal-caption"></p>
    </div>
  `;

  document.body.appendChild(backdrop);

  const modalImg = backdrop.querySelector("img");
  const modalCaption = backdrop.querySelector(".photo-modal-caption");
  const closeBtn = backdrop.querySelector(".photo-modal-close");

  function closeModal() {
    backdrop.hidden = true;
    modalImg.src = "";
  }

  photos.forEach((img) => {
    img.style.cursor = "pointer";
    img.addEventListener("click", () => {
      const figure = img.closest("figure");
      const captionText = figure?.querySelector("figcaption")?.textContent || img.alt;

      modalImg.src = img.src;
      modalImg.alt = img.alt;
      modalCaption.textContent = captionText;
      backdrop.hidden = false;
    });
  });

  closeBtn.addEventListener("click", closeModal);

  backdrop.addEventListener("click", (event) => {
    if (event.target === backdrop) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !backdrop.hidden) {
      closeModal();
    }
  });
}
