import mysql from 'mysql2/promise';

// Configuramos la conexión a tu XAMPP local
const pool = mysql.createPool({
    host: 'localhost',
    user: 'root', // Usuario por defecto que trae XAMPP
    password: '', // XAMPP no tiene contraseña por defecto
    database: 'control_escolar', // El nombre exacto que le pusimos en phpMyAdmin
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

export default pool;