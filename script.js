document.addEventListener("DOMContentLoaded", () => {
  const elements = document.querySelectorAll(".element");
  const infoText = document.getElementById("infoText");
  let selectedElement = null;

  function updateInfo(el) {
    const num = el.dataset.num;
    const symbol = el.dataset.symbol;
    const name = el.dataset.name;
    const category = el.dataset.category;

    infoText.innerHTML =
      `<strong>${name} (${symbol})</strong> — Atomic Number: <strong>${num}</strong> | Category: <strong>${category}</strong>`;
  }

  elements.forEach((el) => {
    // Hover effect
    el.addEventListener("mouseenter", () => {
      updateInfo(el);
    });

    // Click to pin/highlight
    el.addEventListener("click", () => {
      if (selectedElement && selectedElement !== el) {
        selectedElement.classList.remove("active");
      }
      el.classList.toggle("active");
      selectedElement = el.classList.contains("active") ? el : null;
      updateInfo(el);
    });
  });

  // Reset info when leaving table if no element is pinned
  const table = document.getElementById("periodicTable");
  table.addEventListener("mouseleave", () => {
    if (!selectedElement) {
      infoText.textContent =
        "Kisi bhi element par click ya hover karein uski detail dekhne ke liye.";
    }
  });
});