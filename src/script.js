editable = document.getElementById('q&a');
// Allows user to edit the webpage part by making the element editable and saving the edit locally
window.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('savedContent');
    if (saved !== null) {
      editable.innerHTML = saved; //Reurns saved edits on load
    }
  });

editable.addEventListener('input', () => {
  localStorage.setItem('savedContent', editable.innerHTML); // Saves edits to the local storage
});