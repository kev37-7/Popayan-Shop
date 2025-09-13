import express from "express";
import {
  obtenerDetallesPedido,
  obtenerDetallePedido,
  crearDetallePedido,
  crearMultiplesDetalles,
  actualizarDetallePedido,
  eliminarDetallePedido,
  obtenerProductosMasVendidos,
  calcularTotalPedido
} from "../controllers/detallePedidoController.js";

const router = express.Router();

// GET /api/detalles-pedido - Obtener todos los detalles
// Query params opcionales:
// - pedido_id: filtrar por pedido
// - producto_id: filtrar por producto
// - stats=mas_vendidos: productos más vendidos
router.get("/", obtenerDetallesPedido);

// GET /api/detalles-pedido/:id - Obtener un detalle por ID
router.get("/:id", obtenerDetallePedido);

// GET /api/detalles-pedido/pedido/:pedido_id/total - Calcular total de pedido
router.get("/pedido/:pedido_id/total", calcularTotalPedido);

// GET /api/detalles-pedido/estadisticas/mas-vendidos - Productos más vendidos
// Query param: limit (opcional, default: 10)
router.get("/estadisticas/mas-vendidos", obtenerProductosMasVendidos);

// POST /api/detalles-pedido - Crear nuevo detalle
router.post("/", crearDetallePedido);

// POST /api/detalles-pedido/multiples - Crear múltiples detalles
router.post("/multiples", crearMultiplesDetalles);

// PUT /api/detalles-pedido/:id - Actualizar detalle
router.put("/:id", actualizarDetallePedido);

// DELETE /api/detalles-pedido/:id - Eliminar detalle
router.delete("/:id", eliminarDetallePedido);

export default router;