const supabase = require('../config/supabase');

const crearOrden = async (req, res) => {
  try {
    const { items } = req.body;
    const usuarioId = req.user.id;

    if (!items || !Array.isArray(items) || items.length === 0) {
      return res.status(400).json({ error: 'El carrito no puede estar vacío' });
    }

    for (const item of items) {
      const { data: libro } = await supabase.from('libros').select('stock, titulo').eq('id', item.libroId).single();

      if (!libro) {
        return res.status(404).json({ error: `Libro con ID ${item.libroId} no encontrado` });
      }
      if (libro.stock < item.cantidad) {
        return res.status(400).json({
          error: `Stock insuficiente para "${libro.titulo}". Stock disponible: ${libro.stock}`,
        });
      }
    }

    const detallesOrden = [];
    let total = 0;

    for (const item of items) {
      const { data: libro } = await supabase.from('libros').select('titulo, precio, stock').eq('id', item.libroId).single();

      await supabase.from('libros').update({ stock: libro.stock - item.cantidad }).eq('id', item.libroId);

      const subtotal = libro.precio * item.cantidad;
      total += subtotal;

      detallesOrden.push({
        libro_id: item.libroId,
        titulo: libro.titulo,
        cantidad: item.cantidad,
        precio_unitario: libro.precio,
        subtotal,
      });
    }

    const { data: orden, error: ordenError } = await supabase
      .from('ordenes_compra')
      .insert([{ usuario_id: usuarioId, estado: 'completada', total }])
      .select()
      .single();

    if (ordenError) {
      return res.status(500).json({ error: ordenError.message });
    }

    const detallesConOrdenId = detallesOrden.map((detalle) => ({
      ...detalle,
      orden_id: orden.id,
    }));

    const { error: detallesError } = await supabase.from('detalle_orden').insert(detallesConOrdenId);

    if (detallesError) {
      return res.status(500).json({ error: detallesError.message });
    }

    res.status(201).json({
      mensaje: 'Orden creada exitosamente',
      orden: {
        id: orden.id,
        usuarioId: orden.usuario_id,
        fecha: orden.fecha,
        estado: orden.estado,
        detalles: detallesOrden,
        total,
      },
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al procesar la orden' });
  }
};

const getMisOrdenes = async (req, res) => {
  try {
    const usuarioId = req.user.id;

    const { data: ordenes, error: ordenesError } = await supabase
      .from('ordenes_compra')
      .select('*')
      .eq('usuario_id', usuarioId)
      .order('fecha', { ascending: false });

    if (ordenesError) {
      return res.status(500).json({ error: ordenesError.message });
    }

    const ordenesConDetalles = await Promise.all(
      ordenes.map(async (orden) => {
        const { data: detalles } = await supabase
          .from('detalle_orden')
          .select('*')
          .eq('orden_id', orden.id);

        return {
          id: orden.id,
          usuarioId: orden.usuario_id,
          fecha: orden.fecha,
          estado: orden.estado,
          total: orden.total,
          detalles,
        };
      })
    );

    res.json(ordenesConDetalles);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener las órdenes' });
  }
};

const getOrdenById = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioId = req.user.id;

    const { data: orden, error: ordenError } = await supabase
      .from('ordenes_compra')
      .select('*')
      .eq('id', id)
      .eq('usuario_id', usuarioId)
      .single();

    if (ordenError || !orden) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    const { data: detalles } = await supabase.from('detalle_orden').select('*').eq('orden_id', id);

    res.json({
      id: orden.id,
      usuarioId: orden.usuario_id,
      fecha: orden.fecha,
      estado: orden.estado,
      total: orden.total,
      detalles,
    });
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener la orden' });
  }
};

module.exports = {
  crearOrden,
  getMisOrdenes,
  getOrdenById,
};
