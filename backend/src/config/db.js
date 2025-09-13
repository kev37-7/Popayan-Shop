// src/config/db.js
import mysql from "mysql2";
import dotenv from "dotenv";

dotenv.config();

const pool = mysql.createPool({
  host: process.env.DB_HOST || "localhost",
  user: process.env.DB_USER || "root",
  password: process.env.DB_PASS || "",
  database: process.env.DB_NAME || "popayan_shop",
  port: process.env.DB_PORT ? Number(process.env.DB_PORT) : 3306,
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0,
});

// Prueba de conexión
pool.getConnection((err, connection) => {
  if (err) {
    console.error("Error de conexión a MySQL:", err.message);
    return;
  }
  console.log("Conectado a MySQL - Base de datos:", process.env.DB_NAME);
  connection.release();
});

// Exportamos el pool con promesas
export const promisePool = pool.promise();
export default pool;