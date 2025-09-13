import { promisePool } from "../config/db.js";

export default class Pedido {
  // Obtener todos los pedidos
  static async findAll() {
    const [rows] = await promisePool.query(`
      SELECT p.*, u.nombre as usuario_nombre, u.email as usuario_email 
      FROM pedidos p 
      LEFT JOIN usuarios u ON p.usuario_id = u.id 
      ORDER BY p.fecha_creacion DESC
    `);
    return rows;
  }

  // Obtener pedido por ID
  static async findByPk(id) {
    const [rows] = await promisePool.query(`
      SELECT p.*, u.nombre as usuario_nombre, u.email as usuario_email 
      FROM pedidos p 
      LEFT JOIN usuarios u ON p.usuario_id = u.id 
      WHERE p.id = ?
    `, [id]);
    return rows[0] || null;
  }

  // Obtener pedidos por usuario
  static async findByUsuario(usuarioId) {
    const [rows] = await promisePool.query(`
      SELECT p.*, u.nombre as usuario_nombre, u.email as usuario_email 
      FROM pedidos p 
      LEFT JOIN usuarios u ON p.usuario_id = u.id 
      WHERE p.usuario_id = ? 
      ORDER BY p.fecha_creacion DESC
    `, [usuarioId]);
    return rows;
  }

  // Crear nuevo pedido
  static async create(pedidoData) {
    const { usuario_id, total, estado = 'pendiente' } = pedidoData;
    
    const [result] = await promisePool.query(
      `INSERT INTO pedidos (usuario_id, total, estado) VALUES (?, ?, ?)`,
      [usuario_id, total, estado]
    );
    
    return await this.findByPk(result.insertId);
  }

  // Actualizar pedido
  static async update(id, updates) {
    const fields = [];
    const values = [];
    
    const allowedFields = ['estado', 'total'];
    Object.keys(updates).forEach(key => {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        values.push(updates[key]);
      }
    });
    
    if (fields.length === 0) return false;
    
    values.push(id);
    
    const [result] = await promisePool.query(
      `UPDATE pedidos SET ${fields.join(", ")} WHERE id = ?`,
      values
    );
    
    return result.affectedRows > 0;
  }

  // Actualizar estado del pedido
  static async updateEstado(id, nuevoEstado) {
    const estadosValidos = ['pendiente', 'pagado', 'enviado', 'completado', 'cancelado'];
    
    if (!estadosValidos.includes(nuevoEstado)) {
      throw new Error('Estado inválido');
    }
    
    const [result] = await promisePool.query(
      "UPDATE pedidos SET estado = ? WHERE id = ?",
      [nuevoEstado, id]
    );
    
    return result.affectedRows > 0;
  }

  // Eliminar pedido
  static async destroy(id) {
    // Primero eliminar detalles del pedido (si existen)
    try {
      await promisePool.query("DELETE FROM detalles_pedido WHERE pedido_id = ?", [id]);
    } catch (error) {
      console.log("No hay detalles que eliminar o error:", error.message);
    }
    
    const [result] = await promisePool.query(
      "DELETE FROM pedidos WHERE id = ?",
      [id]
    );
    
    return result.affectedRows > 0;
  }

  // Obtener estadísticas de pedidos
  static async getStats() {
    const [totalResult] = await promisePool.query(
      "SELECT COUNT(*) as total FROM pedidos"
    );
    
    const [estadosResult] = await promisePool.query(
      "SELECT estado, COUNT(*) as count FROM pedidos GROUP BY estado"
    );
    
    const [ventasResult] = await promisePool.query(
      "SELECT SUM(total) as total_ventas FROM pedidos WHERE estado IN ('pagado', 'completado')"
    );
    
    const [recientesResult] = await promisePool.query(
      "SELECT COUNT(*) as recientes FROM pedidos WHERE fecha_creacion >= DATE_SUB(NOW(), INTERVAL 7 DAY)"
    );
    
    return {
      total: totalResult[0].total,
      total_ventas: ventasResult[0].total_ventas || 0,
      recientes: recientesResult[0].recientes,
      por_estado: estadosResult.reduce((acc, row) => {
        acc[row.estado] = row.count;
        return acc;
      }, {})
    };
  }

  // Obtener pedidos por estado
  static async findByEstado(estado) {
    const [rows] = await promisePool.query(`
      SELECT p.*, u.nombre as usuario_nombre, u.email as usuario_email 
      FROM pedidos p 
      LEFT JOIN usuarios u ON p.usuario_id = u.id 
      WHERE p.estado = ? 
      ORDER BY p.fecha_creacion DESC
    `, [estado]);
    return rows;
  }

  // Obtener total de ventas por período
  static async getVentasPorPeriodo(dias = 30) {
    const [rows] = await promisePool.query(`
      SELECT 
        DATE(fecha_creacion) as fecha,
        COUNT(*) as cantidad_pedidos,
        SUM(total) as total_ventas
      FROM pedidos 
      WHERE fecha_creacion >= DATE_SUB(NOW(), INTERVAL ? DAY)
        AND estado IN ('pagado', 'completado')
      GROUP BY DATE(fecha_creacion)
      ORDER BY fecha DESC
    `, [dias]);
    return rows;
  }
}