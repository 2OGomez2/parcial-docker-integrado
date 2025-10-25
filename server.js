const express = require('express');
const { Client } = require('pg');
const app = express();
const PORT = process.env.PORT || 3000;

// Configuración de la base de datos
const dbConfig = {
  host: process.env.DB_HOST || 'localhost',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'owen',
  password: process.env.DB_PASSWORD || '12345',
  database: process.env.DB_NAME || 'parcial_db'
};

// Middleware
app.use(express.json());

// Función para conectar a la base de datos
async function connectDB() {
  try {
    const client = new Client(dbConfig);
    await client.connect();
    return client;
  } catch (error) {
    console.error('Error conectando a la base de datos:', error);
    throw error;
  }
}

// Endpoint principal
app.get('/', (req, res) => {
    res.json({
        nombre: 'Owen Vladimir Gomez Guevara',
        expediente: '25652',
        codigo_estudiantil: 'GG22-I04-001',
        asignatura: 'Implantación de Sistemas',
        mensaje: 'Segundo Parcial - Docker',
        database: 'Conectado a PostgreSQL'
    });
});

// Endpoint de health check
app.get('/health', async (req, res) => {
    try {
        const client = await connectDB();
        await client.query('SELECT 1');
        await client.end();
        
        res.json({ 
            status: 'OK',
            timestamp: new Date().toISOString(),
            service: 'parcial-api',
            database: 'connected'
        });
    } catch (error) {
        res.status(500).json({ 
            status: 'ERROR',
            timestamp: new Date().toISOString(),
            service: 'parcial-api',
            database: 'disconnected',
            error: error.message
        });
    }
});

// Endpoint para mostrar estudiantes desde la BD
app.get('/estudiantes', async (req, res) => {
    try {
        const client = await connectDB();
        const result = await client.query('SELECT * FROM estudiantes ORDER BY id');
        await client.end();
        
        res.json({
            success: true,
            data: result.rows,
            count: result.rowCount
        });
    } catch (error) {
        res.status(500).json({
            success: false,
            error: error.message
        });
    }
});

app.listen(PORT, () => {
    console.log(`Servidor corriendo en puerto ${PORT}`);
    console.log(`Conectando a BD: ${dbConfig.host}:${dbConfig.port}`);
});
