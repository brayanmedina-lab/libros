import { useState, useEffect } from 'react';
import { getLibros } from '../services/api';
import BookGrid from '../components/BookGrid';

function Home({ searchQuery }) {
  const [libros, setLibros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchLibros = async () => {
      try {
        setLoading(true);
        const data = await getLibros(searchQuery);
        setLibros(data);
        setError(null);
      } catch (err) {
        setError('Error al cargar los libros');
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchLibros();
  }, [searchQuery]);

  if (loading) {
    return <div className="loading">Cargando libros...</div>;
  }

  if (error) {
    return <div className="error">{error}</div>;
  }

  return (
    <div className="home">
      <h1>Catálogo de Libros</h1>
      <BookGrid libros={libros} />
    </div>
  );
}

export default Home;