import { useState } from "react";
import { Link } from "react-router-dom";
import Navbar from "../components/Navbar";

export default function Books() {
  const [books, setBooks] = useState([
    { id: 1, title: "React Dasar" },
    { id: 2, title: "JavaScript Lanjut" },
  ]);

  const [newBook, setNewBook] = useState("");

  const addBook = () => {
    if (!newBook) return;

    const newData = {
      id: books.length + 1,
      title: newBook,
    };

    setBooks([...books, newData]);
    setNewBook("");
  };

  const deleteBook = (id) => {
    setBooks(books.filter((b) => b.id !== id));
  };

  return (
    <div>
      <Navbar />
      <div className="container">
        <h1>📚 Daftar Buku</h1>

        <input
          type="text"
          placeholder="Tambah buku..."
          value={newBook}
          onChange={(e) => setNewBook(e.target.value)}
        />
        <button onClick={addBook}>Tambah</button>

        {books.map((book) => (
          <div className="card" key={book.id}>
            <Link to={`/books/${book.id}`}>{book.title}</Link>
            <button onClick={() => deleteBook(book.id)}>Hapus</button>
          </div>
        ))}
      </div>
    </div>
  );
}