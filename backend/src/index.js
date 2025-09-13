import express from "express";
import cors from "cors";
import dotenv from "dotenv";

// Importar rutas
import productoRoutes from "./routes/productoRoutes.js";
import usuarioRoutes from "./routes/usuarioRoutes.js";
import categoriaRoutes from "./routes/categoriaRoutes.js";
import pedidoRoutes from "./routes/pedidoRoutes.js";
import detallePedidoRoutes from "./routes/detallePedidoRoutes.js";

dotenv.config();

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Rutas
app.use("/api/productos", productoRoutes);
app.use("/api/usuarios", usuarioRoutes);
app.use("/api/categorias", categoriaRoutes);
app.use("/api/pedidos", pedidoRoutes);
app.use("/api/detalle-Pedidos", detallePedidoRoutes);

// Ruta de prueba
app.get("/", (req, res) => {
  res.json({ mensaje: "API de Popayán Shop funcionando" });
});

// Puerto del servidor
const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`Servidor corriendo en http://localhost:${PORT}`);
  console.log(`Rutas disponibles:`);
  console.log(`   - GET/POST    /api/productos`);
  console.log(`   - GET/POST    /api/categorias`);
  console.log(`   - GET/POST    /api/usuarios`);
  console.log(`   - POST        /api/usuarios/login`);
  console.log(`   - PUT         /api/usuarios/:id/password`);
});