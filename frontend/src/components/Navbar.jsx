import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import useCartStore from '../store/cartStore';
import { logout } from '../services/api';

function Navbar({ onSearch, isAuthenticated, setIsAuthenticated }) {
  const [searchQuery, setSearchQuery] = useState('');
  const navigate = useNavigate();
  const getItemCount = useCartStore(state => state.getItemCount);
  const itemCount = getItemCount();

  const handleSearch = (e) => {
    e.preventDefault();
    onSearch(searchQuery);
    navigate('/');
  };

  const handleLogout = () => {
    logout();
    setIsAuthenticated(false);
    navigate('/');
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">Librería</Link>
        
        <form onSubmit={handleSearch} className="search-form">
          <input
            type="text"
            placeholder="Buscar libros..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="search-input"
          />
          <button type="submit" className="search-btn">Buscar</button>
        </form>

        <div className="nav-links">
          <Link to="/carrito" className="nav-link">
            Carrito ({itemCount})
          </Link>
          {isAuthenticated ? (
            <>
              <Link to="/admin/libros" className="nav-link">
                Admin
              </Link>
              <Link to="/historial" className="nav-link">
                Mis Compras
              </Link>
              <button onClick={handleLogout} className="nav-link nav-btn">
                Cerrar Sesión
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className="nav-link">
                Iniciar Sesión
              </Link>
              <Link to="/register" className="nav-link">
                Registrarse
              </Link>
            </>
          )}
        </div>
      </div>
    </nav>
  );
}

export default Navbar;