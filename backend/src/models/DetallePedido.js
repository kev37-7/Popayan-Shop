import { promisePool } from "../config/db.js";

export default class DetallePedido {
  // Obtener todos los detalles de pedido
  static async findAll() {
    const [rows] = await promisePool.query(`
      SELECT dp.*, p.nombre as producto_nombre, ped.estado as pedido_estado
      FROM detalles_pedido dp
      LEFT JOIN productos p ON dp.producto_id = p.id
      LEFT JOIN pedidos ped ON dp.pedido_id = ped.id
      ORDER BY dp.id DESC
    `);
    return rows;
  }

  // Obtener detalle por ID
  static async findByPk(id) {
    const [rows] = await promisePool.query(`
      SELECT dp.*, p.nombre as producto_nombre, p.imagen as producto_imagen,
             ped.estado as pedido_estado, ped.total as pedido_total,
             u.nombre as usuario_nombre
      FROM detalles_pedido dp
      LEFT JOIN productos p ON dp.producto_id = p.id
      LEFT JOIN pedidos ped ON dp.pedido_id = ped.id
      LEFT JOIN usuarios u ON ped.usuario_id = u.id
      WHERE dp.id = ?
    `, [id]);
    return rows[0] || null;
  }

  // Obtener detalles por pedido_id
  static async findByPedidoId(pedidoId) {
    const [rows] = await promisePool.query(`
      SELECT dp.*, p.nombre as producto_nombre, p.descripcion as producto_descripcion,
             p.imagen as producto_imagen, (dp.cantidad * dp.precio) as subtotal
      FROM detalles_pedido dp
      LEFT JOIN productos p ON dp.producto_id = p.id
      WHERE dp.pedido_id = ?
      ORDER BY dp.id ASC
    `, [pedidoId]);
    return rows;
  }

  // Obtener detalles por producto_id
  static async findByProductoId(productoId) {
    const [rows] = await promisePool.query(`
      SELECT dp.*, ped.estado as pedido_estado, ped.fecha_creacion as pedido_fecha,
             u.nombre as usuario_nombre
      FROM detalles_pedido dp
      LEFT JOIN pedidos ped ON dp.pedido_id = ped.id
      LEFT JOIN usuarios u ON ped.usuario_id = u.id
      WHERE dp.producto_id = ?
      ORDER BY ped.fecha_creacion DESC
    `, [productoId]);
    return rows;
  }

  // Crear nuevo detalle de pedido
  static async create(detalleData) {
    const { pedido_id, producto_id, cantidad, precio } = detalleData;
    
    const [result] = await promisePool.query(
      `INSERT INTO detalles_pedido (pedido_id, producto_id, cantidad, precio) 
       VALUES (?, ?, ?, ?)`,
      [pedido_id, producto_id, cantidad, precio]
    );
    
    return await this.findByPk(result.insertId);
  }

  // Crear múltiples detalles a la vez
  static async createMultiple(detalles) {
    const values = detalles.map(detalle => [
      detalle.pedido_id,
      detalle.producto_id,
      detalle.cantidad,
      detalle.precio
    ]);
    
    const [result] = await promisePool.query(
      `INSERT INTO detalles_pedido (pedido_id, producto_id, cantidad, precio) 
       VALUES ?`,
      [values]
    );
    
    return result.affectedRows;
  }

  // Actualizar detalle de pedido
  static async update(id, updates) {
    const fields = [];
    const values = [];
    
    const allowedFields = ['cantidad', 'precio'];
    Object.keys(updates).forEach(key => {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        values.push(updates[key]);
      }
    });
    
    if (fields.length === 0) return false;
    
    values.push(id);
    
    const [result] = await promisePool.query(
      `UPDATE detalles_pedido SET ${fields.join(", ")} WHERE id = ?`,
      values
    );
    
    return result.affectedRows > 0;
  }

  // Eliminar detalle de pedido
  static async destroy(id) {
    const [result] = await promisePool.query(
      "DELETE FROM detalles_pedido WHERE id = ?",
      [id]
    );
    
    return result.affectedRows > 0;
  }

  // Eliminar todos los detalles de un pedido
  static async destroyByPedidoId(pedidoId) {
    const [result] = await promisePool.query(
      "DELETE FROM detalles_pedido WHERE pedido_id = ?",
      [pedidoId]
    );
    
    return result.affectedRows;
  }

  // Obtener estadísticas de productos vendidos
  static async getProductosMasVendidos(limit = 10) {
    const [rows] = await promisePool.query(`
      SELECT 
        p.id,
        p.nombre,
        p.imagen,
        SUM(dp.cantidad) as total_vendido,
        SUM(dp.cantidad * dp.precio) as total_ingresos,
        COUNT(DISTINCT dp.pedido_id) as total_pedidos
      FROM detalles_pedido dp
      LEFT JOIN productos p ON dp.producto_id = p.id
      LEFT JOIN pedidos ped ON dp.pedido_id = ped.id
      WHERE ped.estado IN ('pagado', 'completado')
      GROUP BY p.id, p.nombre, p.imagen
      ORDER BY total_vendido DESC
      LIMIT ?
    `, [limit]);
    return rows;
  }

  // Calcular total de un pedido
  static async calcularTotalPedido(pedidoId) {
    const [rows] = await promisePool.query(`
      SELECT SUM(cantidad * precio) as total
      FROM detalles_pedido
      WHERE pedido_id = ?
    `, [pedidoId]);
    
    return rows[0].total || 0;
  }
}