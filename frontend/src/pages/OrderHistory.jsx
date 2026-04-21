import { useState, useEffect } from 'react';
import { getMisOrdenes } from '../services/api';

function OrderHistory() {
  const [ordenes, setOrdenes] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchOrdenes = async () => {
      try {
        setLoading(true);
        const data = await getMisOrdenes();
        setOrdenes(data);
        setError(null);
      } catch (err) {
        setError('Error al cargar el historial');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchOrdenes();
  }, []);

  if (loading) {
    return <div className="loading">Cargando historial...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  if (ordenes.length === 0) {
    return (
      <div className="no-orders">
        <h2>No tienes compras realizadas</h2>
      </div>
    );
  }

  return (
    <div className="order-history">
      <h2>Mis Compras</h2>
      <table className="orders-table">
        <thead>
          <tr>
            <th>Fecha</th>
            <th>Libros</th>
            <th>Total</th>
          </tr>
        </thead>
        <tbody>
          {ordenes.map(orden => (
            <tr key={orden.id}>
              <td>{new Date(orden.fecha).toLocaleDateString()}</td>
              <td>
                <ul className="order-books">
                  {orden.libros?.map((libro, idx) => (
                    <li key={idx}>
                      {libro.titulo} (x{libro.cantidad})
                    </li>
                  ))}
                </ul>
              </td>
              <td>${orden.total?.toFixed(2)}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default OrderHistory;