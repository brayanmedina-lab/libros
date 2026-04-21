const supabase = require('../config/supabase');

const getLibros = async (req, res) => {
  try {
    const { query } = req.query;

    let response;
    if (query) {
      const searchTerm = query.toLowerCase();
      response = await supabase
        .from('libros')
        .select('*')
        .or(`titulo.ilike.%${searchTerm}%,autor.ilike.%${searchTerm}%,categoria.ilike.%${searchTerm}%`);
    } else {
      response = await supabase.from('libros').select('*');
    }

    if (response.error) {
      return res.status(500).json({ error: response.error.message });
    }

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los libros' });
  }
};

const getLibroById = async (req, res) => {
  try {
    const { id } = req.params;

    const response = await supabase.from('libros').select('*').eq('id', id).single();

    if (response.error) {
      return res.status(404).json({ error: 'Libro no encontrado' });
    }

    res.json(response.data);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener el libro' });
  }
};

const crearLibro = async (req, res) => {
  try {
    const { titulo, autor, precio, descripcion, stock, imagen, categoria } = req.body;

    if (!titulo || !autor || !precio) {
      return res.status(400).json({ error: 'Título, autor y precio son obligatorios' });
    }

    const response = await supabase
      .from('libros')
      .insert([{ titulo, autor, precio, descripcion, stock: stock || 0, imagen, categoria }])
      .select()
      .single();

    if (response.error) {
      return res.status(500).json({ error: response.error.message });
    }

    res.status(201).json({ mensaje: 'Libro creado exitosamente', libro: response.data });
  } catch (error) {
    res.status(500).json({ error: 'Error al crear el libro' });
  }
};

const actualizarLibro = async (req, res) => {
  try {
    const { id } = req.params;
    const { titulo, autor, precio, descripcion, stock, imagen, categoria } = req.body;

    const updateData = {};
    if (titulo) updateData.titulo = titulo;
    if (autor) updateData.autor = autor;
    if (precio) updateData.precio = precio;
    if (descripcion !== undefined) updateData.descripcion = descripcion;
    if (stock !== undefined) updateData.stock = stock;
    if (imagen !== undefined) updateData.imagen = imagen;
    if (categoria !== undefined) updateData.categoria = categoria;

    const response = await supabase.from('libros').update(updateData).eq('id', id).select().single();

    if (response.error) {
      return res.status(404).json({ error: 'Libro no encontrado' });
    }

    res.json({ mensaje: 'Libro actualizado exitosamente', libro: response.data });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el libro' });
  }
};

const eliminarLibro = async (req, res) => {
  try {
    const { id } = req.params;

    const response = await supabase.from('libros').delete().eq('id', id);

    if (response.error) {
      return res.status(404).json({ error: 'Libro no encontrado' });
    }

    res.json({ mensaje: 'Libro eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el libro' });
  }
};

module.exports = {
  getLibros,
  getLibroById,
  crearLibro,
  actualizarLibro,
  eliminarLibro,
};
