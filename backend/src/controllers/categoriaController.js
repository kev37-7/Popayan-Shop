// src/controllers/categoriaController.js
import Categoria from "../models/Categoria.js";

// Obtener todas las categorías
export const obtenerCategorias = async (req, res) => {
  try {
    const { search, withProducts } = req.query;
    
    let categorias;
    
    if (search) {
      // Buscar por nombre
      categorias = await Categoria.findByName(search);
    } else if (withProducts === 'true') {
      // Obtener con conteo de productos
      categorias = await Categoria.findWithProductCount();
    } else {
      // Obtener todas
      categorias = await Categoria.findAll();
    }
    
    res.json(categorias);
  } catch (error) {
    console.error("Error al obtener categorías:", error);
    res.status(500).json({ error: "Error al obtener las categorías" });
  }
};

// Obtener una categoría por ID
export const obtenerCategoria = async (req, res) => {
  try {
    const categoria = await Categoria.findByPk(req.params.id);
    
    if (!categoria) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }
    
    res.json(categoria);
  } catch (error) {
    console.error("Error al obtener categoría:", error);
    res.status(500).json({ error: "Error al obtener la categoría" });
  }
};

// Crear una categoría
export const crearCategoria = async (req, res) => {
  try {
    const { nombre, descripcion } = req.body;
    
    // Validación básica
    if (!nombre || nombre.trim() === '') {
      return res.status(400).json({ error: "El nombre de la categoría es requerido" });
    }
    
    // Verificar si ya existe una categoría con el mismo nombre
    const existeCategoria = await Categoria.existsByName(nombre.trim());
    if (existeCategoria) {
      return res.status(400).json({ error: "Ya existe una categoría con ese nombre" });
    }
    
    const nuevaCategoria = await Categoria.create({
      nombre: nombre.trim(),
      descripcion: descripcion ? descripcion.trim() : null
    });
    
    res.status(201).json(nuevaCategoria);
  } catch (error) {
    console.error("Error al crear categoría:", error);
    res.status(500).json({ error: "Error al crear la categoría" });
  }
};

// Actualizar una categoría
export const actualizarCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, descripcion } = req.body;
    
    // Verificar si la categoría existe
    const categoriaExistente = await Categoria.findByPk(id);
    if (!categoriaExistente) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }
    
    const updates = {};
    
    // Validar y preparar actualizaciones
    if (nombre !== undefined) {
      if (nombre.trim() === '') {
        return res.status(400).json({ error: "El nombre de la categoría no puede estar vacío" });
      }
      
      // Verificar si ya existe otra categoría con el mismo nombre
      const existeCategoria = await Categoria.existsByName(nombre.trim(), id);
      if (existeCategoria) {
        return res.status(400).json({ error: "Ya existe otra categoría con ese nombre" });
      }
      
      updates.nombre = nombre.trim();
    }
    
    if (descripcion !== undefined) {
      updates.descripcion = descripcion ? descripcion.trim() : null;
    }
    
    // Si no hay cambios
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No se proporcionaron campos para actualizar" });
    }
    
    const actualizado = await Categoria.update(id, updates);
    
    if (!actualizado) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }
    
    // Obtener la categoría actualizada
    const categoriaActualizada = await Categoria.findByPk(id);
    res.json(categoriaActualizada);
    
  } catch (error) {
    console.error("Error al actualizar categoría:", error);
    res.status(500).json({ error: "Error al actualizar la categoría" });
  }
};

// Eliminar una categoría
export const eliminarCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    
    const eliminado = await Categoria.destroy(id);
    
    if (!eliminado) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }
    
    res.json({ message: "Categoría eliminada correctamente" });
    
  } catch (error) {
    console.error("Error al eliminar categoría:", error);
    
    // Error específico si hay productos asociados
    if (error.message.includes("No se puede eliminar")) {
      return res.status(400).json({ error: error.message });
    }
    
    res.status(500).json({ error: "Error al eliminar la categoría" });
  }
};

// Obtener productos de una categoría específica
export const obtenerProductosDeCategoria = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Verificar si la categoría existe
    const categoria = await Categoria.findByPk(id);
    if (!categoria) {
      return res.status(404).json({ error: "Categoría no encontrada" });
    }
    
    // Importar el modelo Producto aquí para evitar dependencias circulares
    const Producto = (await import("../models/Producto.js")).default;
    const productos = await Producto.findByCategoria(id);
    
    res.json({
      categoria,
      productos,
      total_productos: productos.length
    });
    
  } catch (error) {
    console.error("Error al obtener productos de la categoría:", error);
    res.status(500).json({ error: "Error al obtener los productos de la categoría" });
  }
};