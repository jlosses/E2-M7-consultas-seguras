const { Pool } = require('pg');
require('dotenv').config();

const pool = new Pool({
    host: 'localhost',
    port: 5432,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: 'E2-M7',
    max: 20, // Número máximo de clientes en el pool. Ajustar según la carga.
    idleTimeoutMillis: 30000, // Tiempo en ms que un cliente puede estar inactivo antes de cerrarse.
    connectionTimeoutMillis: 2000, // Tiempo en ms de espera para obtener una conexión del pool antes de un error.
});

async function obtenerUsuarios() {
    try {
        const resultado = await pool.query('SELECT * FROM usuarios');
        console.log('Listado de usuarios registrados:', resultado.rows);
    } catch (error) {
        console.error('Error al obtener los usuarios de la base de datos:', error.stack);
    }
}
obtenerUsuarios();

async function obtenerUsuarioPorEmail(email) {
    const consulta = 'SELECT * FROM usuarios WHERE email = $1';
    const valores = [email];
    const resultado = await pool.query(consulta, valores);

    console.log(resultado.rows);

}
obtenerUsuarioPorEmail('ana.garcia@example.com');
obtenerUsuarioPorEmail('test@prueba.com');