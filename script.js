const books = document.querySelectorAll("nav button");
const pages = document.querySelectorAll("article");
const lines = document.querySelectorAll("blockquote button");

// Each book's aria-controls matches the id of its reading panel.
function selectBook(book) {
  for (const page of pages) {
    page.hidden = page.id !== book.getAttribute("aria-controls");
  }
  for (const item of books) {
    item.setAttribute("aria-pressed", item === book);
  }
}

for (const book of books) {
  book.onclick = () => selectBook(book);
}

function hideLine(line, index) {
  line.classList.remove("open");
  line.setAttribute("aria-label", "Reveal passage " + (index + 1));
}

lines.forEach((line, index) => {
  hideLine(line, index);
  line.onclick = () => {
    line.classList.add("open");
    line.removeAttribute("aria-label");
  };
});

document.querySelector("#reset").onclick = () => {
  lines.forEach(hideLine);
  selectBook(books[0]);
  books[0].focus();
};
