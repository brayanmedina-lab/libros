import BookCard from './BookCard';

function BookGrid({ libros }) {
  if (!libros || libros.length === 0) {
    return <div className="no-books">No se encontraron libros</div>;
  }

  return (
    <div className="book-grid">
      {libros.map(libro => (
        <BookCard key={libro.id} book={libro} />
      ))}
    </div>
  );
}

export default BookGrid;