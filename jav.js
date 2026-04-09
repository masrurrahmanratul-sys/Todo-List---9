const myLibrary = [];


class Book {
  constructor(title, author, pages, hasRead) {
  this.id = crypto.randomUUID();
  this.title = title;
  this.author = author;
  this.pages = pages;
  this.hasRead = hasRead;
  
};
toggleRead() {
    this.hasRead = !this.hasRead;
};

};
function addBookToLibrary(title, author, pages, hasRead) {
  const newBook = new Book(title, author, pages, hasRead);
  myLibrary.push(newBook);
}


function displayBooks() {
  const libraryContainer = document.getElementById('library-container');
  libraryContainer.innerHTML = '';
  
  myLibrary.forEach(book => {
    const bookCard = document.createElement('div');
    bookCard.classList.add('book-card');
    bookCard.dataset.id = book.id; // Store the book's ID for future reference  
    
    const title = document.createElement('h2');
    title.textContent = book.title;
    
    const author = document.createElement('p');
    author.textContent = `Author: ${book.author}`;
    
    const pages = document.createElement('p');
    pages.textContent = `Pages: ${book.pages}`;
    
    const hasRead = document.createElement('p');
    hasRead.textContent = `Read: ${book.hasRead ? 'Yes' : 'No'}`;
    
    
     
  
    bookCard.appendChild(title);
    bookCard.appendChild(author);
    bookCard.appendChild(pages);
    bookCard.appendChild(hasRead);
    
    libraryContainer.appendChild(bookCard);


    const deleteBtn = document.createElement('button');
    deleteBtn.textContent = 'Delete';
    deleteBtn.addEventListener('click', () => {
      const bookId = bookCard.dataset.id;
      const bookIndex = myLibrary.findIndex(b => b.id === bookId);
      if (bookIndex !== -1) {
        myLibrary.splice(bookIndex, 1);
        displayBooks();
      }
    });

    const toggleReadBtn = document.createElement('button');
    toggleReadBtn.textContent = 'Toggle Read';
    toggleReadBtn.addEventListener('click', () => {
      book.toggleRead();
      displayBooks();
    });

    bookCard.appendChild(deleteBtn);
    bookCard.appendChild(toggleReadBtn);
    
  });
};

displayBooks();


const dialog = document.querySelector("#book-dialog");
const newBookBtn = document.querySelector("#new-book-btn");
const closeBtn = document.querySelector("#close-btn");
const form = document.querySelector("#book-form");

newBookBtn.addEventListener("click", () => {
  dialog.showModal();
});

closeBtn.addEventListener("click", () => {
  dialog.close();
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  
  const title = document.querySelector("#title").value;
    const author = document.querySelector("#author").value;
    const pages = document.querySelector("#pages").value;
    const hasRead = document.querySelector("#hasRead").checked;

  addBookToLibrary(title, author, pages, hasRead);
  displayBooks();

  form.reset();
  dialog.close();
});
