import Producto from "../models/Producto.js";

// Obtener todos los productos
export const obtenerProductos = async (req, res) => {
  try {
    const productos = await Producto.findAll();
    res.json(productos);
  } catch (error) {
    console.error("Error al obtener productos:", error);
    res.status(500).json({ error: "Error al obtener los productos" });
  }
};

// Obtener un producto por ID
export const obtenerProducto = async (req, res) => {
  try {
    const producto = await Producto.findByPk(req.params.id);
    if (!producto) return res.status(404).json({ error: "Producto no encontrado" });
    res.json(producto);
  } catch (error) {
    console.error("Error al obtener producto:", error);
    res.status(500).json({ error: "Error al obtener el producto" });
  }
};

// Crear un producto
export const crearProducto = async (req, res) => {
  try {
    const { nombre, descripcion, precio, stock, imagen, categoria_id } = req.body;
    
    // Convertir a números
    const precioNum = parseFloat(precio) || 0;
    const stockNum = parseInt(stock) || 0;
    const categoriaIdNum = parseInt(categoria_id) || null;
    
    const nuevoProducto = await Producto.create({
      nombre,
      descripcion,
      precio: precioNum,
      stock: stockNum,
      imagen,
      categoria_id: categoriaIdNum
    });
    
    res.status(201).json(nuevoProducto);
  } catch (error) {
    console.error("Error al crear producto:", error);
    res.status(500).json({ error: "Error al crear el producto" });
  }
};

// Actualizar un producto
export const actualizarProducto = async (req, res) => {
  try {
    const updates = {};
    
    // Solo incluir campos que fueron enviados
    if (req.body.nombre !== undefined) updates.nombre = req.body.nombre;
    if (req.body.descripcion !== undefined) updates.descripcion = req.body.descripcion;
    if (req.body.precio !== undefined) updates.precio = parseFloat(req.body.precio) || 0;
    if (req.body.stock !== undefined) updates.stock = parseInt(req.body.stock) || 0;
    if (req.body.imagen !== undefined) updates.imagen = req.body.imagen;
    if (req.body.categoria_id !== undefined) updates.categoria_id = parseInt(req.body.categoria_id) || null;
    
    const updated = await Producto.update(req.params.id, updates);
    
    if (!updated) return res.status(404).json({ error: "Producto no encontrado" });
    
    const productoActualizado = await Producto.findByPk(req.params.id);
    res.json(productoActualizado);
  } catch (error) {
    console.error("Error al actualizar producto:", error);
    res.status(500).json({ error: "Error al actualizar el producto" });
  }
};

// Eliminar un producto
export const eliminarProducto = async (req, res) => {
  try {
    const deleted = await Producto.destroy(req.params.id);
    
    if (!deleted) return res.status(404).json({ error: "Producto no encontrado" });
    
    res.json({ message: "Producto eliminado correctamente" });
  } catch (error) {
    console.error("Error al eliminar producto:", error);
    res.status(500).json({ error: "Error al eliminar el producto" });
  }
};