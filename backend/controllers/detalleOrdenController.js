const supabase = require('../config/supabase');
const authMiddleware = require('../middleware/authMiddleware');

const getDetalleOrden = async (req, res) => {
  try {
    const { ordenId } = req.params;

    const { data: orden } = await supabase.from('ordenes_compra').select('usuario_id').eq('id', ordenId).single();

    if (!orden) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    const { data: detalles, error } = await supabase
      .from('detalle_orden')
      .select('*')
      .eq('orden_id', ordenId);

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    res.json(detalles);
  } catch (error) {
    res.status(500).json({ error: 'Error al obtener los detalles' });
  }
};

const agregarDetalleOrden = async (req, res) => {
  try {
    const { ordenId } = req.params;
    const { libro_id, cantidad } = req.body;
    const usuarioId = req.user.id;

    if (!libro_id || !cantidad || cantidad < 1) {
      return res.status(400).json({ error: 'libro_id y cantidad son obligatorios' });
    }

    const { data: orden } = await supabase
      .from('ordenes_compra')
      .select('id, usuario_id, estado')
      .eq('id', ordenId)
      .single();

    if (!orden) {
      return res.status(404).json({ error: 'Orden no encontrada' });
    }

    if (orden.usuario_id !== usuarioId) {
      return res.status(403).json({ error: 'No tienes permiso para modificar esta orden' });
    }

    if (orden.estado !== 'completada') {
      return res.status(400).json({ error: 'Solo se pueden modificar órdenes completadas' });
    }

    const { data: libro } = await supabase.from('libros').select('titulo, precio, stock').eq('id', libro_id).single();

    if (!libro) {
      return res.status(404).json({ error: 'Libro no encontrado' });
    }

    if (libro.stock < cantidad) {
      return res.status(400).json({ error: `Stock insuficiente. Disponible: ${libro.stock}` });
    }

    const subtotal = libro.precio * cantidad;

    const { data: detalle, error } = await supabase
      .from('detalle_orden')
      .insert([{ orden_id: ordenId, libro_id, titulo: libro.titulo, cantidad, precio_unitario: libro.precio, subtotal }])
      .select()
      .single();

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    await supabase.from('libros').update({ stock: libro.stock - cantidad }).eq('id', libro_id);

    const { data: detallesActualizados } = await supabase.from('detalle_orden').select('subtotal').eq('orden_id', ordenId);

    const nuevoTotal = detallesActualizados.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);
    await supabase.from('ordenes_compra').update({ total: nuevoTotal }).eq('id', ordenId);

    res.status(201).json({ mensaje: 'Detalle agregado exitosamente', detalle });
  } catch (error) {
    res.status(500).json({ error: 'Error al agregar el detalle' });
  }
};

const actualizarDetalleOrden = async (req, res) => {
  try {
    const { id } = req.params;
    const { cantidad } = req.body;
    const usuarioId = req.user.id;

    if (!cantidad || cantidad < 1) {
      return res.status(400).json({ error: 'cantidad debe ser mayor a 0' });
    }

    const { data: detalleActual } = await supabase
      .from('detalle_orden')
      .select('*, ordenes_compra(usuario_id)')
      .eq('id', id)
      .single();

    if (!detalleActual) {
      return res.status(404).json({ error: 'Detalle no encontrado' });
    }

    if (detalleActual.ordenes_compra.usuario_id !== usuarioId) {
      return res.status(403).json({ error: 'No tienes permiso para modificar esta orden' });
    }

    const diferenciaCantidad = cantidad - detalleActual.cantidad;

    if (diferenciaCantidad > 0) {
      const { data: libro } = await supabase.from('libros').select('stock').eq('id', detalleActual.libro_id).single();

      if (libro.stock < diferenciaCantidad) {
        return res.status(400).json({ error: `Stock insuficiente. Disponible: ${libro.stock}` });
      }

      await supabase.from('libros').update({ stock: libro.stock - diferenciaCantidad }).eq('id', detalleActual.libro_id);
    } else if (diferenciaCantidad < 0) {
      const { data: libro } = await supabase.from('libros').select('stock').eq('id', detalleActual.libro_id).single();
      await supabase.from('libros').update({ stock: libro.stock + Math.abs(diferenciaCantidad) }).eq('id', detalleActual.libro_id);
    }

    const nuevoSubtotal = detalleActual.precio_unitario * cantidad;

    const { data: detalleActualizado, error } = await supabase
      .from('detalle_orden')
      .update({ cantidad, subtotal: nuevoSubtotal })
      .eq('id', id)
      .select()
      .single();

    if (error) {
      return res.status(500).json({ error: error.message });
    }

    const { data: detallesOrden } = await supabase.from('detalle_orden').select('subtotal').eq('orden_id', detalleActual.orden_id);

    const nuevoTotal = detallesOrden.reduce((sum, item) => sum + parseFloat(item.subtotal), 0);
    await supabase.from('ordenes_compra').update({ total: nuevoTotal }).eq('id', detalleActual.orden_id);

    res.json({ mensaje: 'Detalle actualizado exitosamente', detalle: detalleActualizado });
  } catch (error) {
    res.status(500).json({ error: 'Error al actualizar el detalle' });
  }
};

const eliminarDetalleOrden = async (req, res) => {
  try {
    const { id } = req.params;
    const usuarioId = req.user.id;

    const { data: detalle } = await supabase
      .from('detalle_orden')
      .select('*, ordenes_compra(usuario_id)')
      .eq('id', id)
      .single();

    if (!detalle) {
      return res.status(404).json({ error: 'Detalle no encontrado' });
    }

    if (detalle.ordenes_compra.usuario_id !== usuarioId) {
      return res.status(403).json({ error: 'No tienes permiso para modificar esta orden' });
    }

    await supabase.from('libros').update({ stock: detalle.cantidad }).eq('id', detalle.libro_id);

    await supabase.from('detalle_orden').delete().eq('id', id);

    const { data: detallesRestantes } = await supabase.from('detalle_orden').select('subtotal').eq('orden_id', detalle.orden_id);

    const nuevoTotal = detallesRestantes.length > 0
      ? detallesRestantes.reduce((sum, item) => sum + parseFloat(item.subtotal), 0)
      : 0;

    await supabase.from('ordenes_compra').update({ total: nuevoTotal }).eq('id', detalle.orden_id);

    res.json({ mensaje: 'Detalle eliminado exitosamente' });
  } catch (error) {
    res.status(500).json({ error: 'Error al eliminar el detalle' });
  }
};

module.exports = {
  getDetalleOrden,
  agregarDetalleOrden,
  actualizarDetalleOrden,
  eliminarDetalleOrden,
};
