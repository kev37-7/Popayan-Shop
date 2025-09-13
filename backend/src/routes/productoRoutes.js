// src/routes/productos.js
import express from "express";
import { promisePool } from "../config/db.js";

const router = express.Router();

// GET /api/productos
router.get("/", async (req, res) => {
  try {
    const [rows] = await promisePool.query("SELECT * FROM productos");
    res.json(rows);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// POST /api/productos - ACTUALIZADO CON TODOS LOS CAMPOS
router.post("/", async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, imagen, categoria_id } = req.body;
    
    // Conversión robusta de tipos
    const precioNum = precio !== undefined ? parseFloat(precio) : 0;
    const stockNum = stock !== undefined ? parseInt(stock) : 0;
    const categoriaIdNum = categoria_id !== undefined ? parseInt(categoria_id) : null;
    
    console.log("Datos recibidos:", { nombre, descripcion, precio, stock, imagen, categoria_id });
    console.log("Datos convertidos:", { precioNum, stockNum, categoriaIdNum });
    
    const [result] = await promisePool.query(
      "INSERT INTO productos (nombre, descripcion, precio, stock, imagen, categoria_id) VALUES (?, ?, ?, ?, ?, ?)",
      [nombre, descripcion, precioNum, stockNum, imagen, categoriaIdNum]
    );
    
    const nuevoProducto = {
      id: result.insertId,
      nombre,
      descripcion,
      precio: precioNum,
      stock: stockNum,
      imagen,
      categoria_id: categoriaIdNum
    };
    
    console.log("Producto creado:", nuevoProducto);
    res.json(nuevoProducto);
  } catch (error) {
    console.error("Error al crear producto:", error);
    res.status(500).json({ error: error.message });
  }
});

export default router;