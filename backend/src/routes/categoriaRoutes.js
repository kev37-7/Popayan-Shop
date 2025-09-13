// src/routes/categoriaRoutes.js
import express from "express";
import {
  obtenerCategorias,
  obtenerCategoria,
  crearCategoria,
  actualizarCategoria,
  eliminarCategoria,
  obtenerProductosDeCategoria
} from "../controllers/categoriaController.js";

const router = express.Router();

// GET /api/categorias - Obtener todas las categorías
router.get("/", obtenerCategorias);

// GET /api/categorias/:id - Obtener una categoría por ID
router.get("/:id", obtenerCategoria);

// POST /api/categorias - Crear nueva categoría
router.post("/", crearCategoria);

// PUT /api/categorias/:id - Actualizar categoría
router.put("/:id", actualizarCategoria);

// DELETE /api/categorias/:id - Eliminar categoría
router.delete("/:id", eliminarCategoria);

// GET /api/categorias/:id/productos - Obtener productos de una categoría
router.get("/:id/productos", obtenerProductosDeCategoria);

export default router;