import { promisePool } from "../config/db.js";

export default class Producto {
  // Obtener todos los productos
  static async findAll() {
    const [rows] = await promisePool.query("SELECT * FROM productos");
    return rows;
  }

  // Obtener producto por ID
  static async findByPk(id) {
    const [rows] = await promisePool.query(
      "SELECT * FROM productos WHERE id = ?",
      [id]
    );
    return rows[0] || null;
  }

  // Crear nuevo producto
  static async create(productoData) {
    const { nombre, descripcion, precio, stock, imagen, categoria_id } = productoData;
    
    const [result] = await promisePool.query(
      `INSERT INTO productos (nombre, descripcion, precio, stock, imagen, categoria_id) 
       VALUES (?, ?, ?, ?, ?, ?)`,
      [nombre, descripcion, precio, stock, imagen, categoria_id]
    );
    
    return { id: result.insertId, ...productoData };
  }

  // Actualizar producto
  static async update(id, updates) {
    const fields = [];
    const values = [];
    
    Object.keys(updates).forEach(key => {
      fields.push(`${key} = ?`);
      values.push(updates[key]);
    });
    
    values.push(id);
    
    const [result] = await promisePool.query(
      `UPDATE productos SET ${fields.join(", ")} WHERE id = ?`,
      values
    );
    
    return result.affectedRows > 0;
  }

  // Eliminar producto
  static async destroy(id) {
    const [result] = await promisePool.query(
      "DELETE FROM productos WHERE id = ?",
      [id]
    );
    
    return result.affectedRows > 0;
  }

  // Buscar productos por categoría
  static async findByCategoria(categoria_id) {
    const [rows] = await promisePool.query(
      "SELECT * FROM productos WHERE categoria_id = ?",
      [categoria_id]
    );
    return rows;
  }
}