import express from "express";
import {
  obtenerUsuarios,
  obtenerUsuario,
  crearUsuario,
  actualizarUsuario,
  cambiarPassword,
  eliminarUsuario,
  loginUsuario,
  cambiarRol,
  verificarAdmin,
  obtenerEstadisticasRoles
} from "../controllers/usuarioController.js";

const router = express.Router();

// GET /api/usuarios - Obtener todos los usuarios
// Query params opcionales:
// - search: buscar por nombre o email
// - stats=true: obtener estadísticas
// - role=admin|cliente: filtrar por rol
router.get("/", obtenerUsuarios);

// GET /api/usuarios/:id - Obtener un usuario por ID
// Query params opcionales:
// - withOrders=true: incluir conteo de pedidos
router.get("/:id", obtenerUsuario);

// POST /api/usuarios - Crear nuevo usuario
router.post("/", crearUsuario);

// PUT /api/usuarios/:id - Actualizar usuario
router.put("/:id", actualizarUsuario);

// PUT /api/usuarios/:id/password - Cambiar contraseña
router.put("/:id/password", cambiarPassword);

// PUT /api/usuarios/:id/rol - Cambiar rol de usuario
// Body: { "rol": "admin" } o { "rol": "cliente" }
router.put("/:id/rol", cambiarRol);

// DELETE /api/usuarios/:id - Eliminar usuario
router.delete("/:id", eliminarUsuario);

// POST /api/usuarios/login - Login de usuario
router.post("/login", loginUsuario);

// GET /api/usuarios/:id/es-admin - Verificar si usuario es administrador
router.get("/:id/es-admin", verificarAdmin);

// GET /api/usuarios/estadisticas/roles - Obtener estadísticas de roles
router.get("/estadisticas/roles", obtenerEstadisticasRoles);

export default router;