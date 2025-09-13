import express from "express";
import {
  obtenerPedidos,
  obtenerPedido,
  crearPedido,
  actualizarPedido,
  eliminarPedido,
  cambiarEstadoPedido,
  obtenerEstadisticasVentas,
  obtenerPedidosUsuario
} from "../controllers/pedidoController.js";

const router = express.Router();

// GET /api/pedidos - Obtener todos los pedidos
// Query params opcionales:
// - usuario_id: filtrar por usuario
// - estado: filtrar por estado
// - stats=true: obtener estadísticas
router.get("/", obtenerPedidos);

// GET /api/pedidos/:id - Obtener un pedido por ID
router.get("/:id", obtenerPedido);

// GET /api/pedidos/usuario/:usuario_id - Obtener pedidos de un usuario
router.get("/usuario/:usuario_id", obtenerPedidosUsuario);

// POST /api/pedidos - Crear nuevo pedido
router.post("/", crearPedido);

// PUT /api/pedidos/:id - Actualizar pedido
router.put("/:id", actualizarPedido);

// PUT /api/pedidos/:id/estado - Cambiar estado del pedido
router.put("/:id/estado", cambiarEstadoPedido);

// DELETE /api/pedidos/:id - Eliminar pedido
router.delete("/:id", eliminarPedido);

// GET /api/pedidos/estadisticas/ventas - Obtener estadísticas de ventas
// Query param: dias (opcional, default: 30)
router.get("/estadisticas/ventas", obtenerEstadisticasVentas);

export default router;