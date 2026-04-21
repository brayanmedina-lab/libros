import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import { createOrden } from '../services/api';

function Cart() {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const items = useCartStore(state => state.items);
  const removeItem = useCartStore(state => state.removeItem);
  const updateQuantity = useCartStore(state => state.updateQuantity);
  const getTotal = useCartStore(state => state.getTotal);
  const clearCart = useCartStore(state => state.clearCart);

  const handleCheckout = async () => {
    if (items.length === 0) return;
    
    try {
      setLoading(true);
      const libros = items.map(item => ({
        id: item.id,
        titulo: item.titulo,
        precio: item.precio,
        cantidad: item.cantidad
      }));
      await createOrden(libros);
      clearCart();
      alert('¡Compra realizada con éxito!');
      navigate('/historial');
    } catch (err) {
      alert('Error al procesar la compra');
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (items.length === 0) {
    return (
      <div className="cart-empty">
        <h2>Tu carrito está vacío</h2>
        <button onClick={() => navigate('/')}>Ver Catálogo</button>
      </div>
    );
  }

  return (
    <div className="cart">
      <h2>Carrito de Compras</h2>
      <div className="cart-items">
        {items.map(item => (
          <div key={item.id} className="cart-item">
            <div className="cart-item-info">
              <h3>{item.titulo}</h3>
              <p className="price">${item.precio?.toFixed(2)}</p>
            </div>
            <div className="cart-item-actions">
              <button onClick={() => updateQuantity(item.id, item.cantidad - 1)}>-</button>
              <span>{item.cantidad}</span>
              <button onClick={() => updateQuantity(item.id, item.cantidad + 1)}>+</button>
              <button onClick={() => removeItem(item.id)} className="remove-btn">Eliminar</button>
            </div>
          </div>
        ))}
      </div>
      <div className="cart-total">
        <h3>Total: ${getTotal().toFixed(2)}</h3>
        <button 
          onClick={handleCheckout} 
          disabled={loading}
          className="checkout-btn"
        >
          {loading ? 'Procesando...' : 'Pagar'}
        </button>
      </div>
    </div>
  );
}

export default Cart;