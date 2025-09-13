import Usuario from "../models/Usuario.js";
import bcrypt from "bcryptjs";

// Obtener todos los usuarios
export const obtenerUsuarios = async (req, res) => {
  try {
    const { search, stats, role } = req.query;
    
    if (stats === 'true') {
      // Obtener estadísticas
      const estadisticas = await Usuario.getStats();
      return res.json(estadisticas);
    }
    
    let usuarios;
    
    if (role === 'admin') {
      // Obtener solo administradores
      usuarios = await Usuario.findAdmins();
    } else if (role === 'cliente') {
      // Obtener solo clientes
      usuarios = await Usuario.findClients();
    } else if (search) {
      // Buscar por nombre o email
      usuarios = await Usuario.search(search);
    } else {
      // Obtener todos
      usuarios = await Usuario.findAll();
    }
    
    res.json(usuarios);
  } catch (error) {
    console.error("Error al obtener usuarios:", error);
    res.status(500).json({ error: "Error al obtener los usuarios" });
  }
};

// Obtener un usuario por ID
export const obtenerUsuario = async (req, res) => {
  try {
    const { withOrders } = req.query;
    let usuario;
    
    if (withOrders === 'true') {
      usuario = await Usuario.findWithOrderCount(req.params.id);
    } else {
      usuario = await Usuario.findByPk(req.params.id);
    }
    
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    res.json(usuario);
  } catch (error) {
    console.error("Error al obtener usuario:", error);
    res.status(500).json({ error: "Error al obtener el usuario" });
  }
};

// Crear un usuario
export const crearUsuario = async (req, res) => {
  try {
    const { nombre, email, password, direccion, telefono, rol = 'cliente' } = req.body;
    
    // Validaciones básicas
    if (!nombre || nombre.trim() === '') {
      return res.status(400).json({ error: "El nombre es requerido" });
    }
    
    if (!email || email.trim() === '') {
      return res.status(400).json({ error: "El email es requerido" });
    }
    
    if (!password || password.length < 6) {
      return res.status(400).json({ error: "La contraseña debe tener al menos 6 caracteres" });
    }
    
    // Validar rol
    if (rol && !['cliente', 'admin'].includes(rol)) {
      return res.status(400).json({ error: 'Rol inválido. Debe ser "cliente" o "admin"' });
    }
    
    // Validar formato de email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
      return res.status(400).json({ error: "El formato del email no es válido" });
    }
    
    // Verificar si ya existe el email
    const existeUsuario = await Usuario.existsByEmail(email.trim());
    if (existeUsuario) {
      return res.status(400).json({ error: "Ya existe un usuario con ese email" });
    }
    
    // Encriptar password
    const passwordHash = await bcrypt.hash(password, 12);
    
    const nuevoUsuario = await Usuario.create({
      nombre: nombre.trim(),
      email: email.trim().toLowerCase(),
      password: passwordHash,
      direccion: direccion ? direccion.trim() : null,
      telefono: telefono ? telefono.trim() : null,
      rol: rol
    });
    
    res.status(201).json(nuevoUsuario);
  } catch (error) {
    console.error("Error al crear usuario:", error);
    res.status(500).json({ error: "Error al crear el usuario" });
  }
};

// Actualizar un usuario
export const actualizarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    const { nombre, email, direccion, telefono, rol } = req.body;
    
    // Verificar si el usuario existe
    const usuarioExistente = await Usuario.findByPk(id);
    if (!usuarioExistente) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    const updates = {};
    
    // Validar y preparar actualizaciones
    if (nombre !== undefined) {
      if (nombre.trim() === '') {
        return res.status(400).json({ error: "El nombre no puede estar vacío" });
      }
      updates.nombre = nombre.trim();
    }
    
    if (email !== undefined) {
      const emailTrimmed = email.trim().toLowerCase();
      
      if (emailTrimmed === '') {
        return res.status(400).json({ error: "El email no puede estar vacío" });
      }
      
      // Validar formato de email
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRegex.test(emailTrimmed)) {
        return res.status(400).json({ error: "El formato del email no es válido" });
      }
      
      // Verificar si ya existe otro usuario con el mismo email
      const existeUsuario = await Usuario.existsByEmail(emailTrimmed, id);
      if (existeUsuario) {
        return res.status(400).json({ error: "Ya existe otro usuario con ese email" });
      }
      
      updates.email = emailTrimmed;
    }
    
    if (direccion !== undefined) {
      updates.direccion = direccion ? direccion.trim() : null;
    }
    
    if (telefono !== undefined) {
      updates.telefono = telefono ? telefono.trim() : null;
    }
    
    if (rol !== undefined) {
      // Validar rol
      if (!['cliente', 'admin'].includes(rol)) {
        return res.status(400).json({ error: 'Rol inválido. Debe ser "cliente" o "admin"' });
      }
      updates.rol = rol;
    }
    
    // Si no hay cambios
    if (Object.keys(updates).length === 0) {
      return res.status(400).json({ error: "No se proporcionaron campos para actualizar" });
    }
    
    const actualizado = await Usuario.update(id, updates);
    
    if (!actualizado) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    // Obtener el usuario actualizado
    const usuarioActualizado = await Usuario.findByPk(id);
    res.json(usuarioActualizado);
    
  } catch (error) {
    console.error("Error al actualizar usuario:", error);
    res.status(500).json({ error: "Error al actualizar el usuario" });
  }
};

// Cambiar rol de usuario
export const cambiarRol = async (req, res) => {
  try {
    const { id } = req.params;
    const { rol } = req.body;
    
    if (!rol) {
      return res.status(400).json({ error: "El rol es requerido" });
    }
    
    // Validar rol
    if (!['cliente', 'admin'].includes(rol)) {
      return res.status(400).json({ error: 'Rol inválido. Debe ser "cliente" o "admin"' });
    }
    
    // Verificar si el usuario existe
    const usuarioExistente = await Usuario.findByPk(id);
    if (!usuarioExistente) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    // Cambiar rol
    const cambiado = await Usuario.changeRole(id, rol);
    
    if (!cambiado) {
      return res.status(500).json({ error: "Error al cambiar el rol" });
    }
    
    // Obtener el usuario actualizado
    const usuarioActualizado = await Usuario.findByPk(id);
    res.json({
      message: `Rol cambiado a ${rol} correctamente`,
      usuario: usuarioActualizado
    });
    
  } catch (error) {
    console.error("Error al cambiar rol:", error);
    res.status(500).json({ error: "Error al cambiar el rol" });
  }
};

// Cambiar contraseña
export const cambiarPassword = async (req, res) => {
  try {
    const { id } = req.params;
    const { passwordActual, passwordNuevo } = req.body;
    
    // Validaciones
    if (!passwordActual || !passwordNuevo) {
      return res.status(400).json({ error: "Se requiere la contraseña actual y la nueva" });
    }
    
    if (passwordNuevo.length < 6) {
      return res.status(400).json({ error: "La nueva contraseña debe tener al menos 6 caracteres" });
    }
    
    // Obtener usuario con password
    const usuario = await Usuario.findByEmail(
      (await Usuario.findByPk(id))?.email
    );
    
    if (!usuario) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    // Verificar contraseña actual
    const passwordValido = await bcrypt.compare(passwordActual, usuario.password);
    if (!passwordValido) {
      return res.status(400).json({ error: "La contraseña actual no es correcta" });
    }
    
    // Encriptar nueva contraseña
    const passwordHash = await bcrypt.hash(passwordNuevo, 12);
    
    // Actualizar contraseña
    const actualizado = await Usuario.updatePassword(id, passwordHash);
    
    if (!actualizado) {
      return res.status(500).json({ error: "Error al actualizar la contraseña" });
    }
    
    res.json({ message: "Contraseña actualizada correctamente" });
    
  } catch (error) {
    console.error("Error al cambiar contraseña:", error);
    res.status(500).json({ error: "Error al cambiar la contraseña" });
  }
};

// Eliminar un usuario
export const eliminarUsuario = async (req, res) => {
  try {
    const { id } = req.params;
    
    const eliminado = await Usuario.destroy(id);
    
    if (!eliminado) {
      return res.status(404).json({ error: "Usuario no encontrado" });
    }
    
    res.json({ message: "Usuario eliminado correctamente" });
    
  } catch (error) {
    console.error("Error al eliminar usuario:", error);
    
    // Error específico si hay pedidos asociados
    if (error.message.includes("No se puede eliminar")) {
      return res.status(400).json({ error: error.message });
    }
    
    res.status(500).json({ error: "Error al eliminar el usuario" });
  }
};

// Login de usuario
export const loginUsuario = async (req, res) => {
  try {
    const { email, password } = req.body;
    
    if (!email || !password) {
      return res.status(400).json({ error: "Email y contraseña son requeridos" });
    }
    
    // Buscar usuario por email
    const usuario = await Usuario.findByEmail(email.trim().toLowerCase());
    
    if (!usuario) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }
    
    // Verificar contraseña
    const passwordValido = await bcrypt.compare(password, usuario.password);
    
    if (!passwordValido) {
      return res.status(401).json({ error: "Credenciales inválidas" });
    }
    
    // Retornar usuario sin password
    const { password: _, ...usuarioSinPassword } = usuario;
    
    res.json({
      message: "Login exitoso",
      usuario: usuarioSinPassword
    });
    
  } catch (error) {
    console.error("Error en login:", error);
    res.status(500).json({ error: "Error en el login" });
  }
};

// Verificar si usuario es administrador
export const verificarAdmin = async (req, res) => {
  try {
    const { id } = req.params;
    
    const esAdmin = await Usuario.isAdmin(id);
    
    res.json({ esAdmin });
  } catch (error) {
    console.error("Error al verificar admin:", error);
    res.status(500).json({ error: "Error al verificar rol de administrador" });
  }
};

// Obtener estadísticas de roles
export const obtenerEstadisticasRoles = async (req, res) => {
  try {
    const totalAdmins = await Usuario.countByRole('admin');
    const totalClientes = await Usuario.countByRole('cliente');
    
    res.json({
      admins: totalAdmins,
      clientes: totalClientes,
      total: totalAdmins + totalClientes
    });
  } catch (error) {
    console.error("Error al obtener estadísticas de roles:", error);
    res.status(500).json({ error: "Error al obtener estadísticas" });
  }
};