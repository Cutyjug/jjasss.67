// Highlights the clicked Feudatory card and shows a short note.
// All six cards are treated equally: selecting one does not change any others.

const cards = document.querySelectorAll(".card");
const note = document.getElementById("note");

cards.forEach((card) => {
  card.addEventListener("click", () => {
    cards.forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    note.textContent = `${card.dataset.name} — Feudatory, equal in power.`;
  });
});
