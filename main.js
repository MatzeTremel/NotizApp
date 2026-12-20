const saveBtn = document.querySelector(".style-btn-save");
const cleanBtn = document.querySelector(".style-btn-add");
const deleteBtn = document.querySelector(".style-btn-delete");

let notes = [];
let activeNoteId = null;
saveBtn.addEventListener("click", () => {
  if (titleInput.value.trim() === "" || textInput.value.trim() === "") {
    alert("Bitte fülle die felder aus ");
    return;
  }
  if (activeNoteId === null) {
    const newNote = {
      id: Date.now(),
      title: titleInput.value.trim(),
      text: textInput.value.trim(),
      date: new Date().toLocaleString("de-DE"),
    };
    notes.push(newNote);
  } else {
    const existingNote = notes.find((note) => note.id === activeNoteId);
    existingNote.title = titleInput.value.trim();
    existingNote.text = textInput.value.trim();
    existingNote.date = new Date().toLocaleString("de-DE");
  }
  clean();
  renderNotes(notes, selectNote, activeNoteId);

  saveToLocalStorage(notes);
});

cleanBtn.addEventListener("click", () => {
  clean();
  renderNotes(notes, selectNote, activeNoteId);
  titleInput.focus();
});

deleteBtn.addEventListener("click", () => {
  if (activeNoteId === null) {
    alert("Bitte wähle zuerst eine Notiz aus!");
    return;
  }
  notes = notes.filter((note) => note.id !== activeNoteId);
  clean();
  renderNotes(notes, selectNote, activeNoteId);

  saveToLocalStorage(notes);
});

function clean() {
  titleInput.value = "";
  textInput.value = "";
  activeNoteId = null;
}

function selectNote(note) {
  activeNoteId = note.id;
  titleInput.value = note.title;
  renderNotes(notes, selectNote, activeNoteId);
  textInput.value = note.text;
}

notes = loadNotes();
renderNotes(notes, selectNote, activeNoteId);
