import axios from 'axios';

const api = axios.create({
  baseURL: 'http://localhost:3000/api',
  headers: {
    'Content-Type': 'application/json'
  }
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const registro = async (nombre, email, password) => {
  const response = await api.post('/auth/registro', { nombre, email, password });
  return response.data;
};

export const login = async (email, password) => {
  const response = await api.post('/auth/login', { email, password });
  if (response.data.token) {
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('usuario', JSON.stringify(response.data.usuario));
  }
  return response.data;
};

export const logout = () => {
  localStorage.removeItem('token');
  localStorage.removeItem('usuario');
};

export const getLibros = async (query = '') => {
  const url = query ? `/libros?query=${query}` : '/libros';
  const response = await api.get(url);
  return response.data;
};

export const getLibroById = async (id) => {
  const response = await api.get(`/libros/${id}`);
  return response.data;
};

export const crearLibro = async (datos) => {
  const response = await api.post('/libros', datos);
  return response.data;
};

export const actualizarLibro = async (id, datos) => {
  const response = await api.put(`/libros/${id}`, datos);
  return response.data;
};

export const eliminarLibro = async (id) => {
  const response = await api.delete(`/libros/${id}`);
  return response.data;
};

export const createOrden = async (items) => {
  const response = await api.post('/ordenes', { items });
  return response.data;
};

export const getMisOrdenes = async () => {
  const response = await api.get('/ordenes/mis-ordenes');
  return response.data;
};

export const getOrdenById = async (id) => {
  const response = await api.get(`/ordenes/${id}`);
  return response.data;
};

export const getDetalleOrden = async (ordenId) => {
  const response = await api.get(`/detalle-orden/${ordenId}`);
  return response.data;
};

export const agregarDetalleOrden = async (ordenId, libroId, cantidad) => {
  const response = await api.post(`/detalle-orden/${ordenId}`, {
    libro_id: libroId,
    cantidad
  });
  return response.data;
};

export const actualizarDetalleOrden = async (id, cantidad) => {
  const response = await api.put(`/detalle-orden/${id}`, { cantidad });
  return response.data;
};

export const eliminarDetalleOrden = async (id) => {
  const response = await api.delete(`/detalle-orden/${id}`);
  return response.data;
};

export default api;