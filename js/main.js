/* main.js
   - toggles active card on radio click (or label click)
   - shows correct number of variant rows per card (data-rows)
   - updates the total amount display based on selected card's data-price
*/

document.addEventListener("DOMContentLoaded", () => {
  const cards = Array.from(document.querySelectorAll(".card.item"));
  const radios = Array.from(document.querySelectorAll(".plan-radio"));
  const totalEl = document.getElementById("totalAmount");

  function setActiveCard(activeCard) {
    cards.forEach(card => {
      card.classList.remove("active");
      // Uncheck radio visually
      const r = card.querySelector(".plan-radio");
      if (r) r.checked = false;
    });

    // Activate clicked
    activeCard.classList.add("active");
    const radio = activeCard.querySelector(".plan-radio");
    if (radio) radio.checked = true;

    // Update total using data-price attribute
    const price = parseFloat(activeCard.getAttribute("data-price") || "0");
    totalEl.textContent = `$${price.toFixed(2)} USD`;
  }

  // Initial: find checked radio or default to the first card marked .active or first card
  let initial = document.querySelector(".card.item.active") || document.querySelector(".card.item");
  if (initial) setActiveCard(initial);

  // Clicking the label (card) will activate it
  cards.forEach(card => {
    card.addEventListener("click", (e) => {
      // Avoid toggling when clicking inside selects
      const tag = e.target.tagName.toLowerCase();
      if (tag === "select" || tag === "option") return;
      setActiveCard(card);
    });

    // Clicking the radio input should also activate
    const radio = card.querySelector(".plan-radio");
    if (radio) {
      radio.addEventListener("change", () => setActiveCard(card));
    }
  });
});
