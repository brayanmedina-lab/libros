import useCartStore from '../store/cartStore';

function BookCard({ book }) {
  const addItem = useCartStore(state => state.addItem);

  return (
    <div className="book-card">
      <div className="book-cover">
        {book.imagen ? (
          <img src={book.imagen} alt={book.titulo} />
        ) : (
          <div className="book-placeholder">📖</div>
        )}
      </div>
      <div className="book-info">
        <h3 className="book-title">{book.titulo}</h3>
        <p className="book-price">${book.precio?.toFixed(2)}</p>
        <button 
          onClick={() => addItem(book)}
          className="add-to-cart-btn"
        >
          Agregar al Carrito
        </button>
      </div>
    </div>
  );
}

export default BookCard;