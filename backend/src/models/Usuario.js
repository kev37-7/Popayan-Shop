import { promisePool } from "../config/db.js";

export default class Usuario {
  // Obtener todos los usuarios (sin passwords) - Ahora incluye rol
  static async findAll() {
    const [rows] = await promisePool.query(
      "SELECT id, nombre, email, direccion, telefono, rol, fecha_creacion FROM usuarios ORDER BY fecha_creacion DESC"
    );
    return rows;
  }

  // Obtener usuario por ID (sin password) - Ahora incluye rol
  static async findByPk(id) {
    const [rows] = await promisePool.query(
      "SELECT id, nombre, email, direccion, telefono, rol, fecha_creacion FROM usuarios WHERE id = ?",
      [id]
    );
    return rows[0] || null;
  }

  // Obtener usuario por email (con password para autenticación) - Ahora incluye rol
  static async findByEmail(email) {
    const [rows] = await promisePool.query(
      "SELECT id, nombre, email, password, direccion, telefono, rol, fecha_creacion FROM usuarios WHERE email = ?",
      [email]
    );
    return rows[0] || null;
  }

  // Crear nuevo usuario - Ahora incluye rol (por defecto 'cliente')
  static async create(usuarioData) {
    const { nombre, email, password, direccion, telefono, rol = 'cliente' } = usuarioData;
    
    const [result] = await promisePool.query(
      `INSERT INTO usuarios (nombre, email, password, direccion, telefono, rol) VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, email, password, direccion || null, telefono || null, rol]
    );
    
    return { 
      id: result.insertId, 
      nombre, 
      email,
      direccion,
      telefono,
      rol,
      fecha_creacion: new Date()
    };
  }

  // Actualizar usuario - Ahora permite actualizar el rol (solo para admins)
  static async update(id, updates) {
    const fields = [];
    const values = [];
    
    // Campos permitidos para actualización
    const allowedFields = ['nombre', 'email', 'direccion', 'telefono', 'rol'];
    
    Object.keys(updates).forEach(key => {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        values.push(updates[key]);
      }
    });
    
    if (fields.length === 0) {
      return false;
    }
    
    values.push(id);
    
    const [result] = await promisePool.query(
      `UPDATE usuarios SET ${fields.join(", ")} WHERE id = ?`,
      values
    );
    
    return result.affectedRows > 0;
  }

  // Actualizar password por separado
  static async updatePassword(id, newPassword) {
    const [result] = await promisePool.query(
      "UPDATE usuarios SET password = ? WHERE id = ?",
      [newPassword, id]
    );
    
    return result.affectedRows > 0;
  }

  // Eliminar usuario
  static async destroy(id) {
    // Verificar si el usuario tiene pedidos asociados
    const [pedidos] = await promisePool.query(
      "SELECT COUNT(*) as count FROM pedidos WHERE usuario_id = ?",
      [id]
    );
    
    if (pedidos[0] && pedidos[0].count > 0) {
      throw new Error(`No se puede eliminar el usuario. Tiene ${pedidos[0].count} pedido(s) asociado(s)`);
    }
    
    const [result] = await promisePool.query(
      "DELETE FROM usuarios WHERE id = ?",
      [id]
    );
    
    return result.affectedRows > 0;
  }

  // Verificar si existe un email
  static async existsByEmail(email, excludeId = null) {
    let query = "SELECT COUNT(*) as count FROM usuarios WHERE email = ?";
    let params = [email];
    
    if (excludeId) {
      query += " AND id != ?";
      params.push(excludeId);
    }
    
    const [rows] = await promisePool.query(query, params);
    return rows[0].count > 0;
  }

  // Buscar usuarios por nombre o email - Ahora incluye rol
  static async search(searchTerm) {
    const [rows] = await promisePool.query(
      `SELECT id, nombre, email, direccion, telefono, rol, fecha_creacion 
       FROM usuarios 
       WHERE nombre LIKE ? OR email LIKE ?
       ORDER BY nombre ASC`,
      [`%${searchTerm}%`, `%${searchTerm}%`]
    );
    return rows;
  }

  // Obtener estadísticas de usuarios por rol
  static async getStats() {
    const [totalResult] = await promisePool.query(
      "SELECT COUNT(*) as total FROM usuarios"
    );
    
    const [recentResult] = await promisePool.query(
      "SELECT COUNT(*) as recent FROM usuarios WHERE fecha_creacion >= DATE_SUB(NOW(), INTERVAL 30 DAY)"
    );
    
    const [rolesResult] = await promisePool.query(
      "SELECT rol, COUNT(*) as count FROM usuarios GROUP BY rol"
    );
    
    const [withOrdersResult] = await promisePool.query(
      `SELECT COUNT(DISTINCT u.id) as with_orders 
       FROM usuarios u 
       INNER JOIN pedidos p ON u.id = p.usuario_id`
    );
    
    return {
      total: totalResult[0].total,
      recent: recentResult[0].recent,
      with_orders: withOrdersResult[0] ? withOrdersResult[0].with_orders : 0,
      by_rol: rolesResult.reduce((acc, row) => {
        acc[row.rol] = row.count;
        return acc;
      }, {})
    };
  }

  // Obtener usuario con conteo de pedidos - Ahora incluye rol
  static async findWithOrderCount(id) {
    const [rows] = await promisePool.query(
      `SELECT 
        u.id,
        u.nombre,
        u.email,
        u.direccion,
        u.telefono,
        u.rol,
        u.fecha_creacion,
        COUNT(p.id) as total_pedidos
       FROM usuarios u
       LEFT JOIN pedidos p ON u.id = p.usuario_id
       WHERE u.id = ?
       GROUP BY u.id, u.nombre, u.email, u.direccion, u.telefono, u.rol, u.fecha_creacion`,
      [id]
    );
    return rows[0] || null;
  }

  // === NUEVOS MÉTODOS PARA MANEJO DE ROLES ===

  // Obtener todos los administradores
  static async findAdmins() {
    const [rows] = await promisePool.query(
      "SELECT id, nombre, email, direccion, telefono, fecha_creacion FROM usuarios WHERE rol = 'admin' ORDER BY nombre ASC"
    );
    return rows;
  }

  // Obtener todos los clientes
  static async findClients() {
    const [rows] = await promisePool.query(
      "SELECT id, nombre, email, direccion, telefono, fecha_creacion FROM usuarios WHERE rol = 'cliente' ORDER BY nombre ASC"
    );
    return rows;
  }

  // Cambiar rol de usuario
  static async changeRole(id, newRole) {
    if (!['cliente', 'admin'].includes(newRole)) {
      throw new Error('Rol inválido. Debe ser "cliente" o "admin"');
    }
    
    const [result] = await promisePool.query(
      "UPDATE usuarios SET rol = ? WHERE id = ?",
      [newRole, id]
    );
    
    return result.affectedRows > 0;
  }

  // Verificar si un usuario es administrador
  static async isAdmin(id) {
    const [rows] = await promisePool.query(
      "SELECT rol FROM usuarios WHERE id = ?",
      [id]
    );
    
    return rows[0] && rows[0].rol === 'admin';
  }

  // Verificar si un usuario es cliente
  static async isClient(id) {
    const [rows] = await promisePool.query(
      "SELECT rol FROM usuarios WHERE id = ?",
      [id]
    );
    
    return rows[0] && rows[0].rol === 'cliente';
  }

  // Contar usuarios por rol
  static async countByRole(role) {
    const [rows] = await promisePool.query(
      "SELECT COUNT(*) as count FROM usuarios WHERE rol = ?",
      [role]
    );
    
    return rows[0].count;
  }
}