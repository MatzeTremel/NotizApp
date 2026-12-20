const titleInput = document.querySelector(".content-input-text");
const textInput = document.querySelector(".content-textarea-text");
const notesList = document.querySelector(".notes-list");

function renderNotes(notesToRender, onNoteclick, currentActiveId) {
  notesList.innerHTML = "";

  notesToRender.forEach((note) => {
    const card = document.createElement("div");
    card.classList.add("card-sidebar");
    if (note.id === currentActiveId) {
      card.classList.add("active");
    }

    card.innerHTML = `<div class="cards-content">
    <p class="headline-text">${escapeHTML(note.title)}</p>
    <p class="content-text">${escapeHTML(note.text)}</p>
    <p class="date-text">${escapeHTML(note.date)}</p>
  </div>

  `;
    card.addEventListener("click", () => {
      onNoteclick(note);
    });
    notesList.appendChild(card);
  });
}
function escapeHTML(text) {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}

