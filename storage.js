function saveToLocalStorage(notesToSave) {
  localStorage.setItem("notes", JSON.stringify(notesToSave));
}

function loadNotes() {
  const saveNotes = localStorage.getItem("notes");

  if (saveNotes !== null) {
    return JSON.parse(saveNotes);
  }
return[];
}