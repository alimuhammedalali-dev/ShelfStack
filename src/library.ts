type BookId = string;
interface Book {
  id: BookId,
  title: string,
  isbn: string,
  author: string;
}
interface Loan {
  readonly id: string,
  bookId: string,
  memberId: string;
}
function addBook(list: Book[], book: Book): Book[] {
  return [...list, book];
}
function findByIsbn(list: Book[], isbn: string): Book | undefined {
  const bookByIsbn = list.find((e) => e.isbn.includes(isbn));
  return bookByIsbn;
}
const newBook: Book = {
    id: "1",
    title: "The Clean Code",
    isbn: "978-0132350884",
    author: "Robert C. Martin"
};
let library : Book[] = []
  library = addBook( library, newBook);
console.log("Library after adding a book:", library)

const foundBook = findByIsbn(library, "978-0132350884");

if (foundBook) 
    console.log("Book Found:", foundBook.title);
else{
    console.log("Book not found!");
}
