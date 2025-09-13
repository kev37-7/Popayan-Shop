import Pedido from "../models/Pedido.js";

// Obtener todos los pedidos
export const obtenerPedidos = async (req, res) => {
  try {
    const { usuario_id, estado, stats } = req.query;
    
    if (stats === 'true') {
      const estadisticas = await Pedido.getStats();
      return res.json(estadisticas);
    }
    
    let pedidos;
    
    if (usuario_id) {
      pedidos = await Pedido.findByUsuario(usuario_id);
    } else if (estado) {
      pedidos = await Pedido.findByEstado(estado);
    } else {
      pedidos = await Pedido.findAll();
    }
    
    res.json(pedidos);
  } catch (error) {
    console.error("Error al obtener pedidos:", error);
    res.status(500).json({ error: "Error al obtener los pedidos" });
  }
};

// Obtener un pedido por ID
export const obtenerPedido = async (req, res) => {
  try {
    const pedido = await Pedido.findByPk(req.params.id);
    
    if (!pedido) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }
    
    res.json(pedido);
  } catch (error) {
    console.error("Error al obtener pedido:", error);
    res.status(500).json({ error: "Error al obtener el pedido" });
  }
};

// Crear un nuevo pedido
export const crearPedido = async (req, res) => {
  try {
    const { usuario_id, total, estado } = req.body;
    
    // Validaciones
    if (!usuario_id || !total) {
      return res.status(400).json({ error: "Usuario ID y total son requeridos" });
    }
    
    if (isNaN(total) || total <= 0) {
      return res.status(400).json({ error: "El total debe ser un número positivo" });
    }
    
    const nuevoPedido = await Pedido.create({
      usuario_id: parseInt(usuario_id),
      total: parseFloat(total),
      estado: estado || 'pendiente'
    });
    
    res.status(201).json(nuevoPedido);
  } catch (error) {
    console.error("Error al crear pedido:", error);
    res.status(500).json({ error: "Error al crear el pedido" });
  }
};

// Actualizar un pedido
export const actualizarPedido = async (req, res) => {
  try {
    const { id } = req.params;
    const { total, estado } = req.body;
    
    const updates = {};
    
    if (total !== undefined) {
      if (isNaN(total) || total <= 0) {
        return res.status(400).json({ error: "El total debe ser un número positivo" });
      }
      updates.total = parseFloat(total);
    }
    
    if (estado !== undefined) {
      updates.estado = estado;
    }
    
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No se proporcionaron campos para actualizar" });
    }
    
    const actualizado = await Pedido.update(id, updates);
    
    if (!actualizado) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }
    
    const pedidoActualizado = await Pedido.findByPk(id);
    res.json(pedidoActualizado);
  } catch (error) {
    console.error("Error al actualizar pedido:", error);
    res.status(500).json({ error: "Error al actualizar el pedido" });
  }
};

// Cambiar estado de un pedido
export const cambiarEstadoPedido = async (req, res) => {
  try {
    const { id } = req.params;
    const { estado } = req.body;
    
    if (!estado) {
      return res.status(400).json({ error: "El estado es requerido" });
    }
    
    const cambiado = await Pedido.updateEstado(id, estado);
    
    if (!cambiado) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }
    
    const pedidoActualizado = await Pedido.findByPk(id);
    res.json({
      message: `Estado cambiado a ${estado} correctamente`,
      pedido: pedidoActualizado
    });
  } catch (error) {
    console.error("Error al cambiar estado:", error);
    res.status(500).json({ error: error.message || "Error al cambiar el estado" });
  }
};

// Eliminar un pedido
export const eliminarPedido = async (req, res) => {
  try {
    const { id } = req.params;
    
    const eliminado = await Pedido.destroy(id);
    
    if (!eliminado) {
      return res.status(404).json({ error: "Pedido no encontrado" });
    }
    
    res.json({ message: "Pedido eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar pedido:", error);
    res.status(500).json({ error: "Error al eliminar el pedido" });
  }
};

// Obtener estadísticas de ventas
export const obtenerEstadisticasVentas = async (req, res) => {
  try {
    const { dias = 30 } = req.query;
    
    const ventas = await Pedido.getVentasPorPeriodo(parseInt(dias));
    res.json(ventas);
  } catch (error) {
    console.error("Error al obtener estadísticas de ventas:", error);
    res.status(500).json({ error: "Error al obtener estadísticas" });
  }
};

// Obtener pedidos de un usuario específico
export const obtenerPedidosUsuario = async (req, res) => {
  try {
    const { usuario_id } = req.params;
    
    const pedidos = await Pedido.findByUsuario(usuario_id);
    res.json(pedidos);
  } catch (error) {
    console.error("Error al obtener pedidos del usuario:", error);
    res.status(500).json({ error: "Error al obtener pedidos" });
  }
};