import pg from 'pg'
import 'dotenv/config'

const { DB_HOST, DB_USER, DB_PASSWORD, DB_DATABASE, DB_PORT } = process.env

const pool = new pg.Pool({
    host: DB_HOST,
    user: DB_USER,
    password: DB_PASSWORD,
    database: DB_DATABASE,
    port: DB_PORT,
    allowExitOnIdle: true,
});

console.log(process.env)

pool.query('SELECT NOW()', (err, res) => {
    if (err) {
        console.log('⛔Error al conectar a la DB:', err)
    } else {
        console.log('🔋DB Conectada')
    }
})

export default pool;
