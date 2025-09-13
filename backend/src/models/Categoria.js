// src/models/Categoria.js
// ⚠️ CREAR ESTE ARCHIVO EN TU PROYECTO: src/models/Categoria.js
import { promisePool } from "../config/db.js";

export default class Categoria {
  // Obtener todas las categorías
  static async findAll() {
    const [rows] = await promisePool.query(
      "SELECT id, nombre, descripcion, fecha_creacion FROM categorias ORDER BY nombre ASC"
    );
    return rows;
  }

  // Obtener categoría por ID
  static async findByPk(id) {
    const [rows] = await promisePool.query(
      "SELECT id, nombre, descripcion, fecha_creacion FROM categorias WHERE id = ?",
      [id]
    );
    return rows[0] || null;
  }

  // Crear nueva categoría
  static async create(categoriaData) {
    const { nombre, descripcion } = categoriaData;
    
    const [result] = await promisePool.query(
      `INSERT INTO categorias (nombre, descripcion) VALUES (?, ?)`,
      [nombre, descripcion || null]
    );
    
    return { 
      id: result.insertId, 
      nombre, 
      descripcion,
      fecha_creacion: new Date()
    };
  }

  // Actualizar categoría
  static async update(id, updates) {
    const fields = [];
    const values = [];
    
    // Solo actualizar campos permitidos
    const allowedFields = ['nombre', 'descripcion'];
    
    Object.keys(updates).forEach(key => {
      if (allowedFields.includes(key)) {
        fields.push(`${key} = ?`);
        values.push(updates[key]);
      }
    });
    
    if (fields.length === 0) {
      return false; // No hay campos válidos para actualizar
    }
    
    values.push(id);
    
    const [result] = await promisePool.query(
      `UPDATE categorias SET ${fields.join(", ")} WHERE id = ?`,
      values
    );
    
    return result.affectedRows > 0;
  }

  // Eliminar categoría
  static async destroy(id) {
    // Primero verificar si hay productos asociados
    const [productos] = await promisePool.query(
      "SELECT COUNT(*) as count FROM productos WHERE categoria_id = ?",
      [id]
    );
    
    if (productos[0].count > 0) {
      throw new Error(`No se puede eliminar la categoría. Tiene ${productos[0].count} producto(s) asociado(s)`);
    }
    
    const [result] = await promisePool.query(
      "DELETE FROM categorias WHERE id = ?",
      [id]
    );
    
    return result.affectedRows > 0;
  }

  // Obtener categoría con conteo de productos
  static async findWithProductCount() {
    const [rows] = await promisePool.query(`
      SELECT 
        c.id,
        c.nombre,
        c.descripcion,
        c.fecha_creacion,
        COUNT(p.id) as total_productos
      FROM categorias c
      LEFT JOIN productos p ON c.id = p.categoria_id
      GROUP BY c.id, c.nombre, c.descripcion, c.fecha_creacion
      ORDER BY c.nombre ASC
    `);
    return rows;
  }

  // Buscar categorías por nombre
  static async findByName(searchTerm) {
    const [rows] = await promisePool.query(
      "SELECT id, nombre, descripcion, fecha_creacion FROM categorias WHERE nombre LIKE ? ORDER BY nombre ASC",
      [`%${searchTerm}%`]
    );
    return rows;
  }

  // Verificar si existe una categoría con el mismo nombre (para evitar duplicados)
  static async existsByName(nombre, excludeId = null) {
    let query = "SELECT COUNT(*) as count FROM categorias WHERE nombre = ?";
    let params = [nombre];
    
    if (excludeId) {
      query += " AND id != ?";
      params.push(excludeId);
    }
    
    const [rows] = await promisePool.query(query, params);
    return rows[0].count > 0;
  }
}