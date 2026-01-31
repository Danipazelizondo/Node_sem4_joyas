import express from 'express'
import cors from 'cors'
import 'dotenv/config'
import pool from './config.js'

const app = express()
const PORT = process.env.PORT || 3000

app.use(express.json())
app.use(cors())

app.use((req, res, next) => {
    console.log(
        `📌 Ruta consultada: ${req.method} ${req.originalUrl} - ${new Date()}`
    );
    next();
});



app.get('/', (_,res) =>{
    res.send('API Joyas funcionando 💎');
});


app.get("/joyas", async (req, res) => {
    try {
        const { limits = 10, page = 1, order_by = "id_ASC" } = req.query;

        const [campo, direccion] = order_by.split("_");
        const offset = (page - 1) * limits;

        const query = `
        SELECT * FROM inventario
        ORDER BY ${campo} ${direccion}
        LIMIT $1 OFFSET $2
        `;

        const { rows } = await pool.query(query, [limits, offset]);

        const hateoas = rows.map((joya) => ({
        name: joya.nombre,
        href: `/joyas/${joya.id}`,
        }));

        res.json({
        total: rows.length,
        results: hateoas,
        });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});

app.get("/joyas/filtros", async (req, res) => {
    try {
        const { precio_min, precio_max, categoria, metal } = req.query;

        let filtros = [];
        let valores = [];

        if (precio_min) {
        valores.push(precio_min);
        filtros.push(`precio >= $${valores.length}`);
        }

        if (precio_max) {
        valores.push(precio_max);
        filtros.push(`precio <= $${valores.length}`);
        }

        if (categoria) {
        valores.push(categoria);
        filtros.push(`categoria = $${valores.length}`);
        }

        if (metal) {
        valores.push(metal);
        filtros.push(`metal = $${valores.length}`);
        }

        const where = filtros.length ? `WHERE ${filtros.join(" AND ")}` : "";

        const query = `SELECT * FROM inventario ${where}`;

        const { rows } = await pool.query(query, valores);
        res.json(rows);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
});










app.listen(PORT, () => {
console.log(`🔥Servidor Encendido en http://localhost:${PORT}`);
});