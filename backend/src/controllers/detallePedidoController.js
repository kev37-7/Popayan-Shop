import DetallePedido from "../models/DetallePedido.js";

// Obtener todos los detalles de pedido
export const obtenerDetallesPedido = async (req, res) => {
  try {
    const { pedido_id, producto_id, stats } = req.query;
    
    if (stats === 'mas_vendidos') {
      const masVendidos = await DetallePedido.getProductosMasVendidos();
      return res.json(masVendidos);
    }
    
    let detalles;
    
    if (pedido_id) {
      detalles = await DetallePedido.findByPedidoId(pedido_id);
    } else if (producto_id) {
      detalles = await DetallePedido.findByProductoId(producto_id);
    } else {
      detalles = await DetallePedido.findAll();
    }
    
    res.json(detalles);
  } catch (error) {
    console.error("Error al obtener detalles de pedido:", error);
    res.status(500).json({ error: "Error al obtener los detalles de pedido" });
  }
};

// Obtener un detalle por ID
export const obtenerDetallePedido = async (req, res) => {
  try {
    const detalle = await DetallePedido.findByPk(req.params.id);
    
    if (!detalle) {
      return res.status(404).json({ error: "Detalle de pedido no encontrado" });
    }
    
    res.json(detalle);
  } catch (error) {
    console.error("Error al obtener detalle de pedido:", error);
    res.status(500).json({ error: "Error al obtener el detalle de pedido" });
  }
};

// Crear nuevo detalle de pedido
export const crearDetallePedido = async (req, res) => {
  try {
    const { pedido_id, producto_id, cantidad, precio } = req.body;
    
    // Validaciones
    if (!pedido_id || !producto_id || !cantidad || !precio) {
      return res.status(400).json({ error: "Todos los campos son requeridos" });
    }
    
    if (cantidad <= 0) {
      return res.status(400).json({ error: "La cantidad debe ser mayor a 0" });
    }
    
    if (precio <= 0) {
      return res.status(400).json({ error: "El precio debe ser mayor a 0" });
    }
    
    const nuevoDetalle = await DetallePedido.create({
      pedido_id: parseInt(pedido_id),
      producto_id: parseInt(producto_id),
      cantidad: parseInt(cantidad),
      precio: parseFloat(precio)
    });
    
    res.status(201).json(nuevoDetalle);
  } catch (error) {
    console.error("Error al crear detalle de pedido:", error);
    res.status(500).json({ error: "Error al crear el detalle de pedido" });
  }
};

// Crear múltiples detalles de pedido
export const crearMultiplesDetalles = async (req, res) => {
  try {
    const { detalles } = req.body;
    
    if (!detalles || !Array.isArray(detalles) || detalles.length === 0) {
      return res.status(400).json({ error: "Se requiere un array de detalles" });
    }
    
    // Validar cada detalle
    for (const detalle of detalles) {
      if (!detalle.pedido_id || !detalle.producto_id || !detalle.cantidad || !detalle.precio) {
        return res.status(400).json({ error: "Cada detalle debe tener todos los campos requeridos" });
      }
      
      if (detalle.cantidad <= 0 || detalle.precio <= 0) {
        return res.status(400).json({ error: "Cantidad y precio deben ser mayores a 0" });
      }
    }
    
    const creados = await DetallePedido.createMultiple(detalles);
    
    res.status(201).json({
      message: `${creados} detalles creados correctamente`,
      total_creados: creados
    });
  } catch (error) {
    console.error("Error al crear múltiples detalles:", error);
    res.status(500).json({ error: "Error al crear los detalles de pedido" });
  }
};

// Actualizar un detalle de pedido
export const actualizarDetallePedido = async (req, res) => {
  try {
    const { id } = req.params;
    const { cantidad, precio } = req.body;
    
    const updates = {};
    
    if (cantidad !== undefined) {
      if (cantidad <= 0) {
        return res.status(400).json({ error: "La cantidad debe ser mayor a 0" });
      }
      updates.cantidad = parseInt(cantidad);
    }
    
    if (precio !== undefined) {
      if (precio <= 0) {
        return res.status(400).json({ error: "El precio debe ser mayor a 0" });
      }
      updates.precio = parseFloat(precio);
    }
    
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No se proporcionaron campos para actualizar" });
    }
    
    const actualizado = await DetallePedido.update(id, updates);
    
    if (!actualizado) {
      return res.status(404).json({ error: "Detalle de pedido no encontrado" });
    }
    
    const detalleActualizado = await DetallePedido.findByPk(id);
    res.json(detalleActualizado);
  } catch (error) {
    console.error("Error al actualizar detalle:", error);
    res.status(500).json({ error: "Error al actualizar el detalle de pedido" });
  }
};

// Eliminar un detalle de pedido
export const eliminarDetallePedido = async (req, res) => {
  try {
    const { id } = req.params;
    
    const eliminado = await DetallePedido.destroy(id);
    
    if (!eliminado) {
      return res.status(404).json({ error: "Detalle de pedido no encontrado" });
    }
    
    res.json({ message: "Detalle de pedido eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar detalle:", error);
    res.status(500).json({ error: "Error al eliminar el detalle de pedido" });
  }
};

// Obtener productos más vendidos
export const obtenerProductosMasVendidos = async (req, res) => {
  try {
    const { limit = 10 } = req.query;
    
    const productos = await DetallePedido.getProductosMasVendidos(parseInt(limit));
    res.json(productos);
  } catch (error) {
    console.error("Error al obtener productos más vendidos:", error);
    res.status(500).json({ error: "Error al obtener estadísticas" });
  }
};

// Calcular total de un pedido
export const calcularTotalPedido = async (req, res) => {
  try {
    const { pedido_id } = req.params;
    
    const total = await DetallePedido.calcularTotalPedido(pedido_id);
    res.json({ pedido_id, total });
  } catch (error) {
    console.error("Error al calcular total:", error);
    res.status(500).json({ error: "Error al calcular el total del pedido" });
  }
};