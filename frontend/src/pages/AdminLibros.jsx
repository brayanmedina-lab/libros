import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getLibros, crearLibro, actualizarLibro, eliminarLibro } from '../services/api';

function AdminLibros() {
  const navigate = useNavigate();
  const [libros, setLibros] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editando, setEditando] = useState(null);
  const [formData, setFormData] = useState({
    titulo: '',
    autor: '',
    precio: '',
    descripcion: '',
    stock: '',
    imagen: '',
    categoria: ''
  });
  const [error, setError] = useState('');

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }
    fetchLibros();
  }, []);

  const fetchLibros = async () => {
    try {
      const data = await getLibros();
      setLibros(data);
    } catch (err) {
      setError('Error al cargar libros');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    
    const datos = {
      ...formData,
      precio: parseFloat(formData.precio),
      stock: parseInt(formData.stock)
    };

    try {
      if (editando) {
        await actualizarLibro(editando, datos);
      } else {
        await crearLibro(datos);
      }
      resetForm();
      fetchLibros();
    } catch (err) {
      setError(err.response?.data?.error || 'Error al guardar libro');
    }
  };

  const handleEditar = (libro) => {
    setEditando(libro.id);
    setFormData({
      titulo: libro.titulo || '',
      autor: libro.autor || '',
      precio: libro.precio?.toString() || '',
      descripcion: libro.descripcion || '',
      stock: libro.stock?.toString() || '',
      imagen: libro.imagen || '',
      categoria: libro.categoria || ''
    });
    setShowForm(true);
  };

  const handleEliminar = async (id) => {
    if (!confirm('¿Estás seguro de eliminar este libro?')) return;
    
    try {
      await eliminarLibro(id);
      fetchLibros();
    } catch (err) {
      setError('Error al eliminar libro');
    }
  };

  const resetForm = () => {
    setShowForm(false);
    setEditando(null);
    setFormData({
      titulo: '',
      autor: '',
      precio: '',
      descripcion: '',
      stock: '',
      imagen: '',
      categoria: ''
    });
    setError('');
  };

  if (loading) return <div className="loading">Cargando...</div>;

  return (
    <div className="admin-libros">
      <div className="admin-header">
        <h2>Gestión de Libros</h2>
        <button 
          onClick={() => setShowForm(!showForm)} 
          className="btn-primary"
        >
          {showForm ? 'Cancelar' : '+ Nuevo Libro'}
        </button>
      </div>

      {error && <div className="auth-error">{error}</div>}

      {showForm && (
        <div className="libro-form-container">
          <h3>{editando ? 'Editar Libro' : 'Nuevo Libro'}</h3>
          <form onSubmit={handleSubmit} className="libro-form">
            <div className="form-row">
              <div className="form-group">
                <label>Título</label>
                <input
                  type="text"
                  name="titulo"
                  value={formData.titulo}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Autor</label>
                <input
                  type="text"
                  name="autor"
                  value={formData.autor}
                  onChange={handleChange}
                  required
                />
              </div>
            </div>
            <div className="form-row">
              <div className="form-group">
                <label>Precio</label>
                <input
                  type="number"
                  name="precio"
                  step="0.01"
                  value={formData.precio}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Stock</label>
                <input
                  type="number"
                  name="stock"
                  value={formData.stock}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="form-group">
                <label>Categoría</label>
                <input
                  type="text"
                  name="categoria"
                  value={formData.categoria}
                  onChange={handleChange}
                />
              </div>
            </div>
            <div className="form-group">
              <label>URL de Imagen</label>
              <input
                type="url"
                name="imagen"
                value={formData.imagen}
                onChange={handleChange}
                placeholder="https://..."
              />
            </div>
            <div className="form-group">
              <label>Descripción</label>
              <textarea
                name="descripcion"
                value={formData.descripcion}
                onChange={handleChange}
                rows={3}
              />
            </div>
            <button type="submit" className="btn-success">
              {editando ? 'Actualizar' : 'Crear'} Libro
            </button>
          </form>
        </div>
      )}

      <div className="libros-table-container">
        <table className="libros-table">
          <thead>
            <tr>
              <th>ID</th>
              <th>Título</th>
              <th>Autor</th>
              <th>Precio</th>
              <th>Stock</th>
              <th>Categoría</th>
              <th>Acciones</th>
            </tr>
          </thead>
          <tbody>
            {libros.map(libro => (
              <tr key={libro.id}>
                <td>{libro.id}</td>
                <td>{libro.titulo}</td>
                <td>{libro.autor}</td>
                <td>${libro.precio?.toFixed(2)}</td>
                <td>{libro.stock}</td>
                <td>{libro.categoria}</td>
                <td>
                  <button 
                    onClick={() => handleEditar(libro)} 
                    className="btn-edit"
                  >
                    Editar
                  </button>
                  <button 
                    onClick={() => handleEliminar(libro.id)} 
                    className="btn-delete"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {libros.length === 0 && (
          <p className="no-orders">No hay libros registrados</p>
        )}
      </div>
    </div>
  );
}

export default AdminLibros;
